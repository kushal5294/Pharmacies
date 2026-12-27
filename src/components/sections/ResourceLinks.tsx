import { ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { Title } from "../shared/Title";
import { resourceLinksData } from "../../utils/full-services-data";

export const ResourceLinks = () => {
  return (
    <main className="mb-16 mt-12">
      <Container className="space-y-12 md:space-y-16">
        <section className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="space-y-5 text-center lg:text-left">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#f74d4d]">
              Reliable information, in one place
            </p>
            <Title>Trusted medication resources.</Title>
            <Paragraph>
              A short list of reliable places to learn more about medications,
              health conditions, and safe medication use. These links open in a
              new tab so you can come back to our site whenever you need us.
            </Paragraph>
          </div>

          <div className="brand-box-shadow relative overflow-hidden rounded-3xl border border-[#175a81]/25 bg-[#f7f6f2]/70 p-7 sm:p-9">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#175a81]/15 blur-2xl" />
            <div className="absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-[#f74d4d]/15 blur-2xl" />
            <div className="relative flex items-start gap-4">
              <BookOpen aria-hidden="true" className="mt-1 h-8 w-8 shrink-0 text-[#175a81]" />
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-heading-2">A good place to start</h2>
                <p className="leading-7 text-heading-3">
                  Use these resources to prepare for a conversation with your
                  pharmacist or prescriber. If you are unsure how information
                  applies to you, ask our team.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-7">
          <div className="mx-auto max-w-3xl space-y-3 text-center">
            <Title>Browse the resource library</Title>
            <Paragraph>
              Choose a resource below to learn more from an established health
              or medication information source.
            </Paragraph>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {resourceLinksData.map(({ name, url }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group brand-box-shadow relative flex min-w-0 items-start justify-between gap-4 rounded-3xl border border-box-border bg-box-bg p-5 pr-14 transition-colors duration-200 hover:bg-[#e6f1f5] sm:p-6 sm:pr-16"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-3 text-[#175a81]">
                    <ExternalLink aria-hidden="true" className="h-5 w-5 shrink-0" />
                    <h2 className="break-words text-base font-bold sm:text-lg">{name}</h2>
                  </div>
                  <p className="mt-2 break-all text-xs leading-5 text-heading-3 sm:text-sm">{url}</p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="absolute right-5 top-5 h-6 w-6 shrink-0 text-[#175a81] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:right-6 sm:top-6"
                />
              </a>
            ))}
          </div>
        </section>

        <section className="brand-box-shadow rounded-3xl border border-[#175a81]/30 bg-[#f7f6f2]/70 p-7 text-center sm:p-10">
          <div className="mx-auto max-w-3xl space-y-4">
            <Title>Want help making sense of something you read?</Title>
            <Paragraph>
              Online information can be useful, but it does not replace advice
              for your specific medication routine. Contact our pharmacy team
              if you have a question.
            </Paragraph>
            <Link
              to="/contact-us"
              className="brand-action inline-flex items-center gap-2 rounded-full border border-[#175a81] bg-[#175a81] px-6 py-3 font-bold text-white transition-colors duration-200"
            >
              Contact our team
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </Container>
    </main>
  );
};
