import { FileInput, Rocket, Workflow } from "lucide-react";

import Star4 from "@/components/stars/s4";
import Star29 from "@/components/stars/s29";
import { cn } from "@/lib/utils";

import { SectionStars } from "./decor-star";
import SectionHeading from "./section-heading";

const STEPS = [
	{
		icon: FileInput,
		title: "Import in one click",
		description:
			"Bring issues, projects and people over from Jira, GitHub or a CSV. History and comments come along too.",
		color: "bg-chart-1",
	},
	{
		icon: Workflow,
		title: "Automate the busywork",
		description:
			"Turn on agents and rules that triage, label and assign, so humans only touch what needs a human.",
		color: "bg-chart-3",
	},
	{
		icon: Rocket,
		title: "Ship on schedule",
		description:
			"Plan cycles, spot blockers early and release on time, every time. Your stakeholders get live updates.",
		color: "bg-chart-4",
	},
];

export default function HowItWorks() {
	return (
		<section className="border-border bg-background relative isolate overflow-hidden border-b-4 px-5 py-24">
			<SectionStars
				stars={[
					{
						star: Star29,
						color: "var(--chart-3)",
						className:
							"-left-16 lg:-left-10 top-[40%] size-24 rotate-[50deg] lg:size-40",
					},
					{
						star: Star4,
						color: "var(--chart-2)",
						className:
							"-right-16 lg:-right-10 top-4 size-24 -rotate-12 lg:size-40",
					},
				]}
			/>

			<div className="relative mx-auto w-full max-w-6xl">
				<SectionHeading
					description="Most teams switch in an afternoon. No consultants, no migration project."
					eyebrow="How it works"
					title="Up and running before your coffee cools"
				/>

				<ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
					<span
						aria-hidden
						className="border-border absolute top-6 right-[16.67%] left-[16.67%] hidden -translate-y-1/2 border-t-2 md:block"
					/>
					{STEPS.map(({ icon: Icon, title, description, color }) => (
						<li
							className="relative flex flex-col items-center text-center"
							key={title}
						>
							<span
								className={cn(
									"rounded-base border-border flex size-12 items-center justify-center border-2",
									color
								)}
							>
								<Icon className="size-6" />
							</span>
							<h3 className="font-heading mt-6 text-xl">{title}</h3>
							<p className="font-base mt-2 max-w-xs text-sm">{description}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
