import { cn } from "@/lib/utils";
import { Category } from "@prisma/client";
import { ChevronDown, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

export default function CategoriesMenu({
  categories,
  open,
  setOpen,
}: {
  categories: Category[];
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const [dropdownVisible, setDropdownVisible] = useState<boolean>(false);

  // Synchronise dropdownVisible avec open (avec le délai pour l'ouverture)
  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | null = null;

    if (open) {
      // quand on ouvre, attendre le délai puis afficher le dropdown
      t = setTimeout(() => setDropdownVisible(true), 100);
    } else {
      // quand on ferme, masquer immédiatement (ou tu peux ajouter délai si tu veux)
      setDropdownVisible(false);
    }

    return () => {
      if (t) clearTimeout(t);
    };
  }, [open]);

  // bascule l'état (click) — utilisé pour mobile / clic
  const handleToggle = () => {
    setOpen((prev) => !prev);
  };

  // handlers hover (desktop) — ouvre/ferme via setOpen
  const handleMouseEnter = () => setOpen(true);
  const handleMouseLeave = () => setOpen(false);

  return (
    <div
      className="relative w-10 h-10 xl:w-[256px] z-50"
      // si tu veux hover pour desktop, utiliser les handlers sur le conteneur pour envelopper trigger+dropdown
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Trigger and Dropdown Container */}
      <div className="relative">
        {/* Trigger */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleToggle} // click pour mobile
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleToggle();
            }
          }}
          className={cn(
            "w-12 xl:w-[256px] h-12 rounded-full -translate-y-1 xl:translate-y-0 xl:h-11 bg-gradient-to-r from-gray-800 to-black text-white text-[20px] relative flex items-center cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] shadow-lg hover:shadow-xl hover:from-gray-700 hover:to-gray-900",
            {
              "w-[256px] bg-gradient-to-r from-gray-900 to-black text-white text-base rounded-t-[20px] rounded-b-none scale-100 shadow-xl":
                open,
              "scale-75": !open,
            }
          )}
        >
          {/* Menu Icon with transition to move right when open */}
          <Menu
            className={cn("absolute top-1/2 -translate-y-1/2 xl:ml-1", {
              "left-5": open,
              "left-3": !open,
            })}
          />

          <span
            className={cn("hidden xl:inline-flex xl:ml-11", {
              "inline-flex !ml-14": open,
            })}
          >
            All Categories
          </span>

          <ChevronDown
            className={cn("hidden xl:inline-flex scale-75 absolute right-3", {
              "inline-flex": open,
            })}
          />
        </div>

        {/* Dropdown */}
        <ul
          className={cn(
            "absolute top-10 left-0 w-[256px] bg-[#f5f5f5] shadow-lg transition-all duration-200 ease-in-out scrollbar overflow-y-auto z-40",
            {
              "max-h-[523px] opacity-100 pointer-events-auto": dropdownVisible,
              "max-h-0 opacity-0 pointer-events-none": !dropdownVisible,
            }
          )}
        >
          {categories.map((category) => (
            <li key={category.id} className="m-0 p-0">
              <Link
                href={`/browse?category=${category.url}`}
                className="text-[#222] block"
              >
                <div className="relative flex items-center m-0 p-3 pl-6 hover:bg-white">
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={18}
                    height={18}
                    className="w-[18px] h-[18px] object-cover"
                  />
                  <span className="text-sm font-normal ml-2 overflow-hidden line-clamp-2 break-words text-main-primary">
                    {category.name}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
