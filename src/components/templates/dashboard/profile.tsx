"use client";

import { useState } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import { NOTIFICATIONS, USER } from "./data";
import { ChartCard } from "./shared";

const FIELDS = [
	{ name: "name", label: "Name", type: "text", autoComplete: "name" },
	{ name: "email", label: "Email", type: "email", autoComplete: "email" },
	{ name: "role", label: "Role", type: "text", autoComplete: "off" },
	{ name: "store", label: "Store", type: "text", autoComplete: "off" },
] as const;

export default function Profile() {
	const [saved, setSaved] = useState(false);

	return (
		<div className="grid items-start gap-5 xl:grid-cols-3">
			<ChartCard
				className="xl:col-span-2"
				description="Shown to your team and on exported reports"
				title="Your details"
			>
				<form
					className="flex flex-col gap-5"
					onChange={() => setSaved(false)}
					onSubmit={(event) => {
						event.preventDefault();
						// Send the form to your API here.
						setSaved(true);
					}}
				>
					<div className="flex items-center gap-4">
						<Avatar size="lg">
							<AvatarFallback className="bg-chart-3">
								{USER.initials}
							</AvatarFallback>
						</Avatar>
						<div className="min-w-0">
							<p className="font-heading truncate text-lg">{USER.name}</p>
							<p className="truncate text-sm">Member since {USER.since}</p>
						</div>
					</div>
					<div className="grid gap-5 sm:grid-cols-2">
						{FIELDS.map(({ name, label, ...field }) => (
							<div className="flex flex-col gap-2" key={name}>
								<Label htmlFor={`profile-${name}`}>{label}</Label>
								<Input
									defaultValue={USER[name]}
									id={`profile-${name}`}
									name={name}
									required
									{...field}
								/>
							</div>
						))}
					</div>
					<div className="flex items-center gap-4">
						<Button type="submit">Save changes</Button>
						<p aria-live="polite" className="text-sm">
							{saved && "Changes saved."}
						</p>
					</div>
				</form>
			</ChartCard>

			<ChartCard description="Sent to your email" title="Notifications">
				<ul className="flex flex-col gap-5">
					{NOTIFICATIONS.map((item) => (
						<li
							className="flex items-center justify-between gap-4"
							key={item.id}
						>
							<div className="flex flex-col gap-1.5">
								<Label htmlFor={`notify-${item.id}`}>{item.label}</Label>
								<p className="text-sm" id={`notify-${item.id}-text`}>
									{item.description}
								</p>
							</div>
							<Switch
								aria-describedby={`notify-${item.id}-text`}
								defaultChecked={item.enabled}
								id={`notify-${item.id}`}
							/>
						</li>
					))}
				</ul>
			</ChartCard>
		</div>
	);
}
