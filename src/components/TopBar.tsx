export default function TopBar() {
    return (
        <div className="w-full flex justify-center items-center bg-[linear-gradient(90deg,_#FC004E_0%,_#10CBE0_100%)] h-[46px]">
            <div className="w-full max-w-[1440px] px-4 md:px-[200px] h-[46px] flex items-center gap-2 justify-center">
                <span className="font-extrabold text-white text-sm md:text-[22px] font-['Figtree']">
                    <span className="font-extrabold text-[#00E7F9] text-sm md:text-[22px] font-['Figtree']">
                        🚀 FRESH BEGINNINGS SALE:
                    </span>{" "}
                    Extra 25% OFF, Limited Spots - start your journey today!
                </span>
            </div>
        </div>
    );
}
