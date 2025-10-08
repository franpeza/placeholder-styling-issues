import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div
      className={`${geistSans.className} ${geistMono.className} font-sans grid grid-rows-[20px,1fr,20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20`}
    >
      <main className="flex flex-col gap-[32px] row-start-[2] items-center sm:items-start w-full">
        <input name="issue" className="w-3/5 border border-b-blue-500 p-2 placeholder:text-red-500" placeholder="Describe your issue..." />
        <input name="workaround" className="w-3/5 border border-b-blue-500 p-2 placeholder:!text-red-500" placeholder="Describe your issue..." />
      </main>
    </div>
  );
}
