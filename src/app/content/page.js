import Link from "next/link";

export default function Content() {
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
        <div className="flex flex-wrap items-center justify-center gap-10 px-6 py-12 pt-20 rounded-lg">
        <div className="bg-[#65347d] w-80 h-80 rounded-lg p-4 text-white shadow-md flex flex-col justify-center">
          <h2 className="text-3xl font-semibold mb-1">What we teach</h2>
          <p className="text-xl leading-tight">Programming (JavaScript, Python), modern web development, Git, and deployment — taught through hands-on projects.</p>
        </div>

        <div className="bg-[#65347d] w-80 h-80 rounded-lg p-4 text-white shadow-md flex flex-col justify-center">
          <h2 className="text-3xl font-semibold mb-1">What we aim for</h2>
          <p className="text-xl leading-tight">Prepare students to be job-ready with strong problem-solving skills and real portfolio work.</p>
        </div>

        <div className="bg-[#65347d] w-80 h-80 rounded-lg p-4 text-white shadow-md flex flex-col justify-center">
          <h2 className="text-3xl font-semibold mb-1">About our teachers</h2>
          <p className="text-xl leading-tight">Industry-experienced instructors offering mentorship, code reviews, and practical guidance.</p>
        </div>

        <div className="bg-[#65347d] w-80 h-80 rounded-lg p-4 text-white shadow-md flex flex-col justify-center">
          <h2 className="text-3xl font-semibold mb-1">Our achievements</h2>
          <p className="text-xl leading-tight">Graduates secure internships and roles; many projects showcase practical impact.</p>
        </div>
        </div>
        </main>
  );
}
