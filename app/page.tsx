"use client";

import { useState } from "react";
import Outer from "@/components/Outer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Hives from "@/components/Hives";
import Architecture from "@/components/Architecture";
import HowItWorks from "@/components/HowItWorks";
import Team from "@/components/Team";
import Diferencial from "@/components/Diferencial";
// import Testimonials from "@/components/Testimonials"; // Descomente quando quiser adicionar depoimentos
import Faq from "@/components/Faq";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";

export default function Home() {
    const [loading, setLoading] = useState<boolean>(true);

    return (
        <>
            <Loader hidden={!loading} />
            <Outer>
                <Header />
                <Hero onLoadindComplete={() => setLoading(false)} />
                <Marquee />
                <Hives />
                <Architecture />
                <HowItWorks />
                <Team />
                <Diferencial />
                {/* <Testimonials /> */}
                <Faq />
                <CTA />
                <Footer />
            </Outer>
        </>
    );
}
