import aboutPhoto from "../assets/about_photo.JPG";
import sparkles from "../assets/sparkles2.png";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaPaperPlane } from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";

import SmallButton from "../components/SmallButton";

export default function About() {
  return (
    <div className="min-[980px]:pt-16 pb-20 px-0 min-[980px]:px-32 min-[1600px]:px-52 flex flex-col min-[980px]:flex-row items-center min-[980px]:space-x-8">
      <div className="w-full min-[980px]:w-2/5">
        <img
          className="max-h-[450px] w-full object-cover mb-8 min-[980px]:mb-0"
          src={aboutPhoto}
          alt="Sarah sitting beside a fountain"
        />
      </div>
      <div className="w-full min-[980px]:w-3/5 flex flex-col space-y-6">
        <div className="flex flex-row space-x-2 items-center ">
          <img className="h-[28px]" src={sparkles} alt="" />
          <h2 className="text-[28px] sm:text-[32px] font-medium">About me</h2>
        </div>
        <div className="flex flex-col space-y-4 text-md">
          <p>
            I am a{" "}
            <a
              href="https://uwaterloo.ca/future-students/programs/systems-design-engineering"
              target="_blank"
              rel="noreferrer"
            >
              systems design engineering
            </a>{" "}
            student at the University of Waterloo with experience in product
            design and software development. I have a passion for creating
            delightful and accessible experiences.
          </p>
          <p>
            I most recently worked at{" "}
            <a
              href="https://www.stackadapt.com/platform"
              target="_blank"
              rel="noreferrer"
            >
              StackAdapt
            </a>{" "}
            as a software engineer intern. Before that, I worked at{" "}
            <a href="https://www.magi.inc/" target="_blank" rel="noreferrer">
              Magi Inc.
            </a>{" "}
            as a software engineer intern and{" "}
            <a
              href="https://hackthenorth.com/"
              target="_blank"
              rel="noreferrer"
            >
              Hack the North
            </a>{" "}
            as a frontend developer. I have also worked at{" "}
            <a
              href="https://www.interac.ca/en/about/"
              target="_blank"
              rel="noreferrer"
            >
              Interac
            </a>{" "}
            as a product design intern.
          </p>
          <p>
            In my free time, I love to work on{" "}
            <a
              href="https://sriraqa.github.io/#/art"
              target="_blank"
              rel="noreferrer"
            >
              art projects
            </a>
            , listen to indie music and musicals, and try out good food spots! I
            try to keep an open mindset, so I am always looking and eager to
            learn new things.
          </p>
        </div>
        <div className="flex flex-col space-y-2 text-md">
          <h3 className="text-lg font-medium">Want to find out more?</h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <SmallButton>
              <a
                href="https://www.linkedin.com/in/sarah-qiao/"
                target="_blank"
                className="flex flex-row space-x-1 items-center w-full justify-center"
                rel="noreferrer"
              >
                <FaLinkedin />
                <p>Linkedin</p>
                <GoArrowUpRight />
              </a>
            </SmallButton>
            <SmallButton>
              <a
                href="https://github.com/sriraqa"
                target="_blank"
                className="flex flex-row space-x-1 items-center w-full justify-center"
                rel="noreferrer"
              >
                <FaGithub />
                <p>Github</p>
                <GoArrowUpRight />
              </a>
            </SmallButton>
            <SmallButton>
              <a
                href="mailto: syqiao@uwaterloo.ca"
                target="_blank"
                className="flex flex-row space-x-1 items-center w-full justify-center"
                rel="noreferrer"
              >
                <FaPaperPlane />
                <p>Email</p>
                <GoArrowUpRight />
              </a>
            </SmallButton>
          </div>
        </div>
      </div>
    </div>
  );
}
