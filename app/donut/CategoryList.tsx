import ShowMore from "@/app/components/ui/ShowMore";

const mockCategories = [
	{ id: 1, name: "Electronics" },
	{ id: 2, name: "Clothing" },
	{ id: 3, name: "Home & Garden" },
	{ id: 4, name: "Sports" },
	{ id: 5, name: "Books" },
	{ id: 6, name: "Toys & Games" },
	{ id: 7, name: "Beauty & Personal Care" },
	{ id: 8, name: "Health & Wellness" },
	{ id: 9, name: "Food & Beverage" },
	{ id: 10, name: "Automotive" },
	{ id: 11, name: "Office Supplies" },
	{ id: 12, name: "Pet Supplies" },
];

// Simulate async data fetching (this would normally be a real database query)
async function getCategoriesData() {
	// Simulate network delay
	await new Promise((resolve) => setTimeout(resolve, 1000));
	return mockCategories;
}

export async function CategoryList() {
	const categories = await getCategoriesData();

	return (
		<ShowMore initial={5}>
			{categories.map((category) => (
				<div
					key={category.id}
					className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">
					<div className="w-8 h-8 rounded bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold">
						{category.id}
					</div>
					<span className="text-gray-900 font-medium">{category.name}</span>
				</div>
			))}
		</ShowMore>
	);
}
