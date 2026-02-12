"use client";
import { SearchResult } from "@/lib/types";
import { Search as SearchIcon } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, useState } from "react";
import SearchSuggestions from "./suggestions";
export default function Search() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const params = new URLSearchParams(searchParams);
  const { push, replace } = useRouter();

  const search_query_url = params.get("search");

  const [searchQuery, setSearchQuery] = useState<string>(
    search_query_url || ""
  );
  const [suggestions, setSuggestions] = useState<SearchResult[]>([]);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (pathname !== "/browse") {
      // We are not in browse page
      push(`/browse?search=${searchQuery}`);
    } else {
      // We are in browse page
      if (!searchQuery) {
        params.delete("search");
      } else {
        params.set("search", searchQuery);
      }
      replace(`${pathname}?${params.toString()}`);
    }
  };

  const handleInputChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (pathname === "/browse") return;

    if (value.length >= 2) {
      try {
        const res = await fetch(`/api/search-products?search=${value}`);
        const data = await res.json();
        setSuggestions(data);
      } catch (error) {
        console.error("Error fetching autocomplete suggestions:", error);
      }
    } else {
      setSuggestions([]);
    }
  };

  return (
    <div className="relative lg:w-full flex-1">
      <form
        onSubmit={handleSubmit}
        className="h-10 rounded-3xl bg-white relative border-none flex"
      >
        <input
          type="text"
          placeholder="Search..."
          className="bg-white text-black flex-1 border-none pl-2.5 m-2.5 outline-none"
          value={searchQuery}
          onChange={handleInputChange}
        />
        {suggestions.length > 0 && (
          <SearchSuggestions suggestions={suggestions} query={searchQuery} />
        )}
        <button
  type="submit"
  className="
    group
    relative overflow-hidden
    border border-fuchsia-500/40
    rounded-[20px]
    w-[56px] h-8
    mt-1 mr-1 ml-0

    bg-gradient-to-r from-fuchsia-500 to-purple-600
    grid place-items-center
    cursor-pointer

    transition-all duration-300 ease-out
    hover:scale-[1.05]
    active:scale-[0.95]
  "
>
  {/* Icône toujours au-dessus */}
  <SearchIcon className="relative z-10 text-white w-4 h-4" />

  {/* Overlay hover (inversion gradient) */}
  <span
    className="
      pointer-events-none
      absolute inset-0
      bg-gradient-to-r from-purple-600 to-fuchsia-500
      opacity-0
      transition-opacity duration-300
      group-hover:opacity-100
      z-0
    "
  />
</button>

      </form>
    </div>
  );
}