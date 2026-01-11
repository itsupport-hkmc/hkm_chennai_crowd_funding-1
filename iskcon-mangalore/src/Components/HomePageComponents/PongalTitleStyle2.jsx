// PongalTitleStyle2.jsx
import React from "react";
import { Box, Flex, Text, Icon } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
import { FaSun } from "react-icons/fa";

const NAVY = "#082032";
const GOLD = "#FFD700";
const HARVEST_ORANGE = "#E63946";

// --- ANIMATIONS ---
const shine = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const sway = keyframes`
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(5deg); }
`;

const PongalTitleStyle2 = ({ title, highlight, mb = 6 }) => {
  return (
    <Box position="relative" textAlign="center" mb={mb} mt={8}>
      {/* Background Rotating Sun (Behind Text) */}
      <Box
        position="absolute"
        top="50%"
        left="50%"
        transform="translate(-50%, -50%)"
        zIndex={0}
        opacity={0.15}
      >
        <Icon
          as={FaSun}
          color={GOLD}
          w="120px"
          h="120px"
          animation={`${shine} 20s linear infinite`}
        />
      </Box>

      {/* Main Content */}
      <Flex
        justify="center"
        align="center"
        position="relative"
        zIndex={1}
        gap={2}
      >
        <Text
          fontSize={["3xl", "3xl"]}
          fontWeight="800"
          color={NAVY}
          lineHeight="1.2"
        >
          {title}{" "}
          <Text as="span" color={HARVEST_ORANGE}>
            {highlight}
          </Text>
        </Text>
      </Flex>
    </Box>
  );
};

export default PongalTitleStyle2;
