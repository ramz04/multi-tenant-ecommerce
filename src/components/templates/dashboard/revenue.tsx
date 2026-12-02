"use client";

import type { ChartConfig } from "@/components/ui/chart";

import { Columns, RankedBars, Trend } from "./charts";
import type { Day, Period } from "./data";
import {
	CHANNELS,
	COUNTRIES,
	formatCompactMoney,
	formatMoney,
	formatPercent,
	ordersOf,
	revenueOf,
	total,
} from "./data";
import { ChartCard, StatCard, StatGrid } from "./shared";

export const CHANNEL_CONFIG = {
	online: { label: "Online store", color: "var(--chart-1)" },
	marketplace: { label: "Marketplace", color: "var(--chart-3)" },
	retail: { label: "Retail", color: "var(--chart-2)" },
} satisfies ChartConfig;

const REFUND_CONFIG = {
	refunds: { label: "Refunds", color: "var(--chart-2)" },
} satisfies ChartConfig;

const grossIn = (days: Day[]) => total(days, revenueOf);
const refundsIn = (days: Day[]) => total(days, (day) => day.refunds);
const netIn = (days: Day[]) => grossIn(days) - refundsIn(days);
const refundRateIn = (days: Day[]) => (refundsIn(days) / grossIn(days)) * 100;

export default function Revenue({ period }: { period: Period }) {
	const { days, previous, buckets, unit } = period;
	const stat = (measure: (days: Day[]) => number) => ({
		compare: { current: measure(days), previous: measure(previous) },
		trend: buckets.map((item) => measure(item.days)),
	});

	return (
		<>
			<StatGrid>
				<StatCard
					label="Gross revenue"
					value={formatMoney(grossIn(days))}
					{...stat(grossIn)}
				/>
				<StatCard
					color="var(--chart-4)"
					label="Net revenue"
					value={formatMoney(netIn(days))}
					{...stat(netIn)}
				/>
				<StatCard
					color="var(--chart-2)"
					invert
					label="Refunds"
					value={formatMoney(refundsIn(days))}
					{...stat(refundsIn)}
				/>
				<StatCard
					color="var(--chart-3)"
					invert
					label="Refund rate"
					value={formatPercent(refundRateIn(days))}
					{...stat(refundRateIn)}
				/>
			</StatGrid>

			<ChartCard
				description={`Gross revenue per ${unit}`}
				title="Revenue by channel"
			>
				<Columns
					axisFormat={formatCompactMoney}
					className="h-80"
					config={CHANNEL_CONFIG}
					data={buckets.map((item) => ({
						label: item.label,
						...Object.fromEntries(
							CHANNELS.map((key) => [
								key,
								total(item.days, (day) => day.revenue[key]),
							])
						),
					}))}
					format={formatMoney}
					stacked
				/>
			</ChartCard>

			<div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
				<ChartCard description={`Per ${unit}`} title="Average order value">
					<Trend
						axisFormat={formatCompactMoney}
						color="var(--chart-4)"
						data={buckets.map((item) => ({
							label: item.label,
							value: grossIn(item.days) / total(item.days, ordersOf),
						}))}
						format={(value) => `$${value.toFixed(2)}`}
						label="Average order"
					/>
				</ChartCard>
				<ChartCard description={`Amount per ${unit}`} title="Refunds">
					<Columns
						axisFormat={formatCompactMoney}
						config={REFUND_CONFIG}
						data={buckets.map((item) => ({
							label: item.label,
							refunds: refundsIn(item.days),
						}))}
						format={formatMoney}
					/>
				</ChartCard>
				<ChartCard
					className="lg:col-span-2 xl:col-span-1"
					description="Where orders ship to"
					title="Revenue by country"
				>
					<RankedBars
						color="var(--chart-5)"
						data={COUNTRIES.map((country) => ({
							label: country.name,
							value: grossIn(days) * country.share,
						}))}
						format={formatMoney}
						label="Revenue"
					/>
				</ChartCard>
			</div>
		</>
	);
}
