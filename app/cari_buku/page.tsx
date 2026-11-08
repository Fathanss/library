"use client";

import { useState, useEffect, FormEvent } from "react";

export default function DashboardPage() {
  const [books, setBooks] = useState<any[]>([]);
  const [search, setSearch] = useState<string>("");  

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const params = new URLSearchParams({ search });
      const response = await fetch(`/api/cari_buku?${params.toString()}`);
      const data = await response.json();
      setBooks(Array.isArray(data) ? data : data.data ?? []);
    } catch (error) {
      console.error("Error fetching books:", error);
      setBooks([]);
    }
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
          LipFlow
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Search Books
        </h1>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-800">Find a book</h2>
          </div>

          <form className="flex flex-col gap-4 sm:flex-row" onSubmit={handleSearch}>
            <label htmlFor="book-search" className="sr-only">
              Book title or author
            </label>
            <div className="relative flex-1">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
              >
                <circle
                  cx="10.8"
                  cy="10.8"
                  r="6.8"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="m16 16 4 4"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="1.8"
                />
              </svg>
              <input
                id="book-search"
                type="text"
                placeholder="Enter book title or author"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-800 transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
          </form>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
          <div className="border-b border-slate-100 pb-5">
            <h2 className="text-lg font-semibold text-slate-800">Search results</h2>
            <p className="mt-1 text-sm text-slate-500">
              Books matching your search will appear here.
            </p>
          </div>

          {books.length > 0 ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {books.map((book) => (
                <article
                  key={book.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <h3 className="text-lg font-semibold text-slate-800">
                    {book.full_name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">Code: {book.code_book}</p>
                  <p className="mt-1 text-sm text-slate-600">Location: {book.location}</p>
                  <p className="mt-1 text-sm text-slate-600">Status: {book.status}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex min-h-52 flex-col items-center justify-center py-10 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 text-slate-400">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-7 w-7"
                >
                  <path
                    d="M6 4.75A2.75 2.75 0 0 1 8.75 2H20v16H8.75A2.75 2.75 0 0 0 6 20.75v-16Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M6 18a2 2 0 0 1 2-2h12M10 6h6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.6"
                  />
                </svg>
              </div>
              <p className="font-medium text-slate-700">No results found</p>
              <p className="mt-1 text-sm text-slate-500">
                Search for a book to see results here.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
