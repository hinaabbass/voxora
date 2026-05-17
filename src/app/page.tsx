"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Home() {
  return <Button onClick={() => toast.success("heello")}>Click me!</Button>;
}
