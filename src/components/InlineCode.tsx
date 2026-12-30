import { ReactNode } from "react";

const InlineCode = ({ children }: { children: ReactNode }) => (
  <code className="px-[0.4em] py-[0.2em] rounded bg-body/15 text-[85%] break-words box-decoration-clone">
    {children}
  </code>
);

export default InlineCode;
