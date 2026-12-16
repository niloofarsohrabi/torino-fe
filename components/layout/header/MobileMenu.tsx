import clsx from "clsx";
import { navigation } from "./navigation";

type MobileMenuProps = {
  open: boolean;
  activeItem: string;
  onClose: () => void;
  onSelect: (label: string) => void;
};

export default function MobileMenu({
  open,
  activeItem,
  onClose,
  onSelect,
}: MobileMenuProps) {
  return (
    <>
      <button
        type="button"
        aria-label="بستن منو"
        tabIndex={open ? 0 : -1}
        aria-hidden={!open}
        onClick={onClose}
        className={clsx(
          "fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 motion-reduce:transition-none md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <nav
        id="mobile-menu"
        aria-label="منوی موبایل"
        inert={!open}
        className={clsx(
          "fixed inset-y-0 right-0 z-50 w-52.25 rounded-l-xl bg-white px-3 py-8 transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <ul className="flex flex-col items-start gap-5.5">
          {navigation.map((item) => (
            <li key={item.label}>
              <button
                type="button"
                onClick={() => onSelect(item.label)}
                aria-pressed={activeItem === item.label}
                className={clsx(
                  "flex cursor-pointer items-center gap-2 text-base transition-colors hover:text-[#28a745]",
                  activeItem === item.label
                    ? "text-[#28a745]"
                    : "text-[#282828]",
                )}
              >
                <span
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 bg-current"
                  style={{
                    mask: `url(${item.icon}) center / contain no-repeat`,
                    WebkitMask: `url(${item.icon}) center / contain no-repeat`,
                  }}
                />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
