import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { Title } from "../shared/Title";
import { phone } from "../../utils/constants";
import { Link } from "react-router-dom";
import { darkBlue } from "../../utils/constants";

export const Vitamins = () => {
  return (
    <section id="services" className="vitamins-section mb-13 mt-15">
      <Container className="space-y-10 md:space-y-12 -mt-4">
        <Container className="flex flex-col lg:flex-row gap-10 lg:gap-12">
          <div className="w-full lg:w-2/3 flex flex-col space-y-6 text-center md:text-left">
            <Title> We stock a variety of vitamins and supplements. </Title>

            <div className="space-y-4">
              <Paragraph>
                Looking for a vitamin or supplement? We carry products for
                common needs. If you are comparing options, ask us about the
                ingredients, directions, or how a product may fit with your
                current medications.
              </Paragraph>

              <Paragraph>
                Not sure what to choose? Call us at{" "}
                <a
                  style={{ color: darkBlue }}
                  className="font-semibold hover:underline"
                  href={`tel:${phone}`}
                >
                  <strong>{phone}</strong>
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
          <div className="w-full lg:w-1/3 hidden lg:block">
            <img
              src="https://miro.medium.com/v2/resize:fit:1400/1*mTQ4JckiEYeWyYJyTJmNnw.jpeg"
              alt="Assortment of vitamins and supplements."
              className="brand-box-shadow w-full h-full object-cover rounded-2xl object-[-10px_center]"
              // adjust the var above.
            />
          </div>
        </Container>
      </Container>
    </section>
  );
};
