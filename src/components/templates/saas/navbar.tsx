"use client";

import { Menu, X } from "lucide-react";

import { useState } from "react";

import { Button } from "@/components/ui/button";

const LINKS = [
	{ label: "Features", href: "#features" },
	{ label: "Product", href: "#product" },
	{ label: "Pricing", href: "#pricing" },
	{ label: "FAQ", href: "#faq" },
];

export default function Navbar() {
	const [open, setOpen] = useState(false);

	return (
		<header className="border-border bg-secondary-background sticky top-0 z-40 border-b-4">
			<div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
				<a className="font-heading flex items-center gap-3 text-xl" href="#">
					<span className="rounded-base border-border bg-main text-main-foreground flex size-8 items-center justify-center border-2">
						P
					</span>
					Planly
				</a>

				<nav className="font-base hidden items-center gap-8 text-sm md:flex">
					{LINKS.map((link) => (
						<a
							className="decoration-2 underline-offset-4 hover:underline"
							href={link.href}
							key={link.href}
						>
							{link.label}
						</a>
					))}
				</nav>

				<div className="hidden items-center gap-3 md:flex">
					<Button size="sm" variant="neutral">
						Sign in
					</Button>
					<Button size="sm">Start free trial</Button>
				</div>

				<Button
					aria-expanded={open}
					aria-label={open ? "Close menu" : "Open menu"}
					className="md:hidden"
					onClick={() => setOpen((o) => !o)}
					size="icon-sm"
					variant="neutral"
				>
					{open ? <X /> : <Menu />}
				</Button>
			</div>

			{open && (
				<div className="border-border border-t-4 md:hidden">
					<nav className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-4">
						{LINKS.map((link) => (
							<a
								className="rounded-base font-base hover:bg-background px-3 py-2"
								href={link.href}
								key={link.href}
								onClick={() => setOpen(false)}
							>
								{link.label}
							</a>
						))}
						<div className="mt-3 grid grid-cols-2 gap-3">
							<Button variant="neutral">Sign in</Button>
							<Button>Start free trial</Button>
						</div>
					</nav>
				</div>
			)}
		</header>
	);
}
