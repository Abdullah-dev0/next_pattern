import Link from "next/link";
import { Suspense } from "react";
import { DismissibleWrapper } from "../components/ui/DismissibleWrapper";
import { PersonalizedBanner, GeneralBanner } from "./Banner";

export default function BannerPage() {
	return (
		<div className="min-h-screen  from-white via-gray-50 to-white p-8">
			<div className="max-w-5xl mx-auto">
				<Link
					href="/"
					className="inline-flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 mb-8 transition-colors group focus:outline-none focus:ring-2 focus:ring-gray-300 px-3 py-1.5 rounded-lg">
					<span className="group-hover:-translate-x-1 transition-transform">←</span>
					Back to home
				</Link>
				<h1 className="text-5xl font-bold mb-4">Personalized Banner Pattern</h1>
				<p className="text-xl text-gray-600 mb-12">
					Composing Server Components with Suspense to create a smart banner that shows personalized content while
					loading a generic fallback.
				</p>

				{/* Banner Example */}
				<div className="mb-12">
					<DismissibleWrapper>
						<Suspense fallback={<GeneralBanner />}>
							<PersonalizedBanner />
						</Suspense>
					</DismissibleWrapper>
				</div>
			</div>
		</div>
	);
}
