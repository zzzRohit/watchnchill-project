import Wrapper from "@/components/global/wrapper";
import Companies from "@/components/landing/companies";
import CTA from "@/components/landing/cta";
import Features from "@/components/landing/features";
import Hero from "@/components/landing/hero";
import Integration from "@/components/landing/integration";

const HomePage = () => {
    return (
        <Wrapper className="py-8 md:py-12 relative">
            <Hero />
            <Companies />
            <Features />
            <Integration />
            <CTA />
        </Wrapper>
    )
};

export default HomePage
