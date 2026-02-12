import Link from "next/link";
import DarkTheme from "./components/darkTheme";

export default function Home() {
	return (
		<div className="min-h-screen p-8 sm:p-20">
			<main className="max-w-4xl mx-auto space-y-12">
				<DarkTheme />
				<div className="text-center space-y-4 pt-10">
					<h1 className="text-5xl font-extrabold tracking-tight text-gray-900">Next.js Patterns & Features</h1>
					<p className="text-xl text-gray-700">Explore advanced composition patterns and new React features.</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					<Link
						href="/donut"
						className="group block p-8 bg-card-bg rounded-2xl border border-card-border shadow-sm hover:shadow-xl hover:border-purple-500/50 transition-all duration-300">
						<div className="space-y-4">
							<div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-2xl">
								🍩
							</div>
							<div>
								<h2 className="text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
									Donut Pattern
								</h2>
								<p className="mt-2 text-gray-700 leading-relaxed">
									Learn how to compose Server Components inside Client Components while keeping them as Server
									Components. Includes user data display with random user generation.
								</p>
							</div>
							<div className="flex items-center text-purple-600 font-medium group-hover:translate-x-1 transition-transform">
								View Demo <span>&rarr;</span>
							</div>
						</div>
					</Link>

					{/* Personalized Banner Card */}
					<Link
						href="/banner"
						className="group block p-8 bg-card-bg rounded-2xl border border-card-border shadow-sm hover:shadow-xl hover:border-blue-500/50 transition-all duration-300">
						<div className="space-y-4">
							<div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-2xl">
								🎉
							</div>
							<div>
								<h2 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
									Personalized Banner
								</h2>
								<p className="mt-2 text-gray-700 leading-relaxed">
									Server Components with Suspense fallback. Shows personalized content while loading a meaningful
									generic banner.
								</p>
							</div>
							<div className="flex items-center text-blue-600 font-medium group-hover:translate-x-1 transition-transform">
								View Demo <span>&rarr;</span>
							</div>
						</div>
					</Link>
				</div>

				<footer className="text-center text-sm text-gray-600 mt-auto">
					Built with Next.js and React 19 (or latest compatible).
				</footer>
			</main>
		</div>
	);
}
