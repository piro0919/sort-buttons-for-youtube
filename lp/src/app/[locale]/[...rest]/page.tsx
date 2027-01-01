import { notFound } from "next/navigation";

/** Sends unknown paths to this locale's not-found page. */
export default function CatchAll(): never {
  notFound();
}
