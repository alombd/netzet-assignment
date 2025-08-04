"use client";
import TopBar from "@/components/TopBar";
import Image from "next/image";
import Navbar from "@/components/Navbar";

export default function Home() {
    return (
        <div className="font-sans min-h-screen flex flex-col bg-[#010101] text-white">
            {/* Top Banner */}
            <TopBar />

            {/* Navbar */}
            <Navbar />

            {/* Hero Section */}
            <main
                className="flex flex-col-reverse md:flex-row items-center justify-between flex-1 max-w-6xl mx-auto w-full py-8 md:py-4 relative p-4"
                style={{ top: "-40px" }}
            >
                {/* Left Content */}
                <section className="flex-1 flex flex-col justify-center items-start relative z-10">
                    <h1 className="font-bold text-[28px] md:text-[35px] leading-tight font-['Urbanist'] text-white">
                        Want to Turn Social Media Into a Profitable Career?
                    </h1>
                    <h2 className="font-bold text-[22px] md:text-[35px] font-['Urbanist'] text-[#00E7F9] drop-shadow-[0_4px_4px_#FC004E] mb-5">
                        Discover your way to success with Fametonic:
                    </h2>
                    <ul className="space-y-3">
                        <li className="list-none font-semibold text-[16px] leading-[22px] font-['Figtree']">
                            ✨ Start growing your influence right away—no
                            waiting required!
                        </li>
                        <li className="list-none font-semibold text-[16px] leading-[22px] font-['Figtree']">
                            ✨ Create viral TikToks and Reels step by step with
                            easy-to-follow lessons.
                        </li>
                        <li className="list-none font-semibold text-[16px] leading-[22px] font-['Figtree']">
                            ✨ Use a Personal AI Worker to boost your content.
                        </li>
                        <li className="list-none font-semibold text-[16px] leading-[22px] font-['Figtree']">
                            ✨ Learn from expert-led courses designed for
                            aspiring influencers.
                        </li>
                    </ul>
                    <a
                        href="#"
                        className="mt-6 inline-flex items-center justify-center bg-[#FC004E] text-white font-bold text-base rounded-[10px] shadow-[2px_2px_10px_0px_#00E7F9] w-[313px] h-[40px] px-6"
                    >
                        GET STARTED
                        <svg
                            className="ml-2"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M7 5L12 10L7 15"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </a>
                    <span className="text-xs font-['Figtree'] text-gray-300 mt-2 text-center">
                        1-minute quiz for personalized insights
                    </span>
                    <div className="mt-4">
                        <p className="text-[12px] text-[#ABABAB] font-medium font-['Figtree']">
                            By clicking "Get Started", you agree with Terms and
                            Conditions, Privacy Policy, Subscription Terms
                        </p>
                        <p className="text-[10px] text-[#ABABAB] font-medium font-['Figtree'] mt-1">
                            Fametonic 2025 ©All Rights Reserved.
                        </p>
                    </div>
                </section>

                {/* Right Image */}
                <div className="flex-1 relative aspect-[666/679] w-full max-w-[666px]">
                    <Image
                        src="/right-image.png"
                        alt="FameTonic App Preview"
                        fill
                        className="object-cover rounded-xl z-0"
                        priority
                    />
                </div>
            </main>
        </div>
    );
}
