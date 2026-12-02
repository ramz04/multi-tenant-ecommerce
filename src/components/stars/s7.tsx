export default function Star7({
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
				d="m100 5 6.718 88.283L195 100l-88.282 6.718L100 195l-6.718-88.282L5 100l88.283-6.718z"
				fill={color ?? "currentColor"}
				stroke={stroke}
				strokeWidth={strokeWidth}
			/>
		</svg>
	);
}
