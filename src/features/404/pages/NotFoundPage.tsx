import { Button } from "@/components/ui/button";
import Link from "next/link";

const NotFoundPage = () => {
  return (
    <main>
      <div className="min-h-screen flex flex-col justify-center items-center gap-4">
        <h1 className="text-5xl sm:text-7xl font-bold">404</h1>
        <p className="text-lg sm:text-2xl text-gray-700">Page not found</p>
        <Link href="/">
          <Button>Back</Button>
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;
