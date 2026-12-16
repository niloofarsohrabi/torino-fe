"use client";

import clsx from "clsx";

import { useState } from "react";
import Image from "next/image";
import { images } from "./carousel-data";

export default function WhyTorinoCarousel() {
  const [current, setCurrent] = useState(0);

  return (
    <div
      dir="ltr"
      className={clsx("mx-auto w-full max-w-83.5", "md:mx-0 md:max-w-136.5")}
    >
      <div
        className={clsx(
          "grid aspect-334/284 w-full items-center",
          "md:aspect-546/479",
        )}
      >
        {images.map((image, imageIndex) => {
          const layer = (imageIndex - current + images.length) % images.length;
          return (
            <div
              key={image.src}
              style={{ zIndex: images.length - layer }}
              className={clsx(
                "col-start-1 row-start-1 overflow-hidden rounded-[35px] transition-[margin,width,height] duration-500 ease-in-out motion-reduce:transition-none",
                images[layer].position,
              )}
            >
              <Image
                src={image.src}
                alt={layer === 0 ? image.alt : ""}
                width={389}
                height={479}
                unoptimized
                className="h-full w-full object-cover"
              />
            </div>
          );
        })}
      </div>
      <div
        className={clsx(
          "mt-10 flex items-center justify-center gap-6 text-xl",
          "md:mt-10 md:gap-10 md:text-xl",
        )}
      >
        <button
          type="button"
          aria-label="تصویر قبلی"
          disabled={current === 0}
          onClick={() => setCurrent((value) => value - 1)}
          className="disabled:opacity-50 cursor-pointer"
        >
          <Image
            src="/why-torino/icons/left.svg"
            alt=""
            width={36}
            height={36}
            className={clsx("h-6 w-6", "md:h-9 md:w-9")}
          />
        </button>
        <span aria-live="polite">
          {(current + 1).toLocaleString("fa-IR")} /{" "}
          <span className="text-[#282828b3]">
            {images.length.toLocaleString("fa-IR")}
          </span>
        </span>
        <button
          type="button"
          aria-label="تصویر بعدی"
          disabled={current === images.length - 1}
          onClick={() => setCurrent((value) => value + 1)}
          className="disabled:opacity-50 cursor-pointer"
        >
          <Image
            src="/why-torino/icons/right.svg"
            alt=""
            width={36}
            height={36}
            className={clsx("h-6 w-6", "md:h-9 md:w-9")}
          />
        </button>
      </div>
    </div>
  );
}
