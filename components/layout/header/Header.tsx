"use client";

import clsx from "clsx";

import Image from "next/image";
import { useEffect, useState } from "react";

import MobileMenu from "./MobileMenu";
import { navigation } from "./navigation";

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
    <header
      className={clsx(
        "bg-white text-[#282828]",
        "md:shadow-[0_1px_4px_#00000029]",
      )}
    >
      <div
        className={clsx(
          "flex h-16.25 items-center justify-between px-7.75",
          "md:hidden",
        )}
      >
        <button
          type="button"
          aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex items-center justify-center"
        >
          <Image src="/header/icons/menu.svg" alt="" width={23} height={19} />
        </button>
        <button
          type="button"
          aria-label="ورود یا ثبت نام"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#28a745]"
        >
          <Image src="/header/icons/login.svg" alt="" width={24} height={24} />
        </button>
      </div>
      <div
        className={clsx(
          "mx-auto hidden h-18.5 max-w-297 items-center justify-between px-4",
          "md:flex",
          "xl:px-0",
        )}
      >
        <div className="flex items-center gap-21">
          <div dir="ltr" className="flex h-11 w-36.5 overflow-hidden">
            <Image
              src="/brand/logo.png"
              alt="تورینو"
              width={203}
              height={200}
              className="-mt-19 ml-[-22.37px] h-50 w-[203.35px] max-w-none shrink-0"
            />
          </div>
          <nav
            aria-label="منوی اصلی"
            className={clsx("hidden items-center gap-8", "md:flex")}
          >
            {navigation.map((item) => (
              <button
                type="button"
                key={item.label}
                onClick={() => setActiveItem(item.label)}
                aria-pressed={activeItem === item.label}
                className={clsx(
                  "cursor-pointer whitespace-nowrap text-base transition-colors hover:text-[#28a745]",
                  activeItem === item.label
                    ? "text-[#28a745]"
                    : "text-[#282828]",
                )}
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
          <Image
            src="/header/icons/profile.svg"
            alt=""
            width={24}
            height={24}
          />
          <span className="text-sm">ورود | ثبت نام</span>
        </button>
      </div>
      <MobileMenu
        open={menuOpen}
        activeItem={activeItem}
        onClose={() => setMenuOpen(false)}
        onSelect={setActiveItem}
      />
    </header>
  );
}
