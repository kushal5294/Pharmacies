import { HeartHandshake, MessageCircle, ShieldCheck, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { Title } from "../shared/Title";
import { pharmacy } from "../../config/pharmacies";
import { phone } from "../../utils/constants";

const values = [
  {
    icon: <HeartHandshake aria-hidden="true" className="h-8 w-8" />,
    title: "Personal attention",
    description:
      "We take time to listen and learn what matters to you before we suggest a next step.",
  },
  {
    icon: <MessageCircle aria-hidden="true" className="h-8 w-8" />,
    title: "Clear answers",
    description:
      "When something about a medication is unclear, we explain it in plain language.",
  },
  {
    icon: <ShieldCheck aria-hidden="true" className="h-8 w-8" />,
    title: "Care you can count on",
    description:
      "We keep your prescriptions, schedule, and preferences in mind as we help you manage them.",
  },
];

export const FullAboutUs = () => {
  return (
    <main className="mb-16 mt-12">
      <Container className="space-y-12 md:space-y-16">
        <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="space-y-6 text-center lg:text-left">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#f74d4d]">
              Your local pharmacy team
            </p>
            <Title>A pharmacy that knows the people it serves.</Title>
            <Paragraph>
              {pharmacy.name} was built to give people in {pharmacy.city} a more
              personal option for their prescriptions. We help with refills,
              transfers, delivery, and the questions that come up when you are
              managing your medications.
            </Paragraph>
            <Link
              to="/contact-us"
              className="brand-action inline-flex items-center gap-2 rounded-full border border-[#175a81] bg-[#175a81] px-6 py-3 font-bold text-white transition-colors duration-200"
            >
              Meet our team
              <UsersRound aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="brand-box-shadow relative overflow-hidden rounded-3xl border border-[#175a81]/25 bg-[#f7f6f2]/70 p-7 sm:p-9">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#f74d4d]/15 blur-2xl" />
            <div className="absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-[#175a81]/15 blur-2xl" />
            <div className="relative space-y-5">
              <div className="flex items-center gap-3 text-[#175a81]">
                <UsersRound aria-hidden="true" className="h-8 w-8" />
                <span className="text-lg font-bold">Our mission</span>
              </div>
              <p className="text-2xl font-semibold leading-relaxed text-heading-2 sm:text-3xl">
                We want pharmacy care to feel personal.
              </p>
              <p className="text-base leading-7 text-heading-3 sm:text-lg">
                That means taking time to listen, answer questions, and help you
                feel confident about the medicines you take.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-7">
          <div className="mx-auto max-w-3xl space-y-3 text-center">
            <Title>What you can expect from us</Title>
            <Paragraph>
              Your prescriptions are part of your daily routine. We are here to
              make the pharmacy side feel a little easier and more familiar.
            </Paragraph>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="brand-box-shadow rounded-3xl border border-box-border bg-box-bg p-6"
              >
                <div className="mb-5 text-[#175a81]">{value.icon}</div>
                <h2 className="text-lg font-bold text-heading-2">{value.title}</h2>
                <Paragraph className="mt-3 text-base">{value.description}</Paragraph>
              </article>
            ))}
          </div>
        </section>

        <section className="brand-box-shadow rounded-3xl border border-[#175a81]/30 bg-[#f7f6f2]/70 p-7 text-center sm:p-10">
          <div className="mx-auto max-w-3xl space-y-4">
            <Title>Have a question for our pharmacy?</Title>
            <Paragraph>
              Call us at {phone} or send us a message and our team will help you
              figure out the next step.
            </Paragraph>
            <Link
              to="/contact-us"
              className="brand-action inline-flex items-center gap-2 rounded-full border border-[#175a81] bg-[#175a81] px-6 py-3 font-bold text-white transition-colors duration-200"
            >
              Contact {pharmacy.name}
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </Container>
    </main>
  );
};
