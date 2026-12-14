import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <h1 className="page-title">Contact</h1>

      <section className="tile contact-tile reveal">
        <p>
          The best way to reach me is by email — I read everything, even if
          I&apos;m slow sometimes.
        </p>
        <a className="button" href="mailto:danielbastos.work@gmail.com">
          danielbastos.work@gmail.com
        </a>
        <p className="socials">
          <a href="https://github.com/danielbbastos">GitHub</a>
          <a href="https://www.linkedin.com/in/daniel-bbastos/">LinkedIn</a>
        </p>
      </section>
    </>
  );
}
