import { Buttons } from "@/sections/buttons";
import { Profile } from "@/sections/profile";
import { Switch } from "@/sections/switch";
import { SocialLinks } from "@/sections/socialLinks";
import { Footer } from "@/sections/footer";

export default function Home() {
  return (
    <main className="w-screen p-6 md:w-147">
      <Profile />
      <Switch />
      <Buttons />
      <SocialLinks />
      <Footer />
    </main>
  );
}
