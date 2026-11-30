import { HStack, Image, Link } from "@chakra-ui/react";
import { useTheme } from "next-themes";

import { SOCIAL_LINK_COLLECTION } from "@/constants/social-link";

export const Footer = () => {
  const { resolvedTheme } = useTheme();
  const isDarkMode = resolvedTheme === "dark";

  return (
    <HStack as="footer" gap="4" justify="right" py="4" w="100%">
      {SOCIAL_LINK_COLLECTION.map(({ href, label, src }) => (
        <Link
          _hover={{ opacity: 0.65 }}
          aria-label={`Visit ${label}`}
          href={href}
          key={label}
          rel="noopener noreferrer"
          target="_blank"
          transition="opacity 0.2s"
        >
          <Image
            alt=""
            aria-hidden="true"
            filter={isDarkMode ? "brightness(0) invert(1)" : "none"}
            height="32px"
            src={src}
            width="32px"
          />
        </Link>
      ))}
    </HStack>
  );
};
