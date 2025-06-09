"use client";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";
import bookImage from "@/assets/images/book-cover.png";
import CCPImage from "@/assets/images/AWS-CCP.png";
import Leetcode50Image from "@/assets/images/2024-50.gif";
import Leetcode100Image from "@/assets/images/2024-100.gif";
import mcmasterLogo from "@/assets/images/McMaster-logo.png";

import Image from "next/image";
import JavaScriptIcon from "@/assets/icons/square-js.svg";
import HTMLICON from "@/assets/icons/html5.svg";
import CssIcon from "@/assets/icons/css3.svg";
import ReactIcon from "@/assets/icons/react.svg";
import ChromeIcon from "@/assets/icons/chrome.svg";
import GithubIcon from "@/assets/icons/github.svg";

import PythonIcon from "@/assets/icons/python-icon.svg";
import DockerIcon from "@/assets/icons/docker.svg";
import SonarQubeIcon from "@/assets/icons/sonarqube.svg";
import MavenIcon from "@/assets/icons/maven.svg";
import TailwindIcon from "@/assets/icons/tailwind.svg";
import FlutterIcon from "@/assets/icons/flutterio.svg";
import TensorFlowIcon from "@/assets/icons/tensorflow.svg";

// import mapImage from "@/assets/images/map.png";
import mapImage from "@/assets/images/Location-image.png";
import smileMemoji from "@/assets/images/memoji-smile.png";
import { CardHeader } from "@/components/CardHeader";
import { ToolboxItems } from "@/components/ToolboxItems";
import { motion } from "framer-motion";
import { useRef } from "react";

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
    iconType: PythonIcon,
  },
  {
    title: "GitHub",
    iconType: GithubIcon,
  },
  //////
  {
    title: "TensorFlow",
    iconType: TensorFlowIcon,
  },
  {
    title: "Flutter",
    iconType: FlutterIcon,
  },
  {
    title: "Tailwind CSS",
    iconType: TailwindIcon,
  },
  {
    title: "Maven",
    iconType: MavenIcon,
  },
  {
    title: "SonarQube",
    iconType: SonarQubeIcon,
  },
  {
    title: "Docker",
    iconType: DockerIcon,
  },
];

const hobbies = [
  {
    title: "Painting",
    emoji: "🎨",
    left: "5%",
    top: "5%",
  },
  {
    title: "Photography",
    emoji: "📷",
    left: "50%",
    top: "5%",
  },

  {
    title: "Swimming",
    emoji: "🏊‍♂️",
    left: "35%",
    top: "40%",
  },
  {
    title: "Gaming",
    emoji: "🎮",
    left: "10%",
    top: "35%",
  },
  {
    title: "Music",
    emoji: "🎵",
    left: "70%",
    top: "45%",
  },
  {
    title: "Fitness",
    emoji: "🏋️‍♂️",
    left: "5%",
    top: "65%",
  },
  {
    title: "Reading",
    emoji: "📚",
    left: "45%",
    top: "70%",
  },
];

export const AboutSection = () => {
  const constraintRef = useRef(null);
  return (
    <div id="about" className="py-20 lg:py-28">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="A Glimpse Into My World"
          description="Learn more about who I am, what I do, and what inspires me"
        />
        <div className="mt-20 flex flex-col gap-8">
          <div className="flex flex-col gap-8">
            <div className="grid sm:grid-cols-1 gap-8 md:grid-cols-1 lg:grid-cols-1">
              <Card className="h-[220px] md:col-span-1 lg:col-span-1">
                <CardHeader
                  title="CGPA 3.8"
                  // description="Explore the certs shaping my cloud journey."
                  description=""
                />
                <div className="w-40 mx-auto mt-2 md:mt-0">
                  <Image src={mcmasterLogo} alt="AWS CCP Badge" />
                </div>
              </Card>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="grid sm:grid-cols-1 gap-8 md:grid-cols-5 lg:grid-cols-3">
              <Card className="h-[320px] md:col-span-2 lg:col-span-1">
                <CardHeader
                  title="AWS"
                  description="Explore the certs shaping my cloud journey."
                />
                <div className="w-40 mx-auto mt-2 md:mt-0">
                  <Image src={CCPImage} alt="AWS CCP Badge" />
                </div>
              </Card>

              <Card className="h-[320px] md:col-span-3 lg:col-span-2">
                <CardHeader
                  title="Leetcode"
                  description="Explore the milestones shaping my problem-solving journey."
                />
                <div className="w-full mx-auto mt-2 md:-mt-8 lg:-mt-14 flex">
                  <div className="w-1/2">
                    <Image
                      src={Leetcode50Image}
                      alt="Atomic Habits Book Cover"
                      className="w-full h-auto max-h-40 lg:mt-10 object-contain"
                    />
                  </div>
                  <div className="w-1/2">
                    <Image
                      src={Leetcode100Image}
                      alt="Atomic Habits Book Cover"
                      className="w-full h-auto max-h-40 lg:mt-10 object-contain"
                    />
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-5 lg:grid-cols-3">
            <Card className="h-[320px] p-0 flex flex-col md:col-span-3 lg:col-span-2">
              <CardHeader
                title="Beyond the Code"
                description="Explore my intersts and hobbies beyond the digital realm."
                className="px-6 py-6"
              />
              <div className="relative flex-1" ref={constraintRef}>
                {hobbies.map((hobby) => (
                  <motion.div
                    key={hobby.title}
                    className="inline-flex items-center gap-2 px-6 bg-gradient-to-r from-emerald-300 to-sky-400 rounded-full py-1.5 absolute"
                    style={{
                      left: hobby.left,
                      top: hobby.top,
                    }}
                    drag
                    dragConstraints={constraintRef}
                  >
                    <span className="text-gray-950 font-medium">
                      {hobby.title}
                    </span>
                    <span>{hobby.emoji}</span>
                  </motion.div>
                ))}
              </div>
            </Card>

            <Card className="h-[320px] p-0 relative md:col-span-2 lg:col-span-1">
              <Image
                src={mapImage}
                alt="map"
                className="h-full w-full object-cover object-left-top"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-20 rounded-full  adter:content-[''] after:absolute after:inset-0 after:outline after:outline-2 after:-outline-offset-2 after:rounded-full after:outline-gray-950/30 ">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400 -z-20 animate-ping [animation-duration:2s]"></div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400 -z-10"></div>
                <Image
                  src={smileMemoji}
                  alt="smiling momoji"
                  className="size-20"
                />
              </div>
            </Card>
          </div>
          <div className="grid sm:grid-cols-1 gap-8 md:grid-cols-5 lg:grid-cols-3">
            <Card className="h-[320px] md:col-span-2 lg:col-span-1">
              <CardHeader
                title="My Reads"
                description="Explore the books shaping my perspectives."
              />
              <div className="w-40 mx-auto mt-2 md:mt-0">
                <Image src={bookImage} alt="Atomic Habits Book Cover" />
              </div>
            </Card>

            <Card className="h-[320px] md:col-span-3 lg:col-span-2">
              <CardHeader
                title="My Toolbox"
                description="Explore the technologies and tools I used to craft exceptional
                digital experiences."
                className=""
              />

              <ToolboxItems
                items={toolboxItems}
                className=""
                itemsWrapperClassName="animate-move-left [animation-duration:30s]"
              />
              <ToolboxItems
                items={toolboxItems}
                className="mt-6 "
                itemsWrapperClassName="animate-move-right [animation-duration:15s]"
              />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
