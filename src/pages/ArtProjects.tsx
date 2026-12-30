import headerImage from "../assets/color-palette.png";

import "../css/ArtProjects.css";

import { FaInstagram } from "react-icons/fa";

export default function ArtProjects() {
  return (
    <div className="md:px-32">
      <div className="py-16 w-full flex flex-col lg:flex-row gap-8 lg:gap-12 items-center justify-center">
        <div className="flex flex-col space-y-4">
          <div className="flex flex-row sm:space-x-2 items-center ">
            <h1 className="text-[44px] sm:text-[48px] font-medium">
              Art projects
            </h1>
          </div>
          <div className="flex flex-col space-y-2">
            <p className="text-[16px]">
              I have always loved to create art, whether that be through digital painting or physical drawings.
            </p>
            <p className="text-[16px]">
            I use art as a way to relax and express my feelings to others. Below, you can see a mix of my favourite art projects created in various media.
            </p>
            <p className="text-[16px]">
              Hover over each to see more details!
            </p>
          </div>
          <a href="https://www.instagram.com/sriraqa/" target="_blank" className="flex flex-row space-x-1 items-center cursor-pointer">
            <FaInstagram />
            <p className="text-[16px] font-medium">
              sriraqa
            </p>
          </a>
        </div>
        <img src={headerImage} alt="" className="w-[40%] max-w-[320px] aspect-auto hidden md:block"/>
      </div>

      <div className="gallery-row pb-20">
        <div className="gallery-column">
            <div className="gallery-container">
                <img src={require("../assets/art/iu_painting.JPG")} alt="Woman with long hair sitting in a ruffled pink gown" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  January 2023 - Acrylic
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/taesan.JPG")} alt="Portrait of a person in a pink hoodie holding their fingers to their cheeks" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  September 2023 - Adobe Fresco
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/kewl2.png")} alt="Person with long dark hair wearing a navy beanie" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  December 2020 - Photoshop
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/scratch and ink.jpg")} alt="Black and white faces blending into a landscape under a moon" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  December 2020 - Scratch and Ink
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/pewds.png")} alt="Profile of a person in headphones with a red wavy pattern over their face" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  January 2021 - Photoshop
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/firecrackers.png")} alt="Two hands holding lit sparklers at sunset" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  August 2020 - Photoshop
                </div>
            </div>
        </div>    
        <div className="gallery-column">
            <div className="gallery-container">
                <img src={require("../assets/art/hand holding rose.png")} alt="Hand holding a white rose against a blue sky" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  August 2020 - Photoshop
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/somePose.JPG")} alt="Person in a loose T-shirt with their arms crossed at the wrists" className="gallery-img w-full;"/>
                <div className="middle-gallery-text">
                  August 2022 - Acrylic
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/coca cola.png")} alt="Hand pouring cola from a glass Coca-Cola bottle" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  August 2020 - Photoshop
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/birbs.png")} alt="Two pastel birds cuddling on a branch" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  August 2020 - Photoshop
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/girl in fantasy world.JPG")} alt="Girl sitting by a lake looking at tall rock towers" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  May 2021 - Pencil Crayon
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/mob.JPG")} alt="Smiling character in tears holding a sunflower" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  February 2021 - Acrylic Paint
                </div>
            </div>
        </div>
        <div className="gallery-column">
            <div className="gallery-container">
                <img src={require("../assets/art/jisung_painting.JPG")} alt="Person in a colourful shirt holding a green pinwheel" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  April 2023 - Acrylic
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/sneakers.JPG")} alt="Pastel sneakers worn with cuffed jeans" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  August 2023 - Acrylic
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/hand reaching down.png")} alt="Arm with a rolled-up sleeve reaching down" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  July 2021 - Photoshop
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/pastel_cup.JPG")} alt="Steaming coffee in a pastel cup" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  May 2022 - Acrylic
                </div>
            </div>
            <div className="gallery-container">
                <img src={require("../assets/art/chill_frog.JPG")} alt="Purple desk setup with small green frogs" className="gallery-img w-full"/>
                <div className="middle-gallery-text">
                  May 2022 - Acrylic
                </div>
            </div>
        </div>
      </div>
    </div>
  )
};