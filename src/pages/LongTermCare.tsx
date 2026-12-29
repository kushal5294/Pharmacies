import { Helmet } from "react-helmet-async";
import { ArrowRight, BedDouble, ClipboardList, HeartPulse } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { Banner } from "../components/elements/Banner";
import { Container } from "../components/shared/Container";
import { Paragraph } from "../components/shared/Paragraph";
import { Title } from "../components/shared/Title";
import { pharmacy } from "../config/pharmacies";
import { phone } from "../utils/constants";

export const LongTermCare = () => {
  if (!pharmacy.offersLongTermCare) {
    return <Navigate to="/services" replace />;
  }

  return (
    <>
      <Helmet>
        <title>Long Term Care and Hospice Care - {pharmacy.name}</title>
        <meta
          name="description"
          content={`See how ${pharmacy.name} helps families manage medications at home and supports hospice care in ${pharmacy.city}, ${pharmacy.state}.`}
        />
      </Helmet>
      <Banner
        text={
          <>
            <span className="sm:hidden">Long Term Care</span>
            <span className="hidden sm:inline">
              Long Term Care and Hospice Care
            </span>
          </>
        }
      />

      <main className="page-without-mist mb-16 mt-12">
        <Container className="space-y-12 md:space-y-16">
          <section className="page-reveal grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="space-y-6 text-center lg:text-left">
              <p className="section-kicker">Long Term Care at Home</p>
              <Title>
                Support that helps care at home feel more manageable.
              </Title>
              <Paragraph>
                We understand the challenges caregivers face when a loved one
                is managing medications at home. Our pharmacy helps keep
                medication changes, delivery, and caregiver questions
                organized. If you are sorting through a new routine at home,
                call us and we will talk it through with you.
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
              <div className="relative flex min-h-64 flex-col items-center justify-center gap-5 text-center text-[#175a81]">
                <BedDouble
                  aria-hidden="true"
                  className="h-20 w-20"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-heading-2 text-xl font-bold">
                    Care at home
                  </p>
                  <p className="mt-2 text-heading-3">
                    Medication support for the people and routines that matter
                    most.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="long-term-section-divider" aria-hidden="true" />

          <section className="page-reveal page-reveal-delay-2 grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-4 text-center lg:text-left">
              <p className="section-kicker">Hospice Care</p>
              <Title>Medication support focused on comfort.</Title>
              <Paragraph className="mb-6">
                We provide hospice medication services to ensure a smooth
                transition from health maintenance medications to end of life
                medications for pain, anxiety, and depression. Our pharmacy is
                fully equipped to provide prepackaged medications utilized in
                hospice care for pain, anxiety, and to provide comfort.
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
            <div className="brand-box-shadow rounded-3xl border border-[#175a81]/25 bg-[#f7f6f2]/70 p-7 text-center sm:p-9">
              <HeartPulse
                aria-hidden="true"
                className="mx-auto h-14 w-14 text-[#175a81]"
                strokeWidth={1.5}
              />
              <p className="mt-5 text-lg font-bold text-heading-2">
                Clear medication support when it matters most.
              </p>
            </div>
          </section>

          <div className="long-term-section-divider" aria-hidden="true" />

          <section className="long-term-transition-section page-reveal page-reveal-delay-2 brand-box-shadow rounded-3xl border border-[#175a81]/25 bg-[#f7f6f2]/70 p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-14">
              <div className="space-y-4">
                <p className="section-kicker">A smoother move home</p>
                <div className="flex items-center gap-3 text-[#175a81]">
                  <ClipboardList aria-hidden="true" className="h-8 w-8" />
                  <span className="text-heading-2 text-xl font-bold">
                    Transitioning of Care
                  </span>
                </div>
                <p className="text-lg font-semibold leading-8 text-heading-2">
                  From hospital, rehab, or assisted living back to home, we help
                  keep the medication transition organized.
                </p>
              </div>
              <p className="text-lg leading-8 text-heading-2">
                Coming home from a hospital, rehab, or assisted living often
                means managing new medications and instructions. Our team works
                with the individual&apos;s medical providers to make sure
                prescriptions are correct and nothing is missed. Caregivers can
                also count on clear guidance about each medication, help with
                billing, and coordination that keeps delivery from being
                delayed. If someone in your family is preparing to come home,
                call us before the transition so we can help make the pharmacy
                side easier.
              </p>
            </div>
          </section>
        </Container>
      </main>
    </>
  );
};
