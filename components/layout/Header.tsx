"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const navigation = [
  { label: "صفحه اصلی", icon: "/header/home.svg" },
  { label: "خدمات گردشگری", icon: "/header/travel.svg" },
  { label: "درباره ما", icon: "/header/about.svg" },
  { label: "تماس با ما", icon: "/header/contact.svg" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(navigation[0].label);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="bg-white text-[#282828] md:shadow-[0_1px_4px_#00000029]">
      <div className="flex h-[65px] items-center justify-between px-[31px] md:hidden">
        <button type="button" aria-label={menuOpen ? "بستن منو" : "باز کردن منو"} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((open) => !open)} className="flex items-center justify-center">
          <Image src="/header/menu.svg" alt="" width={23} height={19} />
        </button>
        <button type="button" aria-label="ورود یا ثبت نام" className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#28a745]">
          <Image src="/header/login.svg" alt="" width={24} height={24} />
        </button>
      </div>
      <div className="mx-auto hidden h-[74px] max-w-[1188px] items-center justify-between px-4 md:flex xl:px-0">
        <div className="flex items-center gap-[84px]">
          <div className="relative h-[44px] w-[146px] overflow-hidden">
            <Image
              src="/header/logo.png"
              alt="تورینو"
              width={203}
              height={200}
              className="absolute top-[-172.73%] left-[-15.32%] h-[454.55%] w-[139.28%] max-w-none"
            />
          </div>
          <nav
            aria-label="منوی اصلی"
            className="hidden items-center gap-8 md:flex"
          >
            {navigation.map((item) => (
              <button
                type="button"
                key={item.label}
                onClick={() => setActiveItem(item.label)}
                aria-pressed={activeItem === item.label}
                className={`cursor-pointer whitespace-nowrap text-base transition-colors hover:text-[#28a745] ${activeItem === item.label ? "text-[#28a745]" : "text-[#282828]"}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <button
          type="button"
          className="flex items-center justify-center gap-1 rounded-lg border-2 border-[#28a745] px-2 py-2 text-lg text-[#28a745]"
        >
          <Image src="/header/profile.svg" alt="" width={24} height={24} />
          <span className="text-sm">ورود | ثبت نام</span>
        </button>
      </div>
      <button type="button" aria-label="بستن منو" tabIndex={menuOpen ? 0 : -1} aria-hidden={!menuOpen} onClick={() => setMenuOpen(false)} className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 motion-reduce:transition-none md:hidden ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <nav id="mobile-menu" aria-label="منوی موبایل" inert={!menuOpen} className={`fixed inset-y-0 right-0 z-50 w-[209px] rounded-l-xl bg-white px-3 py-8 transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
        <ul className="flex flex-col items-start gap-[22px]">
          {navigation.map((item) => (
            <li key={item.label}>
              <button type="button" onClick={() => setActiveItem(item.label)} aria-pressed={activeItem === item.label} className={`flex cursor-pointer items-center gap-2 text-base transition-colors hover:text-[#28a745] ${activeItem === item.label ? "text-[#28a745]" : "text-[#282828]"}`}>
              <span aria-hidden="true" className="h-4 w-4 shrink-0 bg-current" style={{ mask: `url(${item.icon}) center / contain no-repeat`, WebkitMask: `url(${item.icon}) center / contain no-repeat` }} />
              <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
