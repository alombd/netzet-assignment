import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">About Us</h1>
      <p className="text-lg text-gray-700 mb-8 max-w-xl text-center">
        This is the About page. Here you can learn more about our Next.js project and its features.
      </p>
      <Link href="/" className="text-blue-600 hover:underline">Go back home</Link>
    </main>
  );
}
