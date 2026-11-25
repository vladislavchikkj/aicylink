import { Button, Container } from "./ui";

export function Contact() {
  return (
    <section id="contact" className="bg-ink py-16 text-white">
      <Container>
        <h2 className="text-4xl font-semibold tracking-tight">Talk to AicyLink</h2>
        <p className="mt-3 max-w-xl text-lg text-white/75">Contact our team about investing in the company or commissioning a payments or authentication integration.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button href="/contact?topic=investors" variant="inverted">Investor inquiries</Button>
          <Button href="/contact?topic=integrations" variant="ghost">Integration projects</Button>
        </div>
      </Container>
    </section>
  );
}
