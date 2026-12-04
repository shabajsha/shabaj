import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="py-28 sm:py-40">
      <p className="label text-accent">404</p>
      <h1 className="mt-4 font-serif text-[clamp(2.6rem,6vw,4.25rem)] leading-[1.05] tracking-[-0.02em]">
        Nothing at this address.
      </h1>
      <p className="mt-5 max-w-md text-ink-soft">The page may have moved, or the link may be mistyped.</p>
      <ArrowLink href="/" className="mt-10 font-medium">
        Back to the home page
      </ArrowLink>
    </Container>
  );
}
