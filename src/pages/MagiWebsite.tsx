import { ReactNode } from "react";

// TODO: replace all [bracketed] template text and image placeholders.

const Placeholder = ({ children }: { children: ReactNode }) => (
  <div className="w-full min-h-[240px] p-8 flex items-center justify-center text-center border-2 border-dashed border-primary text-primary">
    {children}
  </div>
);

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="flex flex-col space-y-2">
    <h2 className="text-[28px] sm:text-[32px] font-semibold">{title}</h2>
    <div className="flex flex-col space-y-6 text-[16px]">{children}</div>
  </div>
);

export default function MagiWebsite() {
  return (
    <div className="md:px-32 flex flex-col items-center">
      <div className="py-16 w-full max-w-[800px] flex flex-col space-y-6">
        <h1 className="text-[44px] sm:text-[48px] font-semibold">
          Magi Website
        </h1>
        <p className="text-[16px]">
          [One sentence: what the website is, who it is for, and what you
          designed and built.]
        </p>
        <div className="pl-4 flex flex-col space-y-2 border-l-2 border-primary">
          <p>
            <span className="font-semibold">Role:</span> [Your role]
          </p>
          <p>
            <span className="font-semibold">Team:</span> [Who you worked with]
          </p>
          <p>
            <span className="font-semibold">Date:</span> Winter 2025
          </p>
          <p>
            <span className="font-semibold">Skills:</span> [Design tools and
            tech stack]
          </p>
        </div>
        <Placeholder>[Screen recording or hero image of the website]</Placeholder>
      </div>

      <div className="pb-20 w-full max-w-[800px] flex flex-col space-y-12">
        <Section title="Overview">
          <p>
            [The problem: what wasn't working before, and what the new website
            needed to do.]
          </p>
        </Section>

        <Section title="Design decisions">
          <p>
            [Decision 1, layout: what you chose, what you considered instead,
            and why.]
          </p>
          <p>
            [Decision 2, interaction or animation: what you chose and the
            tradeoff you made.]
          </p>
          <p>
            [Decision 3, technical or responsive problem: what broke and how you
            solved it.]
          </p>
          <Placeholder>[Before and after, or an interactive demo]</Placeholder>
        </Section>

        <Section title="Outcome">
          <p>[What shipped, and any results you can share.]</p>
          <p>[What you learned, and what you would do differently.]</p>
        </Section>
      </div>
    </div>
  );
}
