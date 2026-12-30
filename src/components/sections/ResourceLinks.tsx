import { ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { Title } from "../shared/Title";
import { darkBlue } from "../../utils/constants";
import { resourceLinksData } from "../../utils/full-services-data";
import { CardDecoration } from "../elements/CardDecoration";

export const ResourceLinks = () => {
  return (
    <main className="page-without-mist mb-16 mt-12">
      <Container className="space-y-12 md:space-y-16">
        <section className="page-reveal pb-2">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3 text-[#175a81]">
              <BookOpen aria-hidden="true" className="h-7 w-7" />
              <p className="section-kicker">Medication reference desk</p>
            </div>
            <Title>Reliable medication information.</Title>
            <Paragraph>
              These are places we trust for information about medications,
              health conditions, and safe medication use.
            </Paragraph>
          </div>
        </section>

        <section className="page-reveal page-reveal-delay-1 space-y-5">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-bold text-heading-2">Medication resources</h2>
            <span className="text-sm font-semibold text-heading-3">{resourceLinksData.length} references</span>
          </div>
          <div className="stagger-children grid grid-cols-1 gap-6 md:grid-cols-2">
            {resourceLinksData.map(({ name, url }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-link-card brand-card-accent card-hover card-reveal-up brand-box-shadow flex min-w-0 items-center justify-between gap-4 rounded-xl border border-[#175a81] bg-transparent p-5 transition-colors duration-200"
              >
                <CardDecoration />
                <div className="min-w-0">
                  <div
                    style={{ color: darkBlue }}
                    className="break-words text-lg font-semibold"
                  >
                    {name}
                  </div>
                  <div className="mt-1 break-all text-sm leading-5 text-gray-500">{url}</div>
                </div>
                <img
                  src="/assets/logos/link.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-6 w-6 flex-shrink-0"
                  style={{
                    filter:
                      "invert(14%) sepia(79%) saturate(3781%) hue-rotate(188deg) brightness(93%) contrast(82%)",
                  }}
                />
              </a>
            ))}
          </div>
        </section>

        <section className="page-reveal page-reveal-delay-2 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#175a81]/25 bg-[#f7f6f2]/60 p-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-xl font-bold text-heading-2">Have a question about something you read?</h2>
            <p className="mt-1 text-heading-3">If something raises a question, bring it to us.</p>
          </div>
          <Link
            to="/contact-us"
            className="brand-action inline-flex shrink-0 items-center gap-2 rounded-full border border-[#175a81] bg-[#175a81] px-6 py-3 font-bold text-white transition-colors duration-200"
          >
            Talk with a pharmacist
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </section>
      </Container>
    </main>
  );
};
