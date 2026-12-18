import { Journey } from "@/components/river/Journey";
import { preload } from "react-dom";

export default function HomePage() {
  preload("/river/bay.webp",{as:"image",fetchPriority:"high",crossOrigin:"anonymous"});
  return <Journey />;
}
