import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const handleResize = () => {
                setIsMobile(window.innerWidth <= 1000);
            };
            handleResize();
            window.addEventListener("resize", handleResize);
            return () => window.removeEventListener("resize", handleResize);
        }
    }, []);
    return (
        <div className="w-full flex justify-center">
            <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl mx-auto pt-6 pb-2 relative z-10">
                <Image
                    src="/logo.svg"
                    alt="FameTonic Logo"
                    width={173}
                    height={74}
                />
                <button
                    className="md:hidden absolute right-4 top-4 z-30"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                        <rect y="6" width="18" height="2" rx="1" fill="#fff" />
                        <rect y="11" width="18" height="2" rx="1" fill="#fff" />
                        <rect y="16" width="18" height="2" rx="1" fill="#fff" />
                    </svg>
                </button>
                <div
                    className={`flex-col md:flex-row gap-6 font-semibold text-[#A9A9A9] mt-4 md:mt-0 ${
                        menuOpen || !isMobile ? "flex" : "hidden"
                    } md:items-center`}
                >
                    <Link href="/">About us</Link>
                    <Link href="/contact">Contact</Link>
                </div>
            </div>
        </div>
    );
}
