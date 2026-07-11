import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-24">
      <Container className="text-center">
        <p className="font-heading text-7xl font-extrabold gradient-text md:text-8xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-bold text-foreground md:text-3xl">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-foreground-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
          get you back on track.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="outline">
            Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}
