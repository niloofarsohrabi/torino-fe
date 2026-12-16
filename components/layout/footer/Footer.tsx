import clsx from "clsx";
import FooterColumns from "./FooterColumns";
import FooterBadges from "./FooterBadges";

export default function Footer() {
  return (
    <footer
      className={clsx(
        "bg-white text-[#282828]",
        "lg:border-t lg:border-[#00000033]",
      )}
    >
      <div
        className={clsx(
          "mx-auto grid max-w-297 grid-cols-2 gap-x-8 px-7.75 pt-6",
          "md:grid-cols-[205px_205px_1fr] md:px-0 md:pt-5",
        )}
      >
        <FooterColumns />
        <FooterBadges />
      </div>
      <div
        className={clsx(
          "mx-7.75 border-t border-[#00000033] py-2 text-center text-xs text-black",
          "md:mx-0 md:py-3 md:text-[15px]",
        )}
      >
        کلیه حقوق این وب سایت متعلق به تورینو میباشد.
      </div>
    </footer>
  );
}
