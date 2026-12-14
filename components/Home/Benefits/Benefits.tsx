import Image from "next/image";
import { benefits } from "./benefits-data";

export default function Benefits() {
  return (
    <section
      aria-label="مزایای تورینو"
      className="mx-auto max-w-[1188px] px-[31px] text-[#282828] md:px-0 space-y-10 py-10 md:hidden lg:flex lg:justify-between lg:space-y-0 lg:pb-[25px] lg:pt-[22px]"
    >
      {benefits.map((benefit) => (
        <div
          key={benefit.title}
          className="flex lg:min-h-[114px] lg:items-start"
        >
          <div
            className="flex ml-[8px] lg:h-[114px] lg:w-[126px] lg:shrink-0"
            aria-hidden="true"
          >
            <Image
              src={benefit.src}
              alt=""
              width={benefit.imageWidth}
              height={benefit.imageHeight}
              className={benefit.imageSize}
            />
          </div>
          <div className="lg:pt-1">
            <h2 className="text-sm font-medium lg:whitespace-nowrap lg:text-[26px]">
              {benefit.title}
            </h2>
            <p
              className={`mt-1 text-xs font-light lg:text-base ${benefit.desktopDescription}`}
            >
              {benefit.description}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
