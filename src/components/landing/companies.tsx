import Container from "@/components/global/container";
import Images from "@/components/global/images";

const Companies = () => {
    return (
        <div className="relative flex flex-col items-center justify-center w-full py-20 md:py-24 mt-8 lg:mt-12 companies overflow-hidden">
            <Container>
                <div className="flex flex-col items-center justify-center">
                    <h4 className="text-2xl lg:text-4xl font-medium tracking-tight leading-tight text-center">
                        Perfect for <span className="font-subheading italic text-foreground/90">friends, teams,</span> and communities
                    </h4>
                </div>
            </Container>

            <Container delay={0.1}>
                <div className="flex flex-row flex-wrap items-center justify-center gap-10 max-w-xl mx-auto pt-14 lg:pt-16 text-muted-foreground/70">
                    <Images.company1 className="h-7 w-auto opacity-70 transition-all duration-300 ease-out hover:opacity-100 hover:text-foreground hover:scale-105" />
                    <Images.company2 className="h-7 w-auto opacity-70 transition-all duration-300 ease-out hover:opacity-100 hover:text-foreground hover:scale-105" />
                    <Images.company3 className="h-7 w-auto opacity-70 transition-all duration-300 ease-out hover:opacity-100 hover:text-foreground hover:scale-105" />
                    <Images.company6 className="h-7 w-auto opacity-70 transition-all duration-300 ease-out hover:opacity-100 hover:text-foreground hover:scale-105" />
                    <Images.company7 className="h-7 w-auto opacity-70 transition-all duration-300 ease-out hover:opacity-100 hover:text-foreground hover:scale-105" />
                    <Images.company9 className="h-7 w-auto opacity-70 transition-all duration-300 ease-out hover:opacity-100 hover:text-foreground hover:scale-105" />
                    <Images.company10 className="h-7 w-auto opacity-70 transition-all duration-300 ease-out hover:opacity-100 hover:text-foreground hover:scale-105" />
                </div>
            </Container>
        </div>
    )
};

export default Companies
