import { FC } from "react";
import { Container } from "../shared/Container";
import { Title } from "../shared/Title";
import { Paragraph } from "../shared/Paragraph";
import { darkBlue } from "../../utils/constants";
import { resourceLinksData } from "../../utils/full-services-data";

export const ResourceLinks: FC = () => {
  return (
    <Container>
      <div className=" p-6 rounded-xl text-center mx-auto space-y-4 mt-5">
        <Title>Trusted medication resources</Title>
        <Paragraph>
          A short list of reliable places to learn more about medications and
          safe medication use.
        </Paragraph>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7 mb-11">
        {resourceLinksData.map(({ name, url }, index) => (
          <a
            key={index}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="brand-box-shadow flex items-center justify-between gap-4 border border-[#175a81] rounded-xl p-5 bg-transparent transition-colors duration-200 hover:bg-[#dbe5e8]"
          >
            <div className="min-w-0">
              <div
                style={{ color: darkBlue }}
                className="text-lg font-semibold text-gray-900 mb-1"
              >
                {name}
              </div>
              <div className="text-sm text-gray-500 truncate">{url}</div>
            </div>
            <img
              src="/assets/logos/link.svg"
              alt=""
              aria-hidden="true"
              className="w-6 h-6 flex-shrink-0"
              style={{
                filter:
                  "invert(14%) sepia(79%) saturate(3781%) hue-rotate(188deg) brightness(93%) contrast(82%)",
              }}
            />
          </a>
        ))}
      </div>
    </Container>
  );
};
