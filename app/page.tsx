import Hero from "@/components/Hero";
import Stack from "@/components/Stack";
import { Audience, Footer, Rules, Videos } from "@/components/Sections";

export default function Page() {
  return (
    <main>
      <Hero />
      <Stack />
      <Videos />
      <Audience />
      <Rules />
      <Footer />
    </main>
  );
}
