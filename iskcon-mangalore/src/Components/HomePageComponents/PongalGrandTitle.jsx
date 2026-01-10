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

const PongalGrandTitle = ({ title, highlight, mb = 12 }) => {
  return (
    <Box position="relative" w="full" textAlign="center" mb={mb} mt={10} px={2}>
      {/* 1. BACKGROUND SUNBURST HALO (The "Divine" Glow) */}
      <Box
        position="absolute"
        top="50%"
        left="50%"
        w="200px"
        h="200px"
        opacity={0.12}
        zIndex={0}
        animation={`${spinSlow} 20s linear infinite`}
        sx={{
          background:
            "conic-gradient(from 0deg, #FFD700 0deg, transparent 60deg, #FFD700 120deg, transparent 180deg, #FFD700 240deg, transparent 300deg, #FFD700 360deg)",
          filter: "blur(20px)",
          borderRadius: "full",
        }}
      />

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
          {/* Floating Pot (Sitting atop the highlight) */}
          <Image
            src={PONGAL_POT_SRC}
            alt="Pongal Pot"
            w={["40px", "50px"]}
            position="absolute"
            top={["-35px", "-45px"]}
            right="-10px" // Positioned near the end of the text
            animation={`${float} 3s ease-in-out infinite`}
            filter="drop-shadow(0 4px 4px rgba(0,0,0,0.2))"
            zIndex={2}
          />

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
              bgGradient={GOLD_GRADIENT}
              bgClip="text"
              display="inline-block"
              position="relative"
              // Add a subtle underline
              _after={{
                content: '""',
                position: "absolute",
                bottom: "2px",
                left: "0",
                w: "100%",
                h: "4px",
                bg: "#FFD700",
                opacity: 0.4,
                borderRadius: "full",
              }}
            >
              {highlight}
            </Text>
          </Text>

          {/* Bottom Decor: Stylized Divider (Kolam/Leaf Line) */}
          <Flex justify="center" align="center" mt={2} opacity={0.6}>
            <Box
              h="1px"
              w="40px"
              bgGradient="linear(to-l, #48BB78, transparent)"
            />
            <Box
              w="6px"
              h="6px"
              bg="#48BB78"
              transform="rotate(45deg)"
              mx={2}
            />{" "}
            {/* Center Diamond */}
            <Box
              h="1px"
              w="40px"
              bgGradient="linear(to-r, #48BB78, transparent)"
            />
          </Flex>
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
