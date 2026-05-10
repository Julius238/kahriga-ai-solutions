import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import WhyMe from "@/components/WhyMe";
import Contact from "@/components/Contact";
import PageLoader from "@/components/anim/PageLoader";

export default function Page() {
  return (
    <>
      <PageLoader />
      <main id="main-content" className="relative overflow-hidden">
        <Hero />
        <About />
        <Services />
        <Process />
        <WhyMe />
        <Contact />
      </main>
    </>
  );
}
