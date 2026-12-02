const LINKS = {
	Product: ["Features", "Pricing", "Changelog", "Roadmap", "Integrations"],
	Company: ["About", "Blog", "Careers", "Customers"],
	Resources: ["Docs", "API reference", "Guides", "Status"],
	Legal: ["Privacy", "Terms", "Security", "DPA"],
};

export default function Footer() {
	return (
		<footer className="bg-secondary-background px-5 py-16">
			<div className="mx-auto w-full max-w-6xl">
				<div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-6">
					<div className="col-span-2 sm:col-span-4 lg:col-span-2">
						<a
							className="font-heading flex items-center gap-3 text-xl"
							href="#"
						>
							<span className="rounded-base border-border bg-main text-main-foreground flex size-8 items-center justify-center border-2">
								P
							</span>
							Planly
						</a>
						<p className="font-base mt-4 max-w-xs text-sm">
							The fast, focused project tracker for teams that ship.
						</p>
					</div>

					{Object.entries(LINKS).map(([category, links]) => (
						<div key={category}>
							<p className="font-heading text-lg">{category}</p>
							<ul className="mt-3 space-y-1">
								{links.map((link) => (
									<li key={link}>
										<a
											className="font-base inline-block py-1.5 text-sm decoration-2 underline-offset-4 hover:underline"
											href="#"
										>
											{link}
										</a>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<p className="font-base mt-14 text-center text-sm">
					© 2026 Planly Inc. All rights reserved.
				</p>
			</div>
		</footer>
	);
}
