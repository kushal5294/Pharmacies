import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { Title } from "../shared/Title";
import { Link } from "react-router-dom";
import { phone, neutralBlue, darkBlue } from "../../utils/constants";
import { pharmacy } from "../../config/pharmacies";

export const FullAboutUs = () => {
  return (
    <section id="services" className="mb-13 mt-8">
      <Container className="space-y-10 md:space-y-12 -mt-4">
        <div className="p-6 rounded-xl text-center mx-auto space-y-4">
          <Title>
            A pharmacy that knows the people it serves.
          </Title>
        </div>

        <Container className="flex flex-col md:flex-row md:items-stretch gap-10 lg:gap-12 -mt-7">
          {/* Left side */}
          <div className="w-full md:w-1/3 flex">
            <div
              style={{ backgroundColor: neutralBlue }}
              className="brand-box-shadow text-white p-8 rounded-2xl flex-1 flex flex-col justify-center text-center md:text-left"
            >
              <h3 className="text-2xl font-bold mb-4">Our Mission Statement</h3>
              <p className="text-lg leading-relaxed">
                We want pharmacy care to feel personal. That means taking time
                to listen, answer questions, and help you feel confident about
                the medicines you take.
              </p>
            </div>
          </div>

          {/* Right side */}
          <div className="w-full md:w-2/3 flex flex-col space-y-6 text-center md:text-left">
            <Title>About {pharmacy.name}</Title>

            <div className="space-y-4">
              <Paragraph>
                {pharmacy.name} was built to give people in {pharmacy.city} a
                more personal option for their prescriptions. We help with
                refills, transfers, delivery, and the questions that come up
                when you are managing your medications.
              </Paragraph>

              <Paragraph>
                Our team takes the time to listen before offering an answer. If
                something about a medication is unclear, we’ll explain it in
                plain language and help you figure out the next step.
              </Paragraph>

              <Paragraph>
                Your prescriptions are part of your daily routine. We keep your
                schedule and preferences in mind when we help you manage them.
              </Paragraph>
            </div>
          </div>
        </Container>

        <div className="text-center mx-auto space-y-4 max-w-2xl pt-0 md:pt-5">
          <div className="brand-box-shadow bg-gray-200 border border-[#175a81] p-6 rounded-xl">
            <Paragraph>
              Want to learn more about {pharmacy.name}? Call us at{" "}
              <a
                href={`tel:${phone}`}
                style={{ color: darkBlue }}
                className="font-semibold hover:underline"
              >
                {phone}
              </a>{" "}
              or{" "}
              <Link
                to="/contact-us"
                style={{ color: darkBlue }}
                className="font-semibold hover:underline"
              >
                send us a message
              </Link>{" "}
              online.
            </Paragraph>
          </div>
        </div>
      </Container>
    </section>
  );
};
