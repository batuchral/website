import Link from "next/link";

export default function Contact() {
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

      <div className="flex justify-center items-center min-h-[calc(100vh-5rem)] px-10">
        <div className="bg-white rounded-lg shadow-lg p-12 max-w-3xl w-full">

          <h2 className="text-3xl font-bold text-[#65347d] mb-8 text-center">
            Contact Us
          </h2>

          <div className="space-y-5 text-lg text-gray-700">

            <p>
               :Nest Education IT School
            </p>

            <p>
               :Valid Since 1999
            </p>

            <p>
                :Asisstant number: 99612388
            </p>

            <p>
                :Marketing Manager number: 88321699
            </p>

            <p>
               :Yopon ilchengiin ard/Han mongol surguuliin hajuud
            </p>

          </div>
        </div>
      </div>
    </main>
  );
}
