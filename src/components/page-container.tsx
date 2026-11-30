import { VStack } from "@chakra-ui/react";
import { Fragment } from "react/jsx-runtime";

import { CodeBackdrop } from "./code-backdrop";
import { GradientBorder } from "./gradient-border";

export const PageContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <Fragment>
      <CodeBackdrop variant="large" />
      <CodeBackdrop variant="medium" />
      <CodeBackdrop variant="small" />
      <VStack gap="8" p="8" position="relative" w="100%" zIndex="1">
        <GradientBorder />
        {children}
      </VStack>
    </Fragment>
  );
};
