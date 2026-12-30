import { ReactNode } from "react";
import { FaGithub, FaGlobe } from "react-icons/fa";

import Decision from "../components/Decision";
import InlineCode from "../components/InlineCode";
import Section from "../components/Section";
import Video from "../components/Video";
import allAnimationsVideo from "../assets/framerwebsites/all_animations.mp4";
import horizontalTransitionVideo from "../assets/framerwebsites/horizontal_transition.mp4";
import horizontalScrollVideo from "../assets/framerwebsites/horizontal_scroll.mp4";
import gooseDescentVideo from "../assets/framerwebsites/goose_descent.mp4";
import carouselVideo from "../assets/framerwebsites/carousel.mp4";
import heroVideo from "../assets/framerwebsites/hero.mp4";
import eyesVideo from "../assets/framerwebsites/eyes.mp4";
import valuesVideo from "../assets/framerwebsites/values.mp4";

import flowerFrames from "../assets/framerwebsites/flower_frames.webp";
import htnStats from "../assets/framerwebsites/htn_stats.png";
import logoSwatch from "../assets/framerwebsites/logo_swatch.png";

// TODO: replace each Placeholder with an image or recording.
const Placeholder = ({ children }: { children: ReactNode }) => (
  <div className="w-full min-h-[240px] p-8 flex items-center justify-center text-center border-2 border-dashed border-primary text-primary">
    {children}
  </div>
);

const scrollSnippet = `const { scrollY } = useViewportScroll();
const x = useTransform(
  scrollY,
  [sectionTop, sectionTop + scrollRange],
  [0, -scrollRange]
);
const spring = useSpring(x, { damping: 15, mass: 0.27, stiffness: 55 });`;

