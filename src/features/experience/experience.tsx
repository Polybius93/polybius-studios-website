import { VStack } from "@chakra-ui/react";

import { SectionContainer } from "@/components/section-container";
import { SectionHeader } from "@/components/section-header";
import { EXPERIENCE_COLLECTION } from "@/constants/experience";

import { Job } from "./components/job";

export const Experience = () => {
  return (
    <SectionContainer id="experience">
      <SectionHeader align="right" title="experience" />
      <VStack align="flex-start" gap="8" w="100%">
        {EXPERIENCE_COLLECTION.map((experience) => (
          <Job
            company={experience.company}
            date={experience.date}
            description={experience.description}
            key={experience.company + experience.title + experience.description}
            title={experience.title}
          />
        ))}
      </VStack>
    </SectionContainer>
  );
};
