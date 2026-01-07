import Image from "next/image";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4">

      <Image
        src="/kandi_logo.jpeg"
        alt="Kandi logo"
        width={350}       // adjust if you want bigger/smaller
        height={350}
        className="mb-4"
        priority
      />

      <p className="text-lg text-gray-600 mb-6 text-center max-w-xl">
        A new way to connect with ravers you actually vibe with.
      </p>

      <p className="text-sm text-gray-500 text-center">
        This is our early landing page. Real product coming soon. 🚧
      </p>
    </main>
  );
}