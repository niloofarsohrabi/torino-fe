import Image from "next/image";

const columns = [
  { title: "تورینو", items: ["درباره ما", "تماس با ما", "چرا تورینو", "بیمه مسافرتی"] },
  { title: "خدمات مشتریان", items: ["پشتیبانی آنلاین", "راهنمای خرید", "راهنمای استرداد", "پرسش و پاسخ"] },
];

const benefits = [
  { title: "بصرفه ترین قیمت", description: "بصرفه ترین و ارزان ترین قیمت تور را از ما بخواهید.", bold: "price-bold.svg", glass: "price-glass.svg" },
  { title: "پشتیبانی", description: "پشتیبانی و همراهی 24 ساعته در تمامی مراحل سفر شما.", bold: "support-bold.svg", glass: "support-glass.svg" },
  { title: "رضایت کاربران", description: "رضایت بیش از 10هزار کاربر از تور های ما.", bold: "heart-bold.svg", glass: "heart-glass.svg" },
];

const badges = [
  { file: "aira.webp", alt: "انجمن صنفی دفاتر خدمات مسافرت هوایی" },
  { file: "samandehi.webp", alt: "ساماندهی" },
  { file: "ecunion.png", alt: "اتحادیه کشوری کسب و کارهای مجازی" },
  { file: "passenger.svg", alt: "حقوق مسافر" },
  { file: "airline.svg", alt: "سازمان هواپیمایی کشوری" },
];

export default function Footer() {
  return (
    <footer dir="rtl" className="bg-white text-[#282828]">
      <div className="mx-auto max-w-[1188px] px-[31px] md:px-0">
        <section aria-label="مزایای تورینو" className="space-y-10 border-y border-[#00000033] py-10 md:hidden">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="relative min-h-16 pr-[88px]">
              <div className="absolute right-0 top-0 h-16 w-[72px]" aria-hidden="true">
                <Image src={`/footer/${benefit.bold}`} alt="" width={40} height={40} className="absolute bottom-1 right-5 h-10 w-10 object-contain" />
                <Image src={`/footer/${benefit.glass}`} alt="" width={58} height={58} className="absolute right-0 top-1 h-[58px] w-[58px] object-contain" />
              </div>
              <h2 className="text-sm font-medium">{benefit.title}</h2>
              <p className="mt-1 text-xs font-light">{benefit.description}</p>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-2 gap-x-8 pt-6 md:grid-cols-[205px_205px_1fr] md:border-t md:border-[#00000033] md:pt-5">
          {columns.map((column) => (
            <section key={column.title}>
              <h2 className="mb-5 text-[22px] font-semibold md:mb-6 md:text-2xl">{column.title}</h2>
              <ul className="space-y-2 text-base md:text-lg">
                {column.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}

          <div className="col-span-2 mt-10 flex min-h-[100px] flex-col items-end md:col-span-1 md:mt-0 md:min-h-[218px]">
            <div className="flex w-full items-start justify-between md:flex-col md:items-end">
              <div className="flex w-[145px] flex-wrap justify-center gap-x-3 gap-y-2 md:order-2 md:mt-8 md:w-auto md:flex-nowrap md:gap-8" dir="ltr">
                {badges.map((badge) => (
                  <Image key={badge.file} src={`/footer/${badge.file}`} alt={badge.alt} width={78} height={74} className="h-[38px] w-[35px] object-contain md:h-[74px] md:w-[68px]" />
                ))}
              </div>
              <div className="flex flex-col items-end">
            <div className="relative h-[30px] w-[100px] overflow-hidden md:h-[44px] md:w-[146px]">
              <Image src="/header/logo.png" alt="تورینو" width={203} height={200} className="absolute top-[-172.73%] left-[-15.32%] h-[454.55%] w-[139.28%] max-w-none" />
            </div>
            <p className="mt-4 text-sm text-black md:text-[15px]">تلفن پشتیبانی: <span dir="ltr">021-8574</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-[31px] border-t border-[#00000033] py-2 text-center text-xs text-black md:mx-0 md:py-3 md:text-[15px]">
        کلیه حقوق این وب سایت متعلق به تورینو میباشد.
      </div>
    </footer>
  );
}
