import { ReactNode } from "react";

const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <div className="flex flex-col space-y-2">
    <h2 className="text-[28px] sm:text-[32px] font-semibold">{title}</h2>
    <div className="flex flex-col space-y-6 text-[16px]">{children}</div>
  </div>
);

export default Section;
