import { Github } from "@/components/GitHub";
import { Instagram } from "@/components/Instagram";
import { Linkedin } from "@/components/Linkedin";
import { Youtube } from "@/components/Youtube";
export function SocialLinks() {
  return (
    <div className="flex gap-4 items-center justify-center">
      <Github className="cursor-pointer" />
      <Instagram className="cursor-pointer" />
      <Youtube className="cursor-pointer" />
      <Linkedin className="cursor-pointer" />
    </div>
  );
}
