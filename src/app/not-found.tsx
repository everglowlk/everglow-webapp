import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowRight } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="Page not" accent="found." intro="The page you’re looking for doesn’t exist or has moved.">
      <Link href="/" className="btn btn--primary">
        Back to home <ArrowRight />
      </Link>
    </PageHero>
  );
}
