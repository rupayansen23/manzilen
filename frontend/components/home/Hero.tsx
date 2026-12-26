"use client";
import Image from "next/image";
import heroImage from "@/public/hero.png";
import SearchBar from "@/components/SearchBar";

export default function Hero() {
  return (
    // z-20 so the destination dropdown paints above the sections that follow the hero
    <section className="relative isolate z-20">
      <div className="relative h-[clamp(560px,78vh,760px)]">
        <Image
          src={heroImage}
          alt="Mountain town view with a monastery"
          fill
          priority
          sizes="100vw"
          className="home-hero-image object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10302a] via-[#10302a]/40 to-black/40" />

        <div className="home-hero-content absolute inset-0 mx-auto flex w-[min(1240px,100%-32px)] flex-col justify-center pb-24 pt-16 sm:w-[min(1240px,100%-48px)]">
          <h1 className="font-display max-w-3xl text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Travel India the way locals do.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
            Small-group departures and verified homestays, planned end to end. Pick a place, pick a month, pack a bag.
          </p>
        </div>
      </div>

      <SearchBar className="home-search-enter absolute inset-x-0 bottom-0 z-10 mx-auto w-[min(960px,100%-32px)] translate-y-1/2" />
    </section>
  );
}
