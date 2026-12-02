"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Area, AreaChart, YAxis } from "recharts";

import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import type { ChartConfig } from "@/components/ui/chart";

import { cn } from "@/lib/utils";

import { ANIMATION, Chart } from "./charts";
import type { Status } from "./data";
import { STATUS_COLORS } from "./data";

const SPARK_CONFIG = { value: { label: "Value" } } satisfies ChartConfig;

// Change against the previous period. `invert` is for figures where lower is
// better, such as refunds.
function Delta({
	current,
	previous,
	invert = false,
}: {
	current: number;
	previous: number;
	invert?: boolean;
}) {
	const change = previous === 0 ? 0 : ((current - previous) / previous) * 100;
	const up = change >= 0;

	return (
		<Badge className={up === invert ? "bg-chart-2" : "bg-chart-4"}>
			{up ? <ArrowUpRight /> : <ArrowDownRight />}
			{up ? "+" : "−"}
			{Math.abs(change).toFixed(1)}%
		</Badge>
	);
}

export function StatGrid({ children }: { children: ReactNode }) {
	return (
		<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
			{children}
		</div>
	);
}

// `compare` adds the change badge and `trend` the sparkline.
export function StatCard({
	label,
	value,
	compare,
	invert,
	trend,
	color = "var(--chart-1)",
}: {
	label: string;
	value: string;
	compare?: { current: number; previous: number };
	invert?: boolean;
	trend?: number[];
	color?: string;
}) {
	return (
		<Card className="bg-secondary-background min-w-0" size="sm">
			<CardContent className="flex flex-col gap-2">
				<div className="flex min-h-6 items-center justify-between gap-2">
					<p className="text-sm">{label}</p>
					{compare && <Delta {...compare} invert={invert} />}
				</div>
				<div className="flex items-end justify-between gap-4">
					<p className="font-heading text-3xl tabular-nums">{value}</p>
					{trend && (
						<Chart
							aria-hidden
							className="pointer-events-none aspect-auto h-10 w-20 shrink-0"
							config={SPARK_CONFIG}
						>
							<AreaChart
								accessibilityLayer={false}
								data={trend.map((item) => ({ value: item }))}
								margin={{ top: 2, right: 2, bottom: 2, left: 2 }}
							>
								<YAxis domain={["dataMin", "dataMax"]} hide />
								<Area
									dataKey="value"
									fill={color}
									type="linear"
									{...ANIMATION}
								/>
							</AreaChart>
						</Chart>
					)}
				</div>
			</CardContent>
		</Card>
	);
}

export function ChartCard({
	title,
	description,
	action,
	className,
	children,
}: {
	title: string;
	description?: string;
	action?: ReactNode;
	className?: string;
	children: ReactNode;
}) {
	return (
		<Card className={cn("bg-secondary-background min-w-0", className)}>
			<CardHeader>
				<CardTitle>{title}</CardTitle>
				{description && <CardDescription>{description}</CardDescription>}
				{action && <CardAction>{action}</CardAction>}
			</CardHeader>
			<CardContent className="flex min-w-0 flex-1 flex-col justify-center">
				{children}
			</CardContent>
		</Card>
	);
}

export function StatusBadge({ status }: { status: Status }) {
	return <Badge style={{ background: STATUS_COLORS[status] }}>{status}</Badge>;
}

// Grid of values shaded on a single-hue scale. Missing cells stay blank.
export function Heatmap({
	corner,
	columns,
	rows,
	max,
	suffix = "",
}: {
	corner: string;
	columns: string[];
	rows: { label: string; values: number[] }[];
	max: number;
	suffix?: string;
}) {
	return (
		<div className="overflow-x-auto">
			<table className="w-full min-w-120 border-separate border-spacing-1 text-center text-xs tabular-nums">
				<thead>
					<tr>
						<th className="font-base pb-1 text-left" scope="col">
							{corner}
						</th>
						{columns.map((column) => (
							<th className="font-base pb-1" key={column} scope="col">
								{column}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => (
						<tr key={row.label}>
							<th className="font-heading pr-2 text-left" scope="row">
								{row.label}
							</th>
							{columns.map((column, i) => {
								const value = row.values[i];
								if (value === undefined) {
									return <td key={column} />;
								}
								return (
									<td
										className="rounded-base border-border h-9 border-2"
										key={column}
										style={{
											background: `color-mix(in oklab, var(--chart-4) ${Math.round((value / max) * 100)}%, var(--secondary-background))`,
										}}
										title={`${row.label}, ${column}: ${value}${suffix}`}
									>
										{value}
										{suffix}
									</td>
								);
							})}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
