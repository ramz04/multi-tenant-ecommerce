import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

import * as React from "react";

import { buttonVariants } from "@/components/ui/button";

import { cn } from "@/lib/utils";

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
	return (
		<nav
			aria-label="pagination"
			className={cn("mx-auto flex w-full justify-center", className)}
			data-slot="pagination"
			role="navigation"
			{...props}
		/>
	);
}

function PaginationContent({
	className,
	...props
}: React.ComponentProps<"ul">) {
	return (
		<ul
			className={cn("flex flex-row items-center gap-1", className)}
			data-slot="pagination-content"
			{...props}
		/>
	);
}

function PaginationItem({ className, ...props }: React.ComponentProps<"li">) {
	return (
		<li className={cn("", className)} data-slot="pagination-item" {...props} />
	);
}

function PaginationLink({
	className,
	isActive,
	size = "icon",
	...props
}: React.ComponentProps<"a"> & {
	isActive?: boolean;
	size?: "default" | "sm" | "lg" | "icon";
}) {
	return (
		<a
			aria-current={isActive ? "page" : undefined}
			className={cn(
				buttonVariants({
					variant: "noShadow",
					size,
				}),
				"bg-background text-foreground",
				isActive && "bg-main text-main-foreground",
				className
			)}
			data-slot="pagination-link"
			{...props}
		/>
	);
}

function PaginationPrevious({
	className,
	...props
}: React.ComponentProps<typeof PaginationLink>) {
	return (
		<PaginationLink
			aria-label="Go to previous page"
			className={cn("gap-1 pl-2.5", className)}
			data-slot="pagination-previous"
			size="default"
			{...props}
		>
			<ChevronLeft className="size-4" />
			<span>Previous</span>
		</PaginationLink>
	);
}

function PaginationNext({
	className,
	...props
}: React.ComponentProps<typeof PaginationLink>) {
	return (
		<PaginationLink
			aria-label="Go to next page"
			className={cn("gap-1 pr-2.5", className)}
			data-slot="pagination-next"
			size="default"
			{...props}
		>
			<span>Next</span>
			<ChevronRight className="size-4" />
		</PaginationLink>
	);
}

function PaginationEllipsis({
	className,
	...props
}: React.ComponentProps<"span">) {
	return (
		<span
			aria-hidden
			className={cn("flex size-9 items-center justify-center", className)}
			data-slot="pagination-ellipsis"
			{...props}
		>
			<MoreHorizontal className="size-4" />
			<span className="sr-only">More pages</span>
		</span>
	);
}

export {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
};
