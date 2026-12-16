import clsx from "clsx";
import Image from "next/image";
import WhyTorinoCarousel from "./WhyTorinoCarousel";

export default function WhyTorinoSection() {
  return (
    <section
      className={clsx(
        "mx-auto w-full max-w-295.5 bg-white px-5 py-8 text-[#282828]",
        "md:px-6 md:py-22.75",
      )}
    >
      <div
        className={clsx(
          "flex flex-col gap-5",
          "md:flex-row md:justify-between md:gap-12",
        )}
      >
        <div className="md:max-w-129.25">
          <h2
            className={clsx(
              "flex items-center gap-2 text-2xl leading-none font-extrabold",
              "md:gap-4 md:text-[40px]",
            )}
          >
            <span
              className={clsx(
                "grid h-9.5 w-8.5 shrink-0 place-items-center",
                "md:h-17 md:w-14.75",
              )}
            >
              <Image
                src="/why-torino/icons/question.svg"
                alt=""
                width={59}
                height={68}
                className="col-start-1 row-start-1 h-full w-full"
              />
              <span
                className={clsx(
                  "col-start-1 row-start-1 text-2xl font-black text-white",
                  "md:text-[38px]",
                )}
              >
                ؟
              </span>
            </span>
            <span>
              چرا <span className="text-[#28a745]">تورینو</span> ؟
            </span>
          </h2>
          <div className={clsx("hidden", "md:block")}>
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
        <WhyTorinoCarousel />
      </div>
    </section>
  );
}
