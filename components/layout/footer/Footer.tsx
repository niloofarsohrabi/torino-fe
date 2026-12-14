import FooterColumns from "./FooterColumns";
import FooterBadges from "./FooterBadges";

export default function Footer() {
  return (
    <footer className="bg-white text-[#282828] lg:border-t lg:border-[#00000033]">
      <div className="mx-auto grid max-w-[1188px] grid-cols-2 gap-x-8 px-[31px] pt-6 md:grid-cols-[205px_205px_1fr] md:px-0 md:pt-5">
        <FooterColumns />
        <FooterBadges />
      </div>
      <div className="mx-[31px] border-t border-[#00000033] py-2 text-center text-xs text-black md:mx-0 md:py-3 md:text-[15px]">
        کلیه حقوق این وب سایت متعلق به تورینو میباشد.
      </div>
    </footer>
  );
}
