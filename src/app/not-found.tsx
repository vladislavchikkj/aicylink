import { LogoMark } from "@/components/logo";
import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <Container className="relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <LogoMark className="h-14 w-auto text-ink" />
        <p className="mt-10 font-mono text-sm font-semibold text-accent">Error 404</p>
        <h1 className="brand-page-title">Page not found</h1>
        <p className="mt-4 max-w-md text-lg text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-10 flex gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}
