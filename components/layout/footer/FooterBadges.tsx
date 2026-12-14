import Image from "next/image";
import { badges } from "./footer-data";

const FooterBadges = () => {
  return (
    <div className="col-span-2 mt-10 flex min-h-[100px] flex-col items-end md:col-span-1 md:mt-0 md:min-h-[218px]">
      <div className="flex w-full items-start justify-between md:flex-col md:items-end">
        <div
          className="flex w-[145px] flex-wrap justify-center gap-x-3 gap-y-2 md:order-2 md:mt-8 md:w-auto md:flex-nowrap md:gap-8"
          dir="ltr"
        >
          {badges.map((badge) => (
            <Image
              key={badge.file}
              src={`/footer/badges/${badge.file}`}
              alt={badge.alt}
              width={78}
              height={74}
              className="h-[38px] w-[35px] object-contain md:h-[74px] md:w-[68px]"
            />
          ))}
        </div>
        <div className="flex flex-col items-end">
          <div className="flex h-[30px] w-[100px] items-center justify-center overflow-hidden md:h-[44px] md:w-[146px]">
            <Image
              src="/brand/logo.png"
              alt="تورینو"
              width={203}
              height={200}
              className="h-[136px] w-[139px] max-w-none shrink-0 translate-x-[3%] translate-y-[1%] md:h-[200px] md:w-[203.35px]"
            />
          </div>
          <p className="mt-4 text-sm text-black md:text-[15px]">
            تلفن پشتیبانی: <span dir="ltr">021-8574</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FooterBadges;
