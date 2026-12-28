import {
  ArrowRight,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { Title } from "../shared/Title";
import { pharmacy } from "../../config/pharmacies";
import { phone } from "../../utils/constants";

const commitments = [
  {
    icon: <HeartHandshake aria-hidden="true" className="h-6 w-6" />,
    title: "We listen first",
    description:
      "We take time to understand your questions and your routine before offering an answer.",
  },
  {
    icon: <MessageCircle aria-hidden="true" className="h-6 w-6" />,
    title: "We keep things clear",
    description:
      "If something about a medication is unclear, we explain it in plain language.",
  },
  {
    icon: <ShieldCheck aria-hidden="true" className="h-6 w-6" />,
    title: "We stay familiar",
    description:
      "We keep your prescriptions, schedule, and preferences in mind as we help manage them.",
  },
];

export const FullAboutUs = () => {
  return (
    <main className="page-without-mist mb-16 mt-12">
      <Container className="space-y-14 md:space-y-20">
        <section className="page-reveal space-y-5 text-center">
          <p className="section-kicker">A more personal pharmacy experience</p>
          <Title>A pharmacy that knows the people it serves.</Title>
          <Paragraph className="mx-auto max-w-3xl">
            {pharmacy.name} was built to give people in {pharmacy.city} a more
            personal option for their prescriptions. We help with refills,
            transfers, delivery, and the questions that come up when you are
            managing your medications.
          </Paragraph>
        </section>

        <section className="page-reveal page-reveal-delay-1 grid overflow-hidden rounded-3xl border border-[#175a81]/30 shadow-[0_16px_34px_rgba(23,90,129,0.12)] lg:grid-cols-[0.8fr_1.2fr]">
          <div className="bg-[#175a81] p-8 text-white sm:p-10 lg:p-12">
            <p className="mb-10 text-sm font-bold uppercase tracking-[0.18em] text-[#d9edf5]">
              Our mission
            </p>
            <p className="text-3xl font-semibold leading-tight sm:text-4xl">
              We want pharmacy care to feel personal.
            </p>
            <div className="mt-8 h-1 w-16 rounded-full bg-[#f74d4d]" />
          </div>
          <div className="flex flex-col justify-center bg-[#f7f6f2]/75 p-8 sm:p-10 lg:p-12">
            <Paragraph>
              That means taking time to listen, answer questions, and help you
              feel confident about the medicines you take.
            </Paragraph>
            <Paragraph className="mt-5 hidden lg:block">
              Your prescriptions are part of your daily routine. Our job is to
              make the pharmacy side feel easier, more familiar, and less
              stressful.
            </Paragraph>
          </div>
        </section>

        <section className="page-reveal page-reveal-delay-1 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-16">
          <div className="space-y-4">
            <p className="section-kicker">How we show up</p>
            <Title>Small things make a difference.</Title>
            <Paragraph className="hidden lg:block">
              Good pharmacy care is not only about getting a prescription
              filled. It is also about having someone available when you need an
              explanation or a little help sorting out what comes next.
            </Paragraph>
          </div>
          <div className="stagger-children space-y-2">
            {commitments.map((commitment, index) => (
              <div
                key={commitment.title}
                className="commitment-row card-hover card-reveal-left flex gap-5 py-6"
              >
                <span className="pt-1 text-sm font-bold text-[#f74d4d]">
                  0{index + 1}
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-3 text-[#175a81]">
                    {commitment.icon}
                    <h2 className="font-bold text-heading-2">
                      {commitment.title}
                    </h2>
                  </div>
                  <p className="mt-2 leading-7 text-heading-3">
                    {commitment.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="page-reveal page-reveal-delay-2 -mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#175a81]/25 bg-[#f7f6f2]/60 p-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-xl font-bold text-heading-2">
              Have a question for our pharmacy?
            </h2>
            <p className="mt-1 text-heading-3">
              Call{" "}
              <a
                href={`tel:${phone}`}
                className="font-bold text-[#175a81] hover:underline"
              >
                {phone}
              </a>{" "}
              or send us a message.
            </p>
          </div>
          <Link
            to="/contact-us"
            className="brand-action inline-flex shrink-0 items-center gap-2 rounded-full border border-[#175a81] bg-[#175a81] px-6 py-3 font-bold text-white transition-colors duration-200"
          >
            Contact {pharmacy.name}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </section>
      </Container>
    </main>
  );
};