export default function ReactAnimations() {
  return (
    <div className="md:px-32 flex flex-col items-center">
      <div className="py-16 w-full flex flex-col lg:flex-row gap-8 lg:gap-12 items-center justify-center">
        <div className="flex flex-col space-y-4">
          <h1 className="text-[44px] sm:text-[48px] font-semibold">
            React Animations
          </h1>
          <div className="flex flex-col space-y-6 max-w-[800px]">
            <p className="text-[16px]">
              What I learned about React animations from building two websites:
              the 2025 website for{" "}
              <a
                href="https://2025.hackthenorth.com/"
                target="_blank"
                rel="noreferrer"
              >
                Hack the North
              </a>
              , Canada's biggest hackathon, and the company website for{" "}
              <a href="https://www.magi.inc/" target="_blank" rel="noreferrer">
                MAGI Inc.
              </a>
              , an AI startup in New York.
            </p>
            <div className="pl-4 flex flex-col space-y-2 border-l-2 border-primary">
              <p>
                <span className="font-semibold">Hack the North:</span> Frontend
                Developer, Spring 2025
              </p>
              <p>
                <span className="font-semibold">Magi Inc.:</span> Designer &
                Developer, Winter 2025
              </p>
              <p>
                <span className="font-semibold">Skills:</span> React, Framer
                Motion, Tailwind, styled-components
              </p>
            </div>
            <div className="flex flex-row flex-wrap gap-x-2">
              <a
                href="https://2025.hackthenorth.com/"
                target="_blank"
                rel="noreferrer"
                className="flex flex-row space-x-1 items-center"
              >
                <FaGlobe />
                <p>Hack the North 2025</p>
              </a>
              <p>·</p>
              <a
                href="https://github.com/hackthenorth/2025.hackthenorth.com"
                target="_blank"
                rel="noreferrer"
                className="flex flex-row space-x-1 items-center"
              >
                <FaGithub />
                <p>Hack the North repo</p>
              </a>
              <p>·</p>
              <a
                href="https://www.magi.inc/"
                target="_blank"
                rel="noreferrer"
                className="flex flex-row space-x-1 items-center"
              >
                <FaGlobe />
                <p>Magi Inc.</p>
              </a>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-[45%] lg:max-w-[480px] shrink-0">
          <Video
            src={allAnimationsVideo}
            label="Screen recording of the Hack the North and Magi website animations"
            autoPlay
          />
        </div>
      </div>

      <div className="pb-20 w-full max-w-[800px] flex flex-col space-y-12">
        <Section title="Hack the North 2025 website">
          <p>
            The 2025 site takes visitors through a themed cave to inform
            participants and sponsors about the event. I worked on it with a
            team of frontend developers, and my largest contribution were the
            horizontal scroll section and the projects carousel.
          </p>
          <Decision title="Transition from vertical scroll to horizontal">
            <p>
              Partway down the page, scrolling down starts moving you sideways
              through the cave. The section sticks to the screen while a tall,
              empty element ("shadow") behind it gives the page room to scroll.
              That scroll distance then sets how far the cave moves to the left.
            </p>
            <Video
              src={horizontalTransitionVideo}
              label="Screen recording of the Hack the North page moving from vertical to horizontal scroll"
            />
            <p>
              In my first version, Framer Motion mapped the scroll position to a
              horizontal position, and a spring smoothed it out:
            </p>
            <pre className="pl-4 border-l-2 border-primary overflow-x-auto text-[14px]">
              <code>{scrollSnippet}</code>
            </pre>
            <p>
              This version measured where the section started once, when the
              page loaded. A teammate later updated it to also check the
              section's position on every scroll and save the result in a shared
              store, so other sections could use it for the parallax movement
              shown in the horizontal section. I then worked on making it fit
              different screen sizes.
            </p>
            <Video
              src={horizontalScrollVideo}
              label="Screen recording of the horizontal scroll through the Hack the North cave"
            />
            <p>
              A goose in a mine cart stays in the same spot while the cave moves
              past, which makes it look like the goose is travelling through.
              Near the end of the section, the cart drops off the bottom of the
              screen by changing the y-value with the scroll.
            </p>
            <Video
              src={gooseDescentVideo}
              label="Screen recording of the goose cart dropping off the bottom of the screen"
            />
          </Decision>
          <Decision title="Carousel animations">
            <p>
              The carousel shows three past projects and the hackers who made
              them. Each project has its own flower in the corner of the cave.
              When you change projects, the old flower closes, the new one
              opens, and all three swing into new positions.
            </p>
            <p>
              The cards use <InlineCode>AnimatePresence</InlineCode>, so the old
              project fades out fully before the new one fades in. The hacker's
              quote then appears one letter at a time.
            </p>
            <Video
              src={carouselVideo}
              label="Screen recording of the Hack the North projects carousel and its flowers"
            />
            <p>
              The flowers combine two kinds of animation. Framer Motion handles
              the position and rotation, with easing that pulls back slightly
              before moving and overshoots before it settles. The petals are
              image frames that change every 125 milliseconds. I also load the
              next frame in a hidden layer, so there are no visual gaps. Below
              are the frames of the flower opening and closing in the top right
              corner:
            </p>
            <figure className="flex flex-col space-y-2">
              <img
                src={flowerFrames}
                alt="Frames of the blue flower: seven as it opens from a bud, and four as it closes again"
                className="w-full"
              />
              <figcaption className="text-[14px] text-center">
                Top: the flower opening. Bottom: the flower closing.
              </figcaption>
            </figure>
          </Decision>
          <p>
            In August 2025, the website received 20.1k views, with an average
            time on site of 3 minutes and 38 seconds.
          </p>
          <img
            src={htnStats}
            alt="Analytics dashboard for hackthenorth.com in August 2025, showing 20.1k views and an average time on site of 3 minutes and 38 seconds"
            className="w-full"
          />
        </Section>

        <Section title="Magi Inc. website">
          <p>
            MAGI is an early stage start-up that builds AI products. There was
            no company website, so I was tasked with creating one that showed
            prospective hires and investors the company and its values. I
            designed the pages in Figma and built them with React, Tailwind, and
            Framer Motion, working with the CEO and 1 other developer.
          </p>
          <Decision title="Moving the background">
            <p>
              The hero page opens with the logo and one sentence about what MAGI
              does:
            </p>
            <div className="pl-4 border-l-2 border-primary font-medium">
              "Leading AI solutions that solve high-impact problems and build a
              better future for everyone"
            </div>
            <p>
              Soft purple and blue glows drift slowly over the black background
              behind the headline, acting as spotlights for the hero. The text
              stays still, so the page has movement without making the message
              harder to read. The intent is to bring the user's eyes towards the
              center.
            </p>
            <Video
              src={heroVideo}
              label="Screen recording of the Magi website"
            />
          </Decision>
          <Decision title="Giving the logo a personality">
            <p>
              The colours came from the logo and the CEO's PowerPoint
              presentations, which had a black background. I also animated the
              eyes in the logo, to symbolize the curiosity that is an important
              part of the company values.
            </p>
            <div className="flex flex-row justify-center items-center space-x-8 py-4">
              <img src={logoSwatch} alt="Magi logo colour swatch" width="40%" />
              <Video
                src={eyesVideo}
                label="Screen recording of the Magi eyes animation"
                className="w-2/5 shrink-0"
              />
            </div>
          </Decision>
          <Decision title="Company values carousel">
            <p>
              I built a reusable carousel that uses spring animations to move
              between the four values: high impact, curiosity, resourcefulness,
              and data-driven execution. Showing them this way kept the section
              condensed, while still containing all of the content. I used React{" "}
              <InlineCode>useState</InlineCode> and{" "}
              <InlineCode>useMemo</InlineCode> along with Framer Motion to
              ensure that the local storage would change instantly with the
              user's input on the sidebar toggle, even though the animation may
              still be completing (e.g. if a different value was selected before
              the animation was completed).
            </p>
            <Video
              src={valuesVideo}
              label="Screen recording of the values carousel"
              loop={false}
            />
          </Decision>
          <p>
            The website launched at magi.inc and received more than 2,000 visits
            a month.
          </p>
        </Section>

        <Section title="Learnings">
          <Decision title="Motion values bypass the React render cycle">
            <p>
              Storing a scroll offset in React state re-renders every subscribed
              component each time it changes. A{" "}
              <InlineCode>MotionValue</InlineCode> holds the value outside of
              state and writes it straight to the element's style, so no
              re-render is needed. Hooks like{" "}
              <InlineCode>useTransform</InlineCode> and{" "}
              <InlineCode>useSpring</InlineCode> derive new motion values from
              existing ones, so a whole chain, from scroll position to smoothed{" "}
              <InlineCode>translateX</InlineCode>, can update every frame
              without a render.
            </p>
          </Decision>
          <Decision title="Exit animations need control over unmounting">
            <p>
              When a component's <InlineCode>key</InlineCode> changes, React
              unmounts the old instance immediately, leaving nothing to animate.{" "}
              <InlineCode>AnimatePresence</InlineCode> keeps the outgoing child
              in the DOM until its <InlineCode>exit</InlineCode> animation
              finishes. For the projects carousel, I keyed each card by project
              name and used <InlineCode>exitBeforeEnter</InlineCode> to delay
              mounting the next card until the previous one had left.
            </p>
          </Decision>
          <Decision title="Dealing with animation limitations">
            <p>
              For simple, one-time animations like on the Magi Website, there is
              little interference with the main UI. However, when the animations
              become stacked and looped as a primary part of the site, like the
              stats section on Hack the North, it started lagging because of the
              thread limitation and its CSS keyframes triggered a repaint on
              each change. To deal with this, we had to use a number of
              workaraound such as creating lazy loading with background looped
              animations and stacking frames on separate layers with staggered{" "}
              <InlineCode>opacity</InlineCode> animation across them with{" "}
              <InlineCode>animation-delay</InlineCode> to remove image loading
              delay.
            </p>
          </Decision>
        </Section>
      </div>
    </div>
  );
}
