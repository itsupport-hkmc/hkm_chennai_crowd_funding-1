import React from "react";
import { Box, Flex, Text, Image } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
// --- YOUR IMAGE ASSETS (Replace with your actual URLs) ---
// Using the pot URL you shared earlier
const PONGAL_POT_SRC =
  "https://pub-b9635d65c1914c4f902ad5cc420a61eb.r2.dev/cdn_files/jfkajf%20(6)%20(1).png";
// Sugarcane Placeholder (Replace with your uploaded image)
const SUGARCANE_SRC =
  "https://pub-b9635d65c1914c4f902ad5cc420a61eb.r2.dev/cdn_files/jfkajf%20(2)%20(1).png";

// --- ANIMATIONS ---
const spinSlow = keyframes`
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
`;

const swayLeft = keyframes`
  0%, 100% { transform: rotate(-10deg); }
  50% { transform: rotate(-5deg); }
`;

const swayRight = keyframes`
  0%, 100% { transform: scaleX(-1) rotate(-10deg); }
  50% { transform: scaleX(-1) rotate(-5deg); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`;

// --- THEME COLORS ---
const NAVY = "#082032";
const GOLD_GRADIENT = "linear(to-r, #FFD700, #FF8C00)"; // Gold to Orange

const PongalGrandTitle = ({ title, highlight, mb = 6 }) => {
  return (
    <Box position="relative" w="full" textAlign="center" mb={mb} px={2}>
      {/* 2. MAIN COMPOSITION CONTAINER */}
      <Flex justify="center" align="flex-end" position="relative" zIndex={1}>
        {/* --- LEFT SUGARCANE --- */}
        <Image
          src={SUGARCANE_SRC}
          alt="Sugarcane"
          w={["40px", "60px"]}
          transformOrigin="bottom center"
          animation={`${swayLeft} 4s ease-in-out infinite`}
          mr={[-2, -4]}
          mb={-2}
          filter="drop-shadow(2px 4px 6px rgba(0,0,0,0.1))"
        />

        {/* --- CENTER TEXT BLOCK --- */}
        <Box position="relative">
          <Text
            fontSize={["3xl", "4xl", "5xl"]} // Responsive sizes
            fontWeight="900"
            color={NAVY}
            lineHeight="1.1"
            letterSpacing="-1px"
            fontFamily="'Poppins', sans-serif"
            textShadow="0px 2px 0px white" // White outline effect for readability
          >
            {title} {/* THE HIGHLIGHT (Gold Gradient Text) */}
            <Text
              as="span"
              color="#E63946"
              display="inline-block"
              position="relative"
            >
              {highlight}
            </Text>
          </Text>
        </Box>

        {/* --- RIGHT SUGARCANE --- */}
        <Image
          src={SUGARCANE_SRC}
          alt="Sugarcane"
          w={["40px", "60px"]}
          transformOrigin="bottom center"
          animation={`${swayRight} 4s ease-in-out infinite`}
          ml={[-2, -4]}
          mb={-2}
          filter="drop-shadow(-2px 4px 6px rgba(0,0,0,0.1))"
        />
      </Flex>
    </Box>
  );
};

export default PongalGrandTitle;
