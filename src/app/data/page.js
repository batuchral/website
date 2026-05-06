"use client";

import Link from "next/link";
import { useState } from "react";
import DataJson from "../../utils/data.json";

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-purple-100 py-2 last:border-b-0">
      <span className="text-sm font-semibold text-[#65347d]">{label}</span>
      <span className="text-right text-sm text-slate-700">{value}</span>
    </div>
  );
}

function getCarItems(items) {
  if (!items) {
    return [];
  }

  return Array.isArray(items) ? items : [items];
}

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = DataJson.filter((item) => {
    const searchValue = searchTerm.toLowerCase().trim();
    const fullName = `${item.first_name} ${item.last_name}`.toLowerCase();

    return (
      fullName.includes(searchValue) ||
      item.first_name.toLowerCase().includes(searchValue) ||
      item.last_name.toLowerCase().includes(searchValue) ||
      item.email.toLowerCase().includes(searchValue)
    );
  });

  return (
    <main className="min-h-screen bg-[#e3e3e3]">
      <header className="bg-[#65347d]">
        <div className="mx-auto flex min-h-20 max-w-7xl flex-wrap items-center gap-6 px-6 py-3">
          <Link href="/" aria-label="Go to home page">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaYQe7sk8paP8GwcE7D6iEMSmj82HEVN8lZg&s"
              alt="Nest Education Logo"
              className="h-14 w-14 rounded-full"
            />
          </Link>

          <h1 className="text-2xl font-bold text-white">
            Nest Education IT School
          </h1>

          <nav className="ml-auto flex flex-wrap items-center gap-5 text-base font-semibold text-white">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <Link href="/about" className="hover:underline">
              About
            </Link>
            <Link href="/contact" className="hover:underline">
              Contact
            </Link>
            <Link href="/content" className="hover:underline">
              Lessons
            </Link>
            <Link href="/data" className="underline">
              Data
            </Link>
          </nav>
        </div>
      </header>

      <section className="px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 rounded-lg bg-white p-8 text-center shadow-lg">
            <h2 className="text-4xl font-bold text-[#65347d]">
              Data Directory
            </h2>
            <p className="mt-3 text-base text-gray-700">
              Search people by name or email and browse their car brands.
            </p>

            <div className="mx-auto mt-6 max-w-xl">
              <input
                type="text"
                placeholder="Search by name or gmail"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="w-full rounded-lg border-2 border-purple-200 bg-[#f7f1fa] px-5 py-3 text-black shadow-sm outline-none transition duration-200 focus:border-[#65347d] focus:bg-white focus:shadow-md"
              />
            </div>

            <p className="mt-4 text-sm font-medium text-[#65347d]">
              {filteredData.length} result
              {filteredData.length !== 1 ? "s" : ""} found
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredData.map((item) => (
              <div
                key={item.id}
                className="rounded-lg bg-white p-5 text-black shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={item.image}
                  alt={`${item.first_name} ${item.last_name}`}
                  className="mb-5 h-40 w-full rounded-lg border-4 border-purple-100 object-cover shadow-md"
                />

                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#65347d]">
                      {item.first_name} {item.last_name}
                    </h3>
                    <p className="text-sm text-gray-500">{item.email}</p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold text-white ${
                      item.type === "student"
                        ? "bg-blue-500"
                        : "bg-rose-500"
                    }`}
                  >
                    {item.type}
                  </span>
                </div>

                <div className="space-y-1">
                  <DetailRow label="Age" value={item.age} />
                  <DetailRow label="Country" value={item.country} />
                  <DetailRow label="Points" value={item.point} />
                  <DetailRow label="Created" value={item.created_at} />
                </div>

                {getCarItems(item.items).length > 0 && (
                  <div className="mt-5">
                    <p className="mb-3 text-xs font-bold uppercase text-[#65347d]">
                      Car Brands
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      {getCarItems(item.items).map((subItem, index) => (
                        <div
                          key={`${item.id}-${subItem.name}-${index}`}
                          className="overflow-hidden rounded-lg border border-purple-100 bg-[#f7f1fa] shadow-sm"
                        >
                          <img
                            src={subItem.image || item.image}
                            alt={subItem.name}
                            className="h-20 w-full object-cover"
                          />

                          <p className="px-3 py-2 text-center text-sm font-bold text-[#65347d]">
                            {subItem.name}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredData.length === 0 && (
            <div className="mt-10 rounded-lg bg-white p-8 text-center shadow-md">
              <p className="text-lg font-semibold text-[#65347d]">
                No matching person found.
              </p>
              <p className="mt-2 text-sm text-gray-700">
                Try searching with a first name, last name, or email.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
