import {Button} from "@/components/ui/button";
import Link from "next/link";

export function HeroSection() {
    return (
        <section className="relative bg-muted overflow-hidden bg-[url(/jewlery.jpg)] bg-center bg-cover">
            
            <div className="bg-white/30 background-sepia backdrop-opacity-60">
                <div className="container mx-auto px-4 py-24 md:py-32">
                    <div className="max-w-4xl mx-auto text-center space-y-8 bg-accent/50 rounded-xl p-4 text-hf hover:scale-105 transition duration-100">
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-2  ">
                            Hand-made jewellery
                        </h1>
                        <p className="text-xl md:text-2xl max-w-2xl mx-auto">
                            by Paon Blanc
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                            <Button asChild size="lg" className="min-w-[200px] bg-hf hover:bg-hf/80">
                                <Link href="/search">
                                    Shop Now
                                </Link>
                            </Button>                            
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
}
