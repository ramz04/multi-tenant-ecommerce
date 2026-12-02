"use client";

import { Check } from "lucide-react";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function EmailCapture({
	cta = "Get started",
	variant = "default",
	className,
}: {
	cta?: string;
	variant?: "default" | "neutral";
	className?: string;
}) {
	const id = useId();
	const [submitted, setSubmitted] = useState(false);

	if (submitted) {
		return (
			<p
				className={cn(
					"rounded-base border-border bg-chart-4 font-heading text-foreground shadow-shadow flex h-11 w-fit items-center gap-2 border-2 px-4 text-sm",
					className
				)}
				role="status"
			>
				<Check className="size-4" /> You&apos;re on the list. Check your inbox.
			</p>
		);
	}

	return (
		<form
			className={cn(
				"flex w-full max-w-md flex-col gap-3 sm:flex-row",
				className
			)}
			onSubmit={(e) => {
				e.preventDefault();
				setSubmitted(true);
			}}
		>
			<label className="sr-only" htmlFor={id}>
				Work email
			</label>
			<Input
				className="h-11"
				id={id}
				placeholder="Work email"
				required
				type="email"
			/>
			<Button className="shrink-0" size="lg" type="submit" variant={variant}>
				{cta}
			</Button>
		</form>
	);
}
