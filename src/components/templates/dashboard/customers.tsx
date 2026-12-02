"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { ChartConfig } from "@/components/ui/chart";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

import { Columns, Donut, StackedArea } from "./charts";
import type { Day, Period } from "./data";
import {
	COHORTS,
	formatMoney,
	formatNumber,
	formatPercent,
	ordersOf,
	revenueOf,
	SEGMENTS,
	split,
	TOP_CUSTOMERS,
	total,
} from "./data";
import { ChartCard, Heatmap, StatCard, StatGrid } from "./shared";

const MIX_CONFIG = {
	returning: { label: "Returning", color: "var(--chart-1)" },
	first: { label: "New", color: "var(--chart-3)" },
} satisfies ChartConfig;

const SIZE_CONFIG = {
	size: { label: "New customers", color: "var(--chart-5)" },
} satisfies ChartConfig;

const newIn = (days: Day[]) => total(days, (day) => day.newCustomers);
const returningIn = (days: Day[]) => total(days, (day) => day.returning);
const repeatIn = (days: Day[]) =>
	(returningIn(days) / total(days, ordersOf)) * 100;
const perNewIn = (days: Day[]) => total(days, revenueOf) / newIn(days);

export default function Customers({ period }: { period: Period }) {
	const { days, previous, buckets, unit } = period;
	const segments = split(
		total(days, ordersOf),
		SEGMENTS.map((segment) => segment.share)
	);
	const stat = (measure: (days: Day[]) => number) => ({
		compare: { current: measure(days), previous: measure(previous) },
		trend: buckets.map((item) => measure(item.days)),
	});

	return (
		<>
			<StatGrid>
				<StatCard
					color="var(--chart-3)"
					label="New customers"
					value={formatNumber(newIn(days))}
					{...stat(newIn)}
				/>
				<StatCard
					label="Returning orders"
					value={formatNumber(returningIn(days))}
					{...stat(returningIn)}
				/>
				<StatCard
					color="var(--chart-4)"
					label="Repeat rate"
					value={formatPercent(repeatIn(days))}
					{...stat(repeatIn)}
				/>
				<StatCard
					color="var(--chart-5)"
					label="Revenue per new"
					value={formatMoney(perNewIn(days))}
					{...stat(perNewIn)}
				/>
			</StatGrid>

			<div className="grid gap-5 xl:grid-cols-3">
				<ChartCard
					className="xl:col-span-2"
					description={`Orders per ${unit}`}
					title="New and returning"
				>
					<StackedArea
						className="h-80"
						config={MIX_CONFIG}
						data={buckets.map((item) => ({
							label: item.label,
							returning: returningIn(item.days),
							first: newIn(item.days),
						}))}
					/>
				</ChartCard>
				<ChartCard description="Orders by customer type" title="Segments">
					<Donut
						caption="orders"
						data={SEGMENTS.map(({ key, label, color }, i) => ({
							key,
							label,
							color,
							value: segments[i],
						}))}
					/>
				</ChartCard>
			</div>

			<div className="grid gap-5 xl:grid-cols-3">
				<ChartCard
					className="xl:col-span-2"
					description="Customers who ordered again, by month of first order"
					title="Retention"
				>
					<Heatmap
						columns={COHORTS.map((_, i) => `Month ${i}`)}
						corner="Cohort"
						max={100}
						rows={COHORTS.map((cohort) => ({
							label: cohort.month,
							values: cohort.retention,
						}))}
						suffix="%"
					/>
				</ChartCard>
				<ChartCard description="First orders per month" title="Cohort size">
					<Columns
						config={SIZE_CONFIG}
						data={COHORTS.map((cohort) => ({
							label: cohort.month,
							size: cohort.size,
						}))}
					/>
				</ChartCard>
			</div>

			<ChartCard description="By lifetime spend" title="Top customers">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Customer</TableHead>
							<TableHead className="hidden sm:table-cell">Country</TableHead>
							<TableHead className="text-right">Orders</TableHead>
							<TableHead className="text-right">Spent</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{TOP_CUSTOMERS.map((customer) => (
							<TableRow className="bg-secondary-background" key={customer.name}>
								<TableCell className="py-3">
									<div className="flex items-center gap-3">
										<Avatar size="sm">
											<AvatarFallback className="bg-chart-3">
												{customer.name
													.split(" ")
													.map((part) => part[0])
													.join("")}
											</AvatarFallback>
										</Avatar>
										{customer.name}
									</div>
								</TableCell>
								<TableCell className="hidden py-3 sm:table-cell">
									{customer.country}
								</TableCell>
								<TableCell className="py-3 text-right tabular-nums">
									{customer.orders}
								</TableCell>
								<TableCell className="font-heading py-3 text-right tabular-nums">
									{formatMoney(customer.spent)}
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</ChartCard>
		</>
	);
}
