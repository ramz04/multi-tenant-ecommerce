"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";

import * as React from "react";

import { cn } from "@/lib/utils";

function Progress({
	className,
	children,
	value,
	...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
	return (
		<ProgressPrimitive.Root
			className={cn("flex w-full flex-wrap gap-2", className)}
			data-slot="progress"
			value={value}
			{...props}
		>
			{children}
			<ProgressTrack>
				<ProgressIndicator />
			</ProgressTrack>
		</ProgressPrimitive.Root>
	);
}

function ProgressTrack({
	className,
	...props
}: React.ComponentProps<typeof ProgressPrimitive.Track>) {
	return (
		<ProgressPrimitive.Track
			className={cn(
				"relative h-4 w-full overflow-hidden rounded-base border-2 border-border bg-secondary-background",
				className
			)}
			data-slot="progress-track"
			{...props}
		/>
	);
}

function ProgressIndicator({
	className,
	...props
}: React.ComponentProps<typeof ProgressPrimitive.Indicator>) {
	return (
		<ProgressPrimitive.Indicator
			className={cn(
				"h-full border-r-2 border-border bg-main transition-all",
				className
			)}
			data-slot="progress-indicator"
			{...props}
		/>
	);
}

function ProgressLabel({
	className,
	...props
}: React.ComponentProps<typeof ProgressPrimitive.Label>) {
	return (
		<ProgressPrimitive.Label
			className={cn("text-sm font-heading text-foreground", className)}
			data-slot="progress-label"
			{...props}
		/>
	);
}

function ProgressValue({
	className,
	...props
}: React.ComponentProps<typeof ProgressPrimitive.Value>) {
	return (
		<ProgressPrimitive.Value
			className={cn(
				"ms-auto text-sm font-base text-foreground tabular-nums",
				className
			)}
			data-slot="progress-value"
			{...props}
		/>
	);
}

export {
	Progress,
	ProgressIndicator,
	ProgressLabel,
	ProgressTrack,
	ProgressValue,
};
