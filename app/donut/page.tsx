import Link from "next/link";
import { Suspense } from "react";
import { DismissibleWrapper } from "../components/ui/DismissibleWrapper";
import { UserData } from "./UserData";
import { MotionDiv } from "../components/ui/MotionWrappers";
import { CategoryList } from "./CategoryList";

export default function DonutPage() {
	return (
		<div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white p-8">
			<div className="max-w-5xl mx-auto">
				<Link
					href="/"
					className="inline-flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 mb-8 transition-colors group focus:outline-none focus:ring-2 focus:ring-gray-300 px-3 py-1.5 rounded-lg">
					<span className="group-hover:-translate-x-1 transition-transform">←</span>
					Back to home
				</Link>
				<h1 className="text-5xl font-bold text-gray-900 mb-4">Donut Pattern with Motion</h1>
				<p className="text-xl text-gray-600 mb-12">
					Composing Server Components inside Client Components with smooth animations using Framer Motion.
				</p>

				{/* Main User Data Card with Bounce Effect */}
				<MotionDiv
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.5, delay: 0.2 }}
					className="mb-12">
					<div className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow p-8">
						<div className="flex items-center gap-3 mb-6">
							<div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center">
								<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
								</svg>
							</div>
							<div>
								<h2 className="text-2xl font-bold text-gray-900">User Profile</h2>
								<p className="text-gray-600">Server-fetched data with client animations</p>
							</div>
						</div>

						{/* Pattern: Server Component as child of Client Component */}
						<MotionDiv
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.4, delay: 0.3 }}>
							<DismissibleWrapper>
								<Suspense
									fallback={
										<div className="flex items-center gap-4 p-6">
											<div className="w-20 h-20 rounded-xl bg-gray-200 animate-pulse"></div>
											<div className="space-y-3 flex-1">
												<div className="h-5 bg-gray-200 rounded w-1/3 animate-pulse"></div>
												<div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
											</div>
										</div>
									}>
									<UserData />
								</Suspense>
							</DismissibleWrapper>
						</MotionDiv>
					</div>
				</MotionDiv>

				<h3 className="text-2xl font-bold text-gray-900 mb-6">Show More Pattern - Server + Client</h3>
				<div className="bg-linear-to-br from-white to-gray-50 border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow p-8">
					<div className="mb-4">
						<h4 className="text-lg font-bold text-gray-900 mb-2">Product Categories</h4>
						<p className="text-gray-600 mb-6">
							Server component fetches data, client component manages visibility state. Shows 5 items initially with a
							"Show More" button.
						</p>
					</div>
					<Suspense fallback={<div className="text-gray-500">Loading categories...</div>}>
						<CategoryList />
					</Suspense>
				</div>
			</div>
		</div>
	);
}
