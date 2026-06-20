import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { AwardsEducation } from "@/components/AwardsEducation";
import { Contact } from "@/components/Contact";
// Floating chat assistant is hidden for now — the hero terminal handles asking.
// Re-enable by uncommenting this import and <ChatAssistant /> below.
// import { ChatAssistant } from "@/components/ChatAssistant";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <AwardsEducation />
      <Contact />
      {/* <ChatAssistant /> */}
    </>
  );
}
