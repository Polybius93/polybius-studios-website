import { Grid, Text } from "@chakra-ui/react";

import { SectionContainer } from "@/components/section-container";
import { SectionHeader } from "@/components/section-header";
import { EXPERTISE_COLLECTION } from "@/constants/expertise";

export const Expertise = () => {
  return (
    <SectionContainer id="expertise">
      <Grid
        columnGap="8"
        fontFamily="DOS"
        fontSize="md"
        justifySelf="flex-end"
        rowGap="2"
        templateColumns="repeat(3, 1fr)"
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
