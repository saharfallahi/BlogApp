import Link from "next/link";
import styles from "./page.module.css";
import Button from "@/ui/Button";

export const metadata = {
  title:"خانه | بلاگ اپ"
 
};

export default function Home() {
  return (
    <div>
      <h1 className="font-bold text-center text-2xl md:text-5xl text-secondary-800 my-20">
        برنامه مدیریت بلاگ
      </h1>
      <div>
        <p className="text-center text-secondary-500 text-lg leading-loose mb-2">
           با ما به دنیای نوشتن خوش اومدی !
        </p>
        <p className="text-center text-secondary-500 text-md leading-loose">
          اینجا می‌تونی راحت و بدون دردسر، وبلاگت رو مدیریت و نوشته هات رو به
          دنیا نشون بدی
        </p>
        <div className="flex justify-center gap-x-8 w-full mt-10">
          <Button variant="outline">
            <Link href="/blogs">مطالعه بلاگ های دیگران</Link>
          </Button>
          <Button variant="primary">
            <Link href="/profile">مدیریت بلاگ خودت</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
