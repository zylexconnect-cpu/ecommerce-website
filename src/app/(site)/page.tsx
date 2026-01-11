import Home from "@/components/Home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zylex 360 | Online Store",
  description: "Welcome to Zylex 360 - Your Premium Online Shopping Destination",
  // other metadata
};

export default function HomePage() {
  return (
    <>
      <Home />
    </>
  );
}
