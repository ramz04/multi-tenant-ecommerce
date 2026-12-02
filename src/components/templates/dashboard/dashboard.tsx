"use client";

import { Download } from "lucide-react";
import type { ComponentType, CSSProperties } from "react";
import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";

import AppSidebar from "./app-sidebar";
import Billing from "./billing";
import Customers from "./customers";
import type { Period } from "./data";
import {
	downloadCsv,
	getPeriod,
	ordersOf,
	RANGES,
	revenueOf,
	sessionsOf,
} from "./data";
import Inventory from "./inventory";
import Marketing from "./marketing";
import Orders from "./orders";
import Overview from "./overview";
import Profile from "./profile";
import Revenue from "./revenue";

const PAGES: Record<
	string,
	{
		title: string;
		component: ComponentType<{ period: Period }>;
		// Account pages have no date range or export.
		account?: boolean;
	}
> = {
	overview: { title: "Overview", component: Overview },
	revenue: { title: "Revenue", component: Revenue },
	marketing: { title: "Marketing", component: Marketing },
	orders: { title: "Orders", component: Orders },
	customers: { title: "Customers", component: Customers },
	inventory: { title: "Inventory", component: Inventory },
	profile: { title: "Profile", component: Profile, account: true },
	billing: { title: "Billing", component: Billing, account: true },
};

// The open page lives in the URL hash, so the back button and shared links
// work while everything stays on one route.
function useHashPage() {
	const [page, setPage] = useState("overview");

	useEffect(() => {
		const read = () => {
			const hash = window.location.hash.slice(1);
			setPage(hash in PAGES ? hash : "overview");
			window.scrollTo({ top: 0, behavior: "instant" });
		};
		read();
		window.addEventListener("hashchange", read);
		return () => window.removeEventListener("hashchange", read);
	}, []);

	return page;
}

function exportCsv(period: Period) {
	downloadCsv("tally-report.csv", [
		["date", "revenue", "orders", "refunds", "new_customers", "sessions"],
		...period.days.map((day) => [
			day.date.toISOString().slice(0, 10),
			revenueOf(day),
			ordersOf(day),
			day.refunds,
			day.newCustomers,
			sessionsOf(day),
		]),
	]);
}

export default function Dashboard() {
	const page = useHashPage();
	const [range, setRange] = useState("28");
	const period = useMemo(() => getPeriod(Number(range)), [range]);
	const { title, component: Page, account } = PAGES[page];

	return (
		<SidebarProvider
			className="font-base text-foreground"
			// Collapsed, the sidebar is as wide as the header is tall (h-16).
			style={{ "--sidebar-width-icon": "4rem" } as CSSProperties}
		>
			<AppSidebar active={page} />
			<SidebarInset className="bg-background min-w-0">
				<header className="border-border bg-secondary-background sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b-2 px-4 sm:gap-3 sm:px-6">
					<SidebarTrigger className="size-9 shrink-0" />
					<h1 className="font-heading truncate text-lg sm:text-xl">{title}</h1>
					{!account && (
						<div className="ml-auto flex items-center gap-2 sm:gap-3">
							<Select
								items={RANGES}
								onValueChange={(value) => setRange(value ?? "28")}
								value={range}
							>
								<SelectTrigger
									aria-label="Date range"
									className="bg-secondary-background h-9 w-37"
								>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectGroup>
										{RANGES.map((item) => (
											<SelectItem key={item.value} value={item.value}>
												{item.label}
											</SelectItem>
										))}
									</SelectGroup>
								</SelectContent>
							</Select>
							<Button
								aria-label="Export CSV"
								onClick={() => exportCsv(period)}
								size="sm"
								variant="noShadow"
							>
								<span className="hidden sm:inline">Export</span>
								<Download />
							</Button>
						</div>
					)}
				</header>
				<div className="flex flex-col gap-5 p-4 pb-28 sm:p-6 sm:pb-28">
					<Page period={period} />
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
