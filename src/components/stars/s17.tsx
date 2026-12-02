export default function Star17({
	color,
	size,
	stroke,
	strokeWidth,
	pathClassName,
	width,
	height,
	...props
}: React.SVGProps<SVGSVGElement> & {
	color?: string;
	size?: number;
	stroke?: string;
	pathClassName?: string;
	strokeWidth?: number;
}) {
	return (
		<svg
			fill="none"
			height={size ?? height}
			viewBox="0 0 200 200"
			width={size ?? width}
			xmlns="http://www.w3.org/2000/svg"
			{...props}
		>
			<path
				className={pathClassName}
				d="m100 5 14.542 59.893 52.633-32.068-32.068 52.633L195 100l-59.893 14.542 32.068 52.633-52.633-32.068L100 195l-14.542-59.893-52.633 32.068 32.068-52.633L5 100l59.893-14.542-32.068-52.633 52.633 32.068z"
				fill={color ?? "currentColor"}
				stroke={stroke}
				strokeWidth={strokeWidth}
			/>
		</svg>
	);
}
