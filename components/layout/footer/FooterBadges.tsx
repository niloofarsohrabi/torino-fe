import clsx from "clsx";
import Image from "next/image";
import { badges } from "./footer-data";

const FooterBadges = () => {
  return (
    <div
      className={clsx(
        "col-span-2 mt-10 flex min-h-25 flex-col items-end",
        "md:col-span-1 md:mt-0 md:min-h-54.5",
      )}
    >
      <div
        className={clsx(
          "flex w-full items-start justify-between",
          "md:flex-col md:items-end",
        )}
      >
        <div
          className={clsx(
            "flex w-36.25 flex-wrap justify-center gap-x-3 gap-y-2",
            "md:order-2 md:mt-8 md:w-auto md:flex-nowrap md:gap-8",
          )}
          dir="ltr"
        >
          {badges.map((badge) => (
            <Image
              key={badge.file}
              src={`/footer/badges/${badge.file}`}
              alt={badge.alt}
              width={78}
              height={74}
              className={clsx(
                "h-[38px] w-[35px] object-contain",
                "md:h-[74px] md:w-[68px]",
              )}
            />
          ))}
        </div>
        <div className="flex flex-col items-end">
          <div
            className={clsx(
              "flex h-[30px] w-[100px] items-center justify-center overflow-hidden",
              "md:h-[44px] md:w-[146px]",
            )}
          >
            <Image
              src="/brand/logo.png"
              alt="تورینو"
              width={203}
              height={200}
              className={clsx(
                "h-[136px] w-[139px] max-w-none shrink-0 translate-x-[3%] translate-y-[1%]",
                "md:h-[200px] md:w-[203.35px]",
              )}
            />
          </div>
          <p className={clsx("mt-4 text-sm text-black", "md:text-[15px]")}>
            تلفن پشتیبانی: <span dir="ltr">021-8574</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FooterBadges;
