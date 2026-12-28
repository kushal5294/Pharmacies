import { Helmet } from "react-helmet-async";
import {
  ArrowRight,
  ClipboardList,
  Clock3,
  Home,
  HeartHandshake,
  PackageCheck,
  Pill,
  Truck,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Banner } from "../components/elements/Banner";
import { Container } from "../components/shared/Container";
import { Paragraph } from "../components/shared/Paragraph";
import { Title } from "../components/shared/Title";
import { pharmacy } from "../config/pharmacies";
import { phone } from "../utils/constants";
import { Navigate } from "react-router-dom";
import { CardDecoration } from "../components/elements/CardDecoration";

const supportAreas = [
  {
    icon: <PackageCheck aria-hidden="true" className="h-8 w-8" />,
    title: "Organized medication packaging",
    description:
      "Ask about multi-dose packaging that groups medications by date and time, making each dose easier to identify and manage.",
  },
  {
    icon: <Truck aria-hidden="true" className="h-8 w-8" />,
    title: "Coordinated delivery",
    description:
      "We can help coordinate delivery so prescriptions arrive in a predictable, organized way for your facility or household.",
  },
  {
    icon: <ClipboardList aria-hidden="true" className="h-8 w-8" />,
    title: "Medication coordination",
    description:
      "Our team can help keep refills, prescription changes, and pharmacy questions moving between caregivers, residents, and prescribers.",
  },
  {
    icon: <Clock3 aria-hidden="true" className="h-8 w-8" />,
    title: "A responsive local team",
    description:
      "When a question comes up, you can reach a local pharmacy team that knows your account and can help you find the next step.",
  },
];

const careSettings = [
  {
    icon: <Home aria-hidden="true" className="h-6 w-6" />,
    title: "Assisted living",
    description: "Support for medication routines across residents and caregivers.",
  },
  {
    icon: <UsersRound aria-hidden="true" className="h-6 w-6" />,
    title: "Group homes",
    description: "A simpler way to organize recurring prescriptions and deliveries.",
  },
  {
    icon: <Pill aria-hidden="true" className="h-6 w-6" />,
    title: "Memory care",
    description: "Clear packaging and dependable coordination for daily medication needs.",
  },
  {
    icon: <HeartHandshake aria-hidden="true" className="h-6 w-6" />,
    title: "Family caregivers",
    description: "Practical help when you are managing medications for someone you love.",
  },
];

export const LongTermCare = () => {
  if (!pharmacy.offersLongTermCare) {
    return <Navigate to="/services" replace />;
  }

  return (
    <>
      <Helmet>
        <title>Long-Term Care Services - {pharmacy.name}</title>
        <meta
          name="description"
          content={`Learn how ${pharmacy.name} can support long-term care residents, facilities, and family caregivers in ${pharmacy.city}, ${pharmacy.state}.`}
        />
      </Helmet>
      <Banner text="Long-Term Care" />

      <main className="page-without-mist mb-16 mt-12">
        <Container className="space-y-12 md:space-y-16">
          <section className="page-reveal grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="space-y-6 text-center lg:text-left">
              <p className="section-kicker">
                Support for residents, caregivers, and facilities
              </p>
              <Title>Medication support that makes daily care easier.</Title>
              <Paragraph>
                Managing medications for a resident or a whole care setting can
                take a lot of coordination. {pharmacy.name} can help bring the
                packaging, refills, delivery, and communication into one local
                pharmacy relationship.
              </Paragraph>
              <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                <Link
                  to="/contact-us"
                  className="brand-action inline-flex items-center gap-2 rounded-full border border-[#175a81] bg-[#175a81] px-6 py-3 font-bold text-white transition-colors duration-200"
                >
                  Talk with our team
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${phone}`}
                  className="inline-flex items-center rounded-full border border-[#175a81] px-6 py-3 font-bold text-[#175a81] transition-colors duration-200 hover:bg-[#e6f1f5]"
                >
                  Call {phone}
                </a>
              </div>
            </div>

            <div className="card-reveal-right brand-box-shadow relative hidden overflow-hidden rounded-3xl border border-[#175a81]/25 bg-[#f7f6f2]/70 p-6 sm:p-8 lg:block">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#f74d4d]/15 blur-2xl" />
              <div className="absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-[#175a81]/15 blur-2xl" />
              <div className="relative space-y-5">
                <div className="flex items-center gap-3 text-[#175a81]">
                  <div>
                    <ClipboardList aria-hidden="true" className="h-7 w-7" />
                  </div>
                  <span className="text-heading-2 text-lg font-bold">A simpler care routine</span>
                </div>
                <div className="space-y-3">
                  {[
                    "Keep medication information organized",
                    "Make each dose easier to identify",
                    "Have a local team to call when plans change",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3 text-heading-2">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#f74d4d]" />
                      <span className="text-base font-semibold sm:text-lg">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="page-reveal page-reveal-delay-1 space-y-7">
            <div className="mx-auto max-w-3xl space-y-3 text-center">
              <Title>What we can help with</Title>
              <Paragraph className="hidden lg:block">
                Every care setting has its own routine. We will learn what your
                residents, clients, or family member need and explain the
                options that fit.
              </Paragraph>
            </div>
            <div className="stagger-children grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {supportAreas.map((area) => (
                <article
                  key={area.title}
                  className="brand-card-accent icon-hover-card card-reveal-up brand-box-shadow rounded-3xl border border-box-border bg-box-bg p-5 sm:p-6"
                >
                  <CardDecoration showPills={false} />
                  <div className="mb-5 inline-flex text-[#175a81]">
                    {area.icon}
                  </div>
                  <h2 className="text-lg font-bold text-heading-2">{area.title}</h2>
                  <Paragraph className="mt-3 text-base">{area.description}</Paragraph>
                </article>
              ))}
            </div>
          </section>

          <section className="page-reveal page-reveal-delay-1 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div className="space-y-4">
              <p className="section-kicker">
                Built around real routines
              </p>
              <Title>Who we work with</Title>
              <Paragraph className="hidden lg:block">
                Whether you are coordinating care for one person or supporting
                a larger setting, our goal is the same: make the medication
                routine clearer and easier to keep up with.
              </Paragraph>
            </div>
            <div className="stagger-children grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {careSettings.map((setting) => (
                <div
                  key={setting.title}
                  className="icon-hover-card card-reveal-right flex items-start gap-3"
                >
                  <div className="shrink-0 pt-0.5 text-[#175a81]">
                    {setting.icon}
                  </div>
                  <div>
                    <h2 className="font-bold text-heading-2">{setting.title}</h2>
                    <p className="mt-1 text-sm leading-6 text-heading-3">
                      {setting.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="page-reveal page-reveal-delay-2 brand-box-shadow rounded-3xl border border-[#175a81]/30 bg-[#f7f6f2]/70 p-7 text-center sm:p-10">
            <div className="mx-auto max-w-3xl space-y-4">
              <Title>Let’s talk about your care routine.</Title>
              <Paragraph>
                Tell us a little about the resident, facility, or household you
                are supporting. We can answer questions about packaging,
                delivery, refills, and getting started with our pharmacy.
              </Paragraph>
              <Link
                to="/contact-us"
                className="brand-action inline-flex items-center gap-2 rounded-full border border-[#175a81] bg-[#175a81] px-6 py-3 font-bold text-white transition-colors duration-200"
              >
                Contact {pharmacy.name}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </Container>
      </main>
    </>
  );
};
