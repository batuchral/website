import Link from "next/link";

const homeBackground =
  "https://img.magnific.com/premium-photo/purple-background-image-download-free-online-hd-4k_926199-1116225.jpg";

export default function Home() {
  return (
    <div
      className="min-h-screen bg-purple-900 bg-cover bg-center px-6"
      style={{
        backgroundImage: `linear-gradient(rgba(34, 8, 55, 0.5), rgba(34, 8, 55, 0.65)), url(${homeBackground})`,
      }}
    >
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-8 text-center">
        <h1 className="text-4xl font-bold text-white drop-shadow-lg">
          Home Page Navigation
        </h1>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="rounded-lg bg-white/90 px-6 py-3 text-lg font-semibold text-[#65347d] shadow-lg backdrop-blur transition duration-200 hover:scale-110 hover:bg-white"
          >
            Contact
          </Link>
          <Link
            href="/content"
            className="rounded-lg bg-white/90 px-6 py-3 text-lg font-semibold text-[#65347d] shadow-lg backdrop-blur transition duration-200 hover:scale-110 hover:bg-white"
          >
            Content
          </Link>
          <Link
            href="/data"
            className="rounded-lg bg-white/90 px-6 py-3 text-lg font-semibold text-[#65347d] shadow-lg backdrop-blur transition duration-200 hover:scale-110 hover:bg-white"
          >
            Data
          </Link>
          <Link
            href="/about"
            className="rounded-lg bg-white/90 px-6 py-3 text-lg font-semibold text-[#65347d] shadow-lg backdrop-blur transition duration-200 hover:scale-110 hover:bg-white"
              >
            About
          </Link>
        </div>
      </div>
    </div>
  );
}
