import Link from "next/link";

async function CategoryList() {
      // await new Promise((res) => setTimeout(() => res(), 2000));

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/category/list`);
  const {
    data: { categories },
  } = await res.json();

  return (
    <ul className="space-y-4">
      <Link href={`/blogs`} className=" hover:text-primary-900">همه</Link>
      {categories.map((category) => {
        return (
          <li key={category._id} className="hover:text-primary-900">
            <Link href={`/blogs/category/${category.slug}`}>
              {category.title}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default CategoryList;
