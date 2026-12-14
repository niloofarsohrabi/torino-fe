"use client";

import Image from "next/image";
import { useState } from "react";

const images = [
  "/why-torino/scenes/scene-1.webp",
  "/why-torino/scenes/scene-2.png",
  "/why-torino/scenes/scene-3.webp",
  "/why-torino/scenes/scene-4.webp",
];

export default function WhyTorinoSection() {
  const [current, setCurrent] = useState(0);

  return (
    <section
      dir="rtl"
      className="mx-auto w-full max-w-[1182px] bg-white px-5 py-8 text-[#282828] md:px-6 md:py-[91px]"
    >
      <div className="flex flex-col gap-5 md:flex-row md:justify-between md:gap-12">
        <div className="md:max-w-[517px]">
          <h2 className="flex items-center gap-2 text-2xl leading-none font-extrabold md:gap-4 md:text-[40px]">
            <span className="relative flex h-[38px] w-[34px] shrink-0 items-center justify-center md:h-[68px] md:w-[59px]">
              <Image
                src="/why-torino/icons/question.svg"
                alt=""
                fill
                className="object-fill"
              />
              <span className="relative text-2xl font-black text-white md:text-[38px]">
                ؟
              </span>
            </span>
            <span>
              چرا <span className="text-[#28a745]">تورینو</span> ؟
            </span>
          </h2>
          <div className="hidden md:block">
            <h3 className="mt-8 text-2xl font-medium">
              تور طبیعت گردی و تاریخی
            </h3>
            <p className="mt-4 text-justify text-xl leading-[2.2]">
              اگر دوست داشته باشید که یک جاذبه طبیعی را از نزدیک ببینید و در دل
              طبیعت چادر بزنید یا در یک اقامتگاه بوم گردی اتاق بگیرید، باید
              تورهای طبیعت‌گردی را خریداری کنید. اما اگر بخواهید از جاذبه‌های
              گردشگری و آثار تاریخی یک مقصد خاص بازدید کنید، می‌توانید تورهای
              فرهنگی و تاریخی را خریداری کنید.
            </p>
          </div>
        </div>

        <div
          className="mx-auto w-full max-w-[334px] md:mx-0 md:max-w-[546px]"
          dir="ltr"
        >
          <div className="relative aspect-[334/284] w-full md:aspect-[546/479]">
            {[3, 2, 1, 0].map((layer) => {
              const imageIndex = (current + layer) % images.length;
              const positions = [
                "left-[23.65%] top-0 h-full w-[76.35%] md:left-[28.75%] md:w-[71.25%]",
                "left-[14.07%] top-[6.7%] h-[87%] w-[75.75%] md:left-[19.96%] md:w-[70.7%]",
                "left-[6.29%] top-[15.1%] h-[69.7%] w-[50.3%] md:left-[12.64%] md:w-[46.9%]",
                "left-0 top-[21.5%] h-[57%] w-[42.5%] md:left-[6.78%] md:w-[39.56%]",
              ];
              return (
                <div
                  key={layer}
                  className={`absolute overflow-hidden rounded-[35px] ${positions[layer]}`}
                >
                  <Image
                    src={images[imageIndex]}
                    alt={layer === 0 ? `تصویر گردشگری ${current + 1}` : ""}
                    fill
                    sizes="(min-width: 768px) 389px, 255px"
                    className="object-cover"
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-5 flex items-center justify-center gap-6 text-xl md:mt-6 md:gap-10 md:text-2xl">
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
                className="h-6 w-6 md:h-9 md:w-9"
              />
            </button>
            <span aria-live="polite">
              {current + 1} /{" "}
              <span className="text-[#282828b3]">{images.length}</span>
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
                className="h-6 w-6 md:h-9 md:w-9"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
