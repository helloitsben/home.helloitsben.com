import type { Route } from "./+types/home";
import { About } from "~/sections/about";
import { Contact } from "~/sections/contact";
import { Hobby } from "~/sections/hobby";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Hello, it's Ben!" },
    { name: "description", content: "Welcome to my little home on the web." },
  ];
}

export default function Home() {
  return (
    <>
      <About />
      <Hobby />
      <Contact />
    </>
  );
} 
