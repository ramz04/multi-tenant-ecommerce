"use client";

import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import { CheckIcon } from "lucide-react";

import * as React from "react";

import { type Button, buttonVariants } from "@/components/ui/button";

import { cn } from "@/lib/utils";

function Questionnaire({
	className,
	...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Root>) {
	return (
		<QuestionnairePrimitive.Root
			className={cn("flex w-full min-w-0 flex-col gap-6", className)}
			data-slot="questionnaire"
			{...props}
		/>
	);
}

function QuestionnaireProgress({
	className,
	...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Progress>) {
	return (
		<QuestionnairePrimitive.Progress
			className={cn(
				"min-h-[1lh] w-fit min-w-[14ch] text-xs font-base text-foreground tabular-nums",
				className
			)}
			data-slot="questionnaire-progress"
			{...props}
		/>
	);
}

function QuestionnaireItem({
	className,
	...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Item>) {
	return (
		<QuestionnairePrimitive.Item
			className={cn(
				"flex min-w-0 flex-col gap-5 border-0 p-0 outline-none",
				className
			)}
			data-slot="questionnaire-item"
			{...props}
		/>
	);
}

function QuestionnaireTitle({
	className,
	...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Title>) {
	return (
		<QuestionnairePrimitive.Title
			className={cn(
				"text-base leading-snug font-heading text-foreground text-pretty [&:not(:has(~[data-slot=questionnaire-description]))]:mb-4",
				className
			)}
			data-slot="questionnaire-title"
			{...props}
		/>
	);
}

function QuestionnaireDescription({
	className,
	...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Description>) {
	return (
		<QuestionnairePrimitive.Description
			className={cn("text-sm font-base text-pretty text-foreground", className)}
			data-slot="questionnaire-description"
			{...props}
		/>
	);
}

function QuestionnaireChoices({
	className,
	...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Choices>) {
	return (
		<QuestionnairePrimitive.Choices
			className={cn(
				"group/questionnaire-choices grid min-w-0 gap-3",
				className
			)}
			data-slot="questionnaire-choices"
			{...props}
		/>
	);
}

function QuestionnaireChoice({
	children,
	className,
	...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Choice>) {
	return (
		<QuestionnairePrimitive.Choice
			className={cn(
				"group/questionnaire-choice relative flex min-h-11 cursor-pointer items-start gap-3 rounded-base border-2 border-border bg-secondary-background px-4 py-3 text-start text-sm font-base text-foreground transition-colors outline-none select-none has-[>input:focus-visible]:ring-2 has-[>input:focus-visible]:ring-black has-[>input:focus-visible]:ring-offset-2 data-checked:bg-background",
				"data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
				className
			)}
			data-slot="questionnaire-choice"
			{...props}
		>
			<QuestionnairePrimitive.ChoiceInput
				className="absolute inset-0 z-10 size-full cursor-pointer opacity-0"
				data-slot="questionnaire-choice-input"
			/>
			<span
				aria-hidden="true"
				className="pointer-events-none relative flex size-4 shrink-0 translate-y-[--spacing(0.45)] items-center justify-center rounded-base border-2 border-border bg-secondary-background text-main-foreground group-has-data-[slot=questionnaire-choice-description]/questionnaire-choice:translate-y-0.5 group-data-[type=radio]/questionnaire-choice:rounded-full group-data-checked/questionnaire-choice:bg-main group-data-checked/questionnaire-choice:group-data-[type=radio]/questionnaire-choice:bg-transparent"
				data-slot="questionnaire-choice-indicator"
			>
				<span
					className="hidden size-2 rounded-full bg-current group-data-[type=checkbox]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:block"
					data-slot="questionnaire-choice-indicator-dot"
				/>
				<CheckIcon
					className="hidden size-3.5 group-data-[type=radio]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:block"
					data-slot="questionnaire-choice-indicator-check"
				/>
			</span>
			<QuestionnairePrimitive.ChoiceLabel
				className="flex min-w-0 flex-1 flex-col gap-0.5 leading-snug"
				data-slot="questionnaire-choice-label"
			>
				{children}
			</QuestionnairePrimitive.ChoiceLabel>
			<QuestionnairePrimitive.ChoiceShortcut
				className="pointer-events-none ms-auto hidden size-5 shrink-0 items-center justify-center rounded-full border-2 border-border bg-secondary-background text-xs leading-none font-base text-foreground group-data-checked/questionnaire-choice:bg-background group-data-[shortcut]/questionnaire-choice:inline-flex"
				data-slot="questionnaire-choice-shortcut"
			/>
		</QuestionnairePrimitive.Choice>
	);
}

function QuestionnaireChoiceDescription({
	className,
	...props
}: React.ComponentProps<"span">) {
	return (
		<span
			className={cn("text-foreground", className)}
			data-slot="questionnaire-choice-description"
			{...props}
		/>
	);
}

function QuestionnaireInput({
	className,
	...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Input>) {
	return (
		<div
			className="group/questionnaire-input relative w-full min-w-0"
			data-slot="questionnaire-input-wrapper"
		>
			<QuestionnairePrimitive.Input
				className={cn(
					"flex h-10 min-h-10 w-full min-w-0 rounded-base border-2 border-border bg-secondary-background px-3 py-2 text-base font-base text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-0 md:text-sm",
					"selection:bg-main selection:text-main-foreground placeholder:text-foreground/50",
					className
				)}
				data-slot="questionnaire-input"
				{...props}
			/>
		</div>
	);
}

function QuestionnaireError({
	className,
	...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Error>) {
	return (
		<QuestionnairePrimitive.Error
			className={cn("mt-2 text-sm font-base text-red-500", className)}
			data-slot="questionnaire-error"
			{...props}
		/>
	);
}

function QuestionnaireActions({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"grid min-h-11 w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 sm:min-h-8",
				className
			)}
			data-slot="questionnaire-actions"
			{...props}
		/>
	);
}

function QuestionnairePrevious({
	children,
	className,
	size = "sm",
	variant = "neutral",
	...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Previous> &
	Pick<React.ComponentProps<typeof Button>, "size" | "variant">) {
	return (
		<QuestionnairePrimitive.Previous
			className={cn(
				buttonVariants({ size, variant }),
				"col-start-1 row-start-1 min-h-11 justify-self-start sm:min-h-0",
				className
			)}
			data-size={size}
			data-slot="questionnaire-previous"
			data-variant={variant}
			{...props}
		>
			{children ?? "Previous"}
		</QuestionnairePrimitive.Previous>
	);
}

function QuestionnaireSkip({
	children,
	className,
	size = "sm",
	variant = "neutral",
	...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Skip> &
	Pick<React.ComponentProps<typeof Button>, "size" | "variant">) {
	return (
		<QuestionnairePrimitive.Skip
			className={cn(
				buttonVariants({ size, variant }),
				"col-start-2 row-start-1 min-h-11 justify-self-end sm:min-h-0",
				className
			)}
			data-size={size}
			data-slot="questionnaire-skip"
			data-variant={variant}
			{...props}
		>
			{children ?? "Skip"}
		</QuestionnairePrimitive.Skip>
	);
}

function QuestionnaireNext({
	children,
	className,
	size = "sm",
	variant = "default",
	...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Next> &
	Pick<React.ComponentProps<typeof Button>, "size" | "variant">) {
	return (
		<QuestionnairePrimitive.Next
			className={cn(
				buttonVariants({ size, variant }),
				"col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0",
				className
			)}
			data-size={size}
			data-slot="questionnaire-next"
			data-variant={variant}
			{...props}
		>
			{children ?? "Next"}
		</QuestionnairePrimitive.Next>
	);
}

function QuestionnaireSubmit({
	children,
	className,
	size = "sm",
	variant = "default",
	...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Submit> &
	Pick<React.ComponentProps<typeof Button>, "size" | "variant">) {
	return (
		<QuestionnairePrimitive.Submit
			className={cn(
				buttonVariants({ size, variant }),
				"col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0",
				className
			)}
			data-size={size}
			data-slot="questionnaire-submit"
			data-variant={variant}
			{...props}
		>
			{children ?? "Submit"}
		</QuestionnairePrimitive.Submit>
	);
}

export {
	Questionnaire,
	QuestionnaireActions,
	QuestionnaireChoice,
	QuestionnaireChoiceDescription,
	QuestionnaireChoices,
	QuestionnaireDescription,
	QuestionnaireError,
	QuestionnaireInput,
	QuestionnaireItem,
	QuestionnaireNext,
	QuestionnairePrevious,
	QuestionnaireProgress,
	QuestionnaireSkip,
	QuestionnaireSubmit,
	QuestionnaireTitle,
};
