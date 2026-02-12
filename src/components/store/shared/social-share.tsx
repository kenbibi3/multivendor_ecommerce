"use client";
import { FC } from "react";
import {
  FacebookShareButton,
  FacebookIcon,
  TwitterShareButton,
  TwitterIcon,
  WhatsappShareButton,
  WhatsappIcon,
  PinterestShareButton,
  PinterestIcon,
} from "next-share";
import { cn } from "@/lib/utils";

interface Props {
  url: string;
  quote: string;
  isCol?: boolean;
}

const iconWrapper =
  `
  group
  transition-transform duration-200 ease-out
  hover:scale-110
  active:scale-95
  cursor-pointer
  `;

const SocialShare: FC<Props> = ({ url, quote, isCol }) => {
  return (
    <div
      className={cn("flex flex-wrap justify-center gap-2", {
        "flex-col": isCol,
      })}
    >
      <div className={iconWrapper}>
        <FacebookShareButton url={url} quote={quote} hashtag="#GoShop">
          <FacebookIcon size={32} round />
        </FacebookShareButton>
      </div>

      <div className={iconWrapper}>
        <TwitterShareButton url={url} title={quote}>
          <TwitterIcon size={32} round />
        </TwitterShareButton>
      </div>

      <div className={iconWrapper}>
        <WhatsappShareButton url={url} title={quote} separator=":: ">
          <WhatsappIcon size={32} round />
        </WhatsappShareButton>
      </div>

      <div className={iconWrapper}>
        <PinterestShareButton url={url} media={quote}>
          <PinterestIcon size={32} round />
        </PinterestShareButton>
      </div>
    </div>
  );
};

export default SocialShare;
