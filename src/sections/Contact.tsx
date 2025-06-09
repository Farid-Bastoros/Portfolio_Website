"use client";
import ArrowUpRight from "@/assets/icons/arrow-up-right.svg";
import grainImage from "@/assets/images/grain.jpg";
import { Card } from "@/components/Card";
import { CardHeader } from "@/components/CardHeader";
import bookImage from "@/assets/images/book-cover.png";
import Image from "next/image";
import React from "react";
import { SwitchLayoutGroupContext } from "framer-motion";
import Swal from "sweetalert2";

export const ContactSection = () => {
  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    formData.append("access_key", String(process.env.NEXT_PUBLIC_API_KEY));

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      Swal.fire({
        title: "Success!",
        text: "Message sent successfully!",
        icon: "success",
        customClass: {
          confirmButton:
            " bg-gradient-to-r from-emerald-300 to-sky-400  text-white px-4 py-2 rounded hover:bg-green-700",
        },
      });
    } else {
      console.error("Submission failed:", res);
      Swal.fire({
        title: "Error!",
        text: res.message || "Something went wrong.",
        icon: "error",
      });
    }
  };

  return (
    <div id="contact" className="py-26 pt-20 lg:py-24 lg:pt-20">
      <div className="container">
        <div className="bg-gradient-to-r from-emerald-300 to-sky-400 text-gray-900 py-8 px-10 rounded-3xl text-center md:text-left relative overflow-hidden z-0">
          <div
            className="absolute inset-0 opacity-5 -z-10"
            style={{
              backgroundImage: `url(${grainImage.src})`,
            }}
          ></div>
          <div className="flex flex-col md:grid md:grid-cols-3 gap-8 md:gap-16 items-center">
            <div className="md:col-span-1">
              <h2 className="font-serif text-2xl md:text-3xl">
                Let&apos;s create something amazing together
              </h2>
              <p className="text-sm md:text-base mt-2">
                Ready to bring your next project to life? Let&apos;s connect and
                discuss how I can help you achieve your goals
              </p>
            </div>

            <form
              onSubmit={onSubmit}
              className=" md:col-span-2 bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-xl w-full max-w-xl space-y-6"
            >
              <h2 className="text-xl font-semibold text-black">Contact Form</h2>

              <div className="space-y-2 input-box">
                <label className="block text-sm font-medium text-white md:text-base">
                  Full Name
                </label>
                <input
                  name="name"
                  type="text"
                  className="field w-full rounded-lg bg-white/10 text-white placeholder-white/50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="space-y-2 input-box">
                <label className="block text-sm font-medium text-white md:text-base">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  className="field w-full rounded-lg bg-white/10 text-white placeholder-white/50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="space-y-2 input-box">
                <label className="block text-sm font-medium text-white md:text-base">
                  Your Message
                </label>
                <textarea
                  name="message"
                  rows={7}
                  className="w-full resize-none rounded-lg bg-white/10 text-white placeholder-white/50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                  placeholder="Enter your message"
                  required
                />
              </div>

              {/* <div> */}
              <button
                type="submit"
                className="field mess inline-flex items-center gap-2 px-6 h-12 rounded-xl text-white bg-emerald-500 hover:bg-emerald-600 transition font-semibold z-10"
              >
                <span>Send Message</span>
                <ArrowUpRight className="size-4" />
              </button>
              {/* </div> */}
            </form>

            {/* <div className="">
              <button className="inline-flex bg-gray-900 text-white items-center px-6 h-12 rounded-xl gap-2 w-max border border-gray-900">
                <span className="font-semibold">Contact Me</span>
                <ArrowUpRight className="size-4" />
              </button>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};
