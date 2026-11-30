import { Grid, Text } from "@chakra-ui/react";

import { SectionContainer } from "@/components/section-container";
import { SectionHeader } from "@/components/section-header";
import { EXPERTISE_COLLECTION } from "@/constants/expertise";

export const Expertise = () => {
  return (
    <SectionContainer id="expertise">
      <Grid
        fontFamily="DOS"
        fontSize="md"
        gap="4"
        justifySelf="flex-end"
        templateColumns="repeat(2, 1fr)"
      >
        {EXPERTISE_COLLECTION.map((tech) => (
          <Text key={tech} textAlign="right">
            {tech}
          </Text>
        ))}
      </Grid>
      <SectionHeader align="left" title="expertise" />
    </SectionContainer>
  );
};
