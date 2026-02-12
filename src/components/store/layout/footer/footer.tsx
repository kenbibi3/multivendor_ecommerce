import { getSubcategories } from "@/queries/subCategory";
import Contact from "./contact";
import Links from "./links";
import Newsletter from "./newsletter";

export default async function Footer() {
  const subs = await getSubcategories(7, true);
  return (
    <div className="w-full bg-gradient-to-r from-fuchsia-500 to-purple-600 grid text-white">
      <Newsletter />
      <div className="max-w-[1430px] mx-auto">
        <div className="p-5">
          <div className="grid md:grid-cols-2 md:gap-x-5">
            <Contact />
            <Links subs={subs} />
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-r from-fuchsia-500 to-purple-800 grid px-2 text-white">
        <div className="max-w-[1430px] mx-auto flex items-center h-7">
          <span className="text-sm">
            <b>© OxeMall</b> - All Rights Reserved
          </span>
        </div>
      </div>
    </div>
  );
}
