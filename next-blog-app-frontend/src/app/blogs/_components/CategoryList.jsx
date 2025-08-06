import Link from "next/link";

async function CategoryList() {
  const res = await fetch("http://localhost:5000/api/category/list");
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
