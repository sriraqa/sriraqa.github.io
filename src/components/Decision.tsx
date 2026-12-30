import { ReactNode } from "react";

const Decision = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <div className="flex flex-col space-y-2">
    <h3 className="text-[20px] font-semibold">{title}</h3>
    {children}
  </div>
);

export default Decision;
