import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata={title:"Nest Dehradun — Find your place",description:"Thoughtfully curated rentals in Dehradun."};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><header className="border-b border-black/10 bg-[#f7f7f1]"><nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5"><Link href="/" className="flex items-center gap-2 text-xl font-black tracking-tight"><span className="grid h-8 w-8 place-items-center rounded-xl bg-[#245b45] text-[#d9ed8b]">n.</span>NEST<span className="text-xs font-medium tracking-widest text-stone-500"> / DEHRADUN</span></Link><div className="flex items-center gap-5 text-sm font-semibold"><Link href="/" className="hover:text-[#245b45]">Explore</Link><Link href="/owner" className="rounded-full bg-[#245b45] px-4 py-2 text-white hover:bg-[#183f30]">Owner demo ↗</Link></div></nav></header>{children}<footer className="mt-20 border-t border-black/10 px-5 py-8 text-center text-xs text-stone-500">NEST DEHRADUN · A fictional rental directory for demonstration · No bookings or payments</footer></body></html>
}
