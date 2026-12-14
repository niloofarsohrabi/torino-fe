import Image from "next/image";
import { benefits } from "./footer-data";

export default function FooterBenefits() {
  return (
    <section
      aria-label="مزایای تورینو"
      className="space-y-10 border-y border-[#00000033] py-10 md:hidden lg:flex lg:justify-between lg:space-y-0 lg:border-0 lg:pb-[25px] lg:pt-[22px]"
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
