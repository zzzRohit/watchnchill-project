import Footer from "@/components/landing/footer";
import LandingBackground from "@/components/landing/landing-background";
import React from 'react';

interface Props {
    children: React.ReactNode
}

const MarketingLayout = ({ children }: Props) => {
    return (
        <>
            <LandingBackground />
            <main className="relative z-10 mx-auto w-full">
                {children}
            </main>
            <Footer />
        </>
    );
};

export default MarketingLayout
