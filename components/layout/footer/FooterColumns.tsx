import { columns } from "./footer-data";

const FooterColumns = () => {
  return columns.map((column) => (
    <section key={column.title}>
      <h2 className="mb-5 text-[20px] font-semibold md:mb-6 md:text-2xl">
        {column.title}
      </h2>
      <ul className="space-y-2 text-base md:text-lg">
        {column.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  ));
};

export default FooterColumns;
