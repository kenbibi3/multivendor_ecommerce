"use client";

import { cn } from "@/lib/utils";
import { followStore } from "@/queries/user";
import { useUser } from "@clerk/nextjs";
import {
  Check,
  MessageSquareMore,
  Plus,
  BadgeCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FC, useState } from "react";
import toast from "react-hot-toast";

interface Props {
  store: {
    id: string;
    url: string;
    name: string;
    logo: string;
    followersCount: number;
    isUserFollowingStore: boolean;
    isVerified?: boolean;
  };
}

const StoreCard: FC<Props> = ({ store }) => {
  const {
    id,
    name,
    logo,
    url,
    followersCount,
    isUserFollowingStore,
    isVerified,
  } = store;

  const [following, setFollowing] = useState(isUserFollowingStore);
  const [count, setCount] = useState(followersCount);

  const user = useUser();
  const router = useRouter();

  const handleFollow = async () => {
    if (!user.isSignedIn) return router.push("/sign-in");

    try {
      const res = await followStore(id);
      setFollowing(res);
      setCount((prev) => (res ? prev + 1 : prev - 1));
    } catch {
      toast.error("Action impossible. Réessaie plus tard.");
    }
  };

  return (
    <section
      className="
        w-full
        rounded-xl
        border border-border
        bg-[#f5f5f5] via-white to-muted/40
        p-4
        transition-all
        hover:shadow-md
      "
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* LEFT */}
         <div className="flex items-center gap-3">
          <Link href={`/store/${url}`}>
            <div className="relative w-14 h-14 rounded-full overflow-hidden border">
              <Image
                src={logo}
                alt={name}
                fill
                className="object-cover"
              />
            </div>
          </Link>

          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <Link
                href={`/store/${url}`}
                className="text-base font-bold text-main-primary truncate hover:underline"
              >
                {name}
              </Link>

              {isVerified && (
                <BadgeCheck className="w-4 text-blue-600" />
              )}
            </div>

            <div className="flex gap-4 mt-3 text-sm">
          <div>
            ⭐ <strong>100%</strong> positive
          </div>
          <div>
            👥 <strong>{count}</strong> followers
          </div>
        </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex gap-2 flex-wrap">
          {/* FOLLOW */}
          <button
            onClick={handleFollow}
            className={cn(
              "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold border transition-all",
              following
                ? "bg-black text-white border-black"
                : "bg-white text-black border-border hover:bg-black hover:text-white"
            )}
          >
            {following ? <Check size={16} /> : <Plus size={16} />}
            {following ? "Following" : "Follow"}
          </button>

          {/* MESSAGE */}
          <button
            className="
              flex items-center gap-1
              rounded-full
              px-4 py-2
              text-sm font-semibold text-white
              bg-gradient-to-r from-fuchsia-500 to-purple-600
              transition-all
              hover:scale-[1.04]
              hover:shadow-[0_10px_30px_rgba(168,85,247,0.4)]
              active:scale-[0.96]
            "
          >
            <MessageSquareMore size={16} />
            Message
          </button>
        </div>
      </div>
    </section>
  );
};

export default StoreCard;
