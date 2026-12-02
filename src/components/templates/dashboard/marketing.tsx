"use client";

import { Badge } from "@/components/ui/badge";
import type { ChartConfig } from "@/components/ui/chart";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

import { Columns, RankedBars, StackedArea } from "./charts";
import type { Day, Period } from "./data";
import {
	CAMPAIGNS,
	FUNNEL,
	formatCompactMoney,
	formatMoney,
	formatNumber,
	formatPercent,
	SOURCES,
	sessionsOf,
	sum,
	total,
} from "./data";
import { ChartCard, StatCard, StatGrid } from "./shared";

const SOURCE_CONFIG = {
	organic: { label: "Organic", color: "var(--chart-1)" },
	paid: { label: "Paid", color: "var(--chart-3)" },
	social: { label: "Social", color: "var(--chart-2)" },
	email: { label: "Email", color: "var(--chart-4)" },
} satisfies ChartConfig;

const CAMPAIGN_CONFIG = {
	spend: { label: "Spend", color: "var(--chart-2)" },
	revenue: { label: "Revenue", color: "var(--chart-4)" },
} satisfies ChartConfig;

function campaignsIn(days: Day[]) {
	const online = total(days, (day) => day.revenue.online);
	return CAMPAIGNS.map((campaign) => ({
		name: campaign.name,
		channel: campaign.channel,
		spend: campaign.spend * days.length,
		revenue: Math.round(online * campaign.share),
	}));
}

const sessionsIn = (days: Day[]) => total(days, sessionsOf);
const ordersIn = (days: Day[]) => total(days, (day) => day.orders.online);
const conversionIn = (days: Day[]) => (ordersIn(days) / sessionsIn(days)) * 100;
const attributedIn = (days: Day[]) =>
	sum(campaignsIn(days).map((campaign) => campaign.revenue));
const roasIn = (days: Day[]) =>
	attributedIn(days) / sum(campaignsIn(days).map((campaign) => campaign.spend));

export default function Marketing({ period }: { period: Period }) {
	const { days, previous, buckets, unit } = period;
	const campaigns = campaignsIn(days);
	const stat = (measure: (days: Day[]) => number) => ({
		compare: { current: measure(days), previous: measure(previous) },
		trend: buckets.map((item) => measure(item.days)),
	});

	return (
		<>
			<StatGrid>
				<StatCard
					label="Sessions"
					value={formatNumber(sessionsIn(days))}
					{...stat(sessionsIn)}
				/>
				<StatCard
					color="var(--chart-5)"
					label="Conversion"
					value={formatPercent(conversionIn(days))}
					{...stat(conversionIn)}
				/>
				<StatCard
					color="var(--chart-4)"
					label="Campaign revenue"
					value={formatMoney(attributedIn(days))}
					{...stat(attributedIn)}
				/>
				<StatCard
					color="var(--chart-3)"
					label="Return on ad spend"
					value={`${roasIn(days).toFixed(2)}×`}
					{...stat(roasIn)}
				/>
			</StatGrid>

			<ChartCard
				description={`Online store sessions per ${unit}`}
				title="Traffic sources"
			>
				<StackedArea
					className="h-80"
					config={SOURCE_CONFIG}
					data={buckets.map((item) => ({
						label: item.label,
						...Object.fromEntries(
							SOURCES.map((key) => [
								key,
								total(item.days, (day) => day.sessions[key]),
							])
						),
					}))}
				/>
			</ChartCard>

			<div className="grid gap-5 xl:grid-cols-2">
				<ChartCard description="Online store visitors" title="Purchase funnel">
					<RankedBars
						color="var(--chart-5)"
						data={[
							...FUNNEL.map((step) => ({
								label: step.label,
								value: Math.round(sessionsIn(days) * step.share),
							})),
							{ label: "Ordered", value: ordersIn(days) },
						]}
						label="Visitors"
					/>
				</ChartCard>
				<ChartCard description="By campaign" title="Spend and revenue">
					<Columns
						allLabels
						axisFormat={formatCompactMoney}
						config={CAMPAIGN_CONFIG}
						data={campaigns.map(({ name, spend, revenue }) => ({
							label: name,
							spend,
							revenue,
						}))}
						format={formatMoney}
					/>
				</ChartCard>
			</div>

			<ChartCard description="Spend and attributed revenue" title="Campaigns">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Campaign</TableHead>
							<TableHead className="hidden sm:table-cell">Channel</TableHead>
							<TableHead className="text-right">Spend</TableHead>
							<TableHead className="text-right">Revenue</TableHead>
							<TableHead className="text-right">ROAS</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{campaigns.map((campaign) => (
							<TableRow className="bg-secondary-background" key={campaign.name}>
								<TableCell className="font-heading py-3">
									{campaign.name}
								</TableCell>
								<TableCell className="hidden py-3 sm:table-cell">
									<Badge variant="neutral">{campaign.channel}</Badge>
								</TableCell>
								<TableCell className="py-3 text-right tabular-nums">
									{formatMoney(campaign.spend)}
								</TableCell>
								<TableCell className="py-3 text-right tabular-nums">
									{formatMoney(campaign.revenue)}
								</TableCell>
								<TableCell className="font-heading py-3 text-right tabular-nums">
									{(campaign.revenue / campaign.spend).toFixed(2)}×
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</ChartCard>
		</>
	);
}
