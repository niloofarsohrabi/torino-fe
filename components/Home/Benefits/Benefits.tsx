import clsx from "clsx";
import Image from "next/image";
import { benefits } from "./benefits-data";

export default function Benefits() {
  return (
    <section
      aria-label="مزایای تورینو"
      className={clsx(
        "mx-auto max-w-297 px-7.75 text-[#282828]",
        "md:px-0",
        "space-y-10 py-10",
        "md:hidden",
        "lg:flex lg:justify-between lg:space-y-0 lg:pb-6.25 lg:pt-5.5",
      )}
    >
      {benefits.map((benefit) => (
        <div
          key={benefit.title}
          className={clsx("flex", "lg:min-h-28.5 lg:items-start")}
        >
          <div
            className={clsx("flex ml-2", "lg:h-28.5 lg:w-31.5 lg:shrink-0")}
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
            <h2
              className={clsx(
                "text-sm font-medium",
                "lg:whitespace-nowrap lg:text-[26px]",
              )}
            >
              {benefit.title}
            </h2>
            <p
              className={clsx(
                "mt-1 text-xs font-light lg:text-base",
                benefit.desktopDescription,
              )}
            >
              {benefit.description}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
