import Link from "next/link";

export default function Home() {
  return (
    <main className="w-screen min-h-screen bg-[#e3e3e3]">
      <header className="bg-[#65347d] h-20">
        <div className="flex items-center h-full px-6 gap-6">
          <Link href="/" aria-label="Go to home page">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaYQe7sk8paP8GwcE7D6iEMSmj82HEVN8lZg&s"
              alt="Nest Education Logo"
              className="h-14 w-14 rounded-full"
            />
          </Link>

          <h1 className="font-bold text-2xl text-white">
            Nest Education IT School
          </h1>

          <div className="ml-auto flex items-center gap-8 text-white text-lg font-semibold">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <h1 className="hover:underline">About</h1>
            <h1 className="hover:underline">Location</h1>
            <h1 className="hover:underline">Contact</h1>
            <h1 className="hover:underline">Lessons</h1>
            <h1 className="underline">Sign up</h1>
            <h1 className="underline">Login</h1>
          </div>
        </div>
      </header>

      <section className="flex justify-center items-center min-h-[calc(100vh-5rem)] px-10">
        <div className="grid grid-cols-2 gap-12 max-w-6xl w-full items-center">

          <div className="bg-[#65347d] rounded-lg p-10">
            <p className="text-xl font-semibold text-white/90 leading-relaxed">
              Nest Education IT School is dedicated to academic excellence and
              character development, providing a supportive environment where
              students are inspired to grow, think critically, and achieve their
              full potential. Through strong values and quality education, we
              prepare learners for success in a rapidly changing world.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
              alt="amjilt 1"
              className="rounded-lg shadow-md object-cover h-56 w-full"
            />

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="amjilt 2 ksh"
              className="rounded-lg shadow-md object-cover h-56 w-full"
            />
          </div>

        </div>
      </section>
    </main>
  );
}
