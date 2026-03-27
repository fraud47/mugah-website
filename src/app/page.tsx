import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Portfolio } from "@/components/sections/portfolio";
import { Shorts } from "@/components/sections/shorts";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <article className="flex-grow">
        <Hero />
        <Services />
        <Portfolio />
        <Shorts />
        <Contact />
      </article>
      <Footer />
    </main>
  );
}

