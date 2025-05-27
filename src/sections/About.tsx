import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";
import StarIcon from "@/assets/icons/star.svg";
import bookImage from "@/assets/images/book-cover.png";
import Image from "next/image";
import JavaScriptIcon from "@/assets/icons/square-js.svg";
import HTMLICON from "@/assets/icons/html5.svg";
import CssIcon from "@/assets/icons/css3.svg";
import ReactIcon from "@/assets/icons/react.svg";
import ChromeIcon from "@/assets/icons/chrome.svg";
import GithubIcon from "@/assets/icons/github.svg";
import { TechIcon } from "@/components/TechIcon";
import mapImage from "@/assets/images/map.png";
import smileMemoji from "@/assets/images/memoji-smile.png";

const toolboxItems = [
  {
    title: "JavaScript",
    iconType: JavaScriptIcon,
  },

  {
    title: "HTML5",
    iconType: HTMLICON,
  },
  {
    title: "CSS3",
    iconType: CssIcon,
  },
  {
    title: "React",
    iconType: ReactIcon,
  },
  {
    title: "Python",
    iconType: ChromeIcon,
  },
  {
    title: "GitHub",
    iconType: GithubIcon,
  },
];

const hobbies = [
  {
    title: "Painting",
    emoji: "🎨",
  },
  {
    title: "Photography",
    emoji: "📷",
  },
  {
    title: "Gaming",
    emoji: "🎮",
  },
  {
    title: "Hiking",
    emoji: "🥾",
  },
  {
    title: "Music",
    emoji: "🎵",
  },
  {
    title: "Fitness",
    emoji: "🏋️‍♂️",
  },
  {
    title: "Reading",
    emoji: "📚",
  },
];

export const AboutSection = () => {
  return (
    <div className="pb-96">
      <SectionHeader
        eyebrow="About Me"
        title="A Glimpse Into My World"
        description="Learn more about who I am, what I do, and what inspires me"
      />
      <div className="">
        <Card>
          <div className="flex">
            <StarIcon className="size-8 pt-0  text-emerald-300" />
            <h3 className="text-2xl font-serif ">My Reads</h3>
            <p className="text-white/60 mt-4 md:text-lg max-w-md mx-auto lg:text-xl">
              Explore the books shaping my perspectives.
            </p>
            <Image src={bookImage} alt="Atomic Habits Book Cover" />
          </div>
        </Card>

        <Card>
          <div className="flex">
            <StarIcon className="size-8 pt-0  text-emerald-300" />
            <h3 className="text-2xl font-serif ">My Toolbox</h3>
            <p className="text-white/60 mt-4 md:text-lg max-w-md mx-auto lg:text-xl">
              Explore the technologies and tools I used to craft exceptional
              digital experiences.
            </p>
            <div>
              {toolboxItems.map((item) => (
                <div key={item.title}>
                  <TechIcon component={item.iconType} />
                  <span>{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex">
            <StarIcon className="size-8 pt-0  text-emerald-300" />
            <h3 className="text-2xl font-serif ">Beyond the Code</h3>
            <p className="text-white/60 mt-4 md:text-lg max-w-md mx-auto lg:text-xl">
              Explore my intersts and hobbies beyond the digital realm.
            </p>
            <div>
              {hobbies.map((hobby) => (
                <div key={hobby.title}>
                  <span>{hobby.emoji}</span>
                  <span>{hobby.title}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card>
          <Image src={mapImage} alt="map" />
          <Image src={smileMemoji} alt="smiling momoji" />
        </Card>
      </div>
    </div>
  );
};
