import { Image, Text, VStack } from "@chakra-ui/react";

import { SectionContainer } from "@/components/section-container";
import { SectionHeader } from "@/components/section-header";
import { ABOUT_CONTENT_PARAGRAPH_COLLECTION } from "@/constants/about-content";

export const About = () => {
  return (
    <SectionContainer id="about">
      <VStack align="flex-end" gap="8" w="100%">
        {ABOUT_CONTENT_PARAGRAPH_COLLECTION.map((paragraph) => (
          <Text
            fontSize="sm"
            key={paragraph.id}
            textAlign="right"
            w={{ base: "100%", md: "75%" }}
            whiteSpace="pre-line"
          >
            {paragraph.text}
          </Text>
        ))}
      </VStack>
      <VStack align="flex-end" gap="8" w="100%">
        <Image alt="portrait" maxW="400px" src="/image.PNG" w="100%" />
        <SectionHeader align="left" title="about" />
      </VStack>
    </SectionContainer>
  );
};
