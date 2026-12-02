export default function Star27({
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
				d="M195 195c-54.245-54.245-135.755-54.245-190 0C59.245 140.755 59.245 59.245 5 5c54.245 54.245 135.755 54.245 190 0-54.245 54.245-54.245 135.755 0 190"
				fill={color ?? "currentColor"}
				stroke={stroke}
				strokeWidth={strokeWidth}
			/>
		</svg>
	);
}
