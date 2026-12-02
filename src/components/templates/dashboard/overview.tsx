"use client";

import { Button } from "@/components/ui/button";

import { Comparison, Donut, RankedBars } from "./charts";
import type { Day, Period } from "./data";
import {
	CHANNELS,
	formatCompactMoney,
	formatMoney,
	formatNumber,
	formatPercent,
	ORDERS,
	ordersOf,
	PRODUCTS,
	revenueOf,
	sessionsOf,
	total,
} from "./data";
import { OrderTable } from "./order-table";
import { CHANNEL_CONFIG } from "./revenue";
import { ChartCard, StatCard, StatGrid } from "./shared";

const revenueIn = (days: Day[]) => total(days, revenueOf);
const ordersIn = (days: Day[]) => total(days, ordersOf);
const averageIn = (days: Day[]) => revenueIn(days) / ordersIn(days);
const conversionIn = (days: Day[]) =>
	(total(days, (day) => day.orders.online) / total(days, sessionsOf)) * 100;

export default function Overview({ period }: { period: Period }) {
	const { days, previous, buckets, previousBuckets, unit } = period;
	const stat = (measure: (days: Day[]) => number) => ({
		compare: { current: measure(days), previous: measure(previous) },
		trend: buckets.map((item) => measure(item.days)),
	});

	return (
		<>
			<StatGrid>
				<StatCard
					label="Revenue"
					value={formatMoney(revenueIn(days))}
					{...stat(revenueIn)}
				/>
				<StatCard
					color="var(--chart-3)"
					label="Orders"
					value={formatNumber(ordersIn(days))}
					{...stat(ordersIn)}
				/>
				<StatCard
					color="var(--chart-4)"
					label="Average order"
					value={`$${averageIn(days).toFixed(2)}`}
					{...stat(averageIn)}
				/>
				<StatCard
					color="var(--chart-5)"
					label="Online conversion"
					value={formatPercent(conversionIn(days))}
					{...stat(conversionIn)}
				/>
			</StatGrid>

			<div className="grid gap-5 xl:grid-cols-3">
				<ChartCard
					className="xl:col-span-2"
					description={`Per ${unit}, against the previous period`}
					title="Revenue trend"
				>
					<Comparison
						axisFormat={formatCompactMoney}
						className="h-80"
						data={buckets.map((item, i) => ({
							label: item.label,
							current: revenueIn(item.days),
							previous: revenueIn(previousBuckets[i].days),
						}))}
						format={formatMoney}
					/>
				</ChartCard>
				<ChartCard description="Share of revenue" title="Sales channels">
					<Donut
						caption="revenue"
						data={CHANNELS.map((key) => ({
							key,
							...CHANNEL_CONFIG[key],
							value: total(days, (day) => day.revenue[key]),
						}))}
						format={formatMoney}
					/>
				</ChartCard>
			</div>

			<div className="grid gap-5 xl:grid-cols-3">
				<ChartCard description="By revenue" title="Top products">
					<RankedBars
						color="var(--chart-3)"
						data={PRODUCTS.slice(0, 6).map((product) => ({
							label: product.name,
							value: revenueIn(days) * product.share,
						}))}
						format={formatMoney}
						label="Revenue"
					/>
				</ChartCard>
				<ChartCard
					action={
						<Button
							nativeButton={false}
							render={<a href="#orders" />}
							size="sm"
							variant="neutral"
						>
							View all
						</Button>
					}
					className="xl:col-span-2"
					title="Recent orders"
				>
					<OrderTable orders={ORDERS.slice(0, 5)} />
				</ChartCard>
			</div>
		</>
	);
}
