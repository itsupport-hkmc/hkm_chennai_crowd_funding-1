import React from "react";
import { Box, Text, Icon, Flex, Image, VStack } from "@chakra-ui/react";
import { FaLeaf, FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import { BsStars } from "react-icons/bs";

// --- THEME ---
const NAVY = "#082032";
const GOLD = "#FFD700"; // Bright Festival Gold
const LIGHT_GOLD = "#FFE5B4";

// --- ASSETS ---
// I'm using your pot image, but placing it strategically
const PONGAL_POT_URL =
  "https://pub-b9635d65c1914c4f902ad5cc420a61eb.r2.dev/cdn_files/jfkajf%20(6)%20(1).png";

const PongalMessageCard = ({ message }) => {
  return (
    <Box
      position="relative"
      mt={16} // Extra margin top for the popping pot
      mb={10}
      mx="auto"
      maxW="600px"
      px={4}
    >
      {/* 1. Main Card Container (Royal Navy) */}
      <Box
        bgGradient={`linear(to-br, ${NAVY}, #1A2639)`}
        borderRadius="xl"
        position="relative"
        p={8}
        pt={12} // Extra padding top for the image overlap
        border={`1px solid ${GOLD}`}
        boxShadow="0 20px 40px -10px rgba(8, 32, 50, 0.5)" // Deep shadow for depth
        textAlign="center"
      >
        {/* --- DECORATION LAYERS --- */}

        {/* A. Golden Glow Effect behind the text */}
        <Box
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          w="80%"
          h="80%"
          bgGradient={`radial(${GOLD} 0%, transparent 70%)`}
          opacity={0.1}
          pointerEvents="none"
        />

        {/* B. Decorative Corner Borders (Rangoli Style) */}
        {/* Top Left */}
        <Box
          position="absolute"
          top="8px"
          left="8px"
          w="40px"
          h="40px"
          borderTop={`2px solid ${GOLD}`}
          borderLeft={`2px solid ${GOLD}`}
          borderTopLeftRadius="lg"
          opacity={0.6}
        />
        {/* Top Right */}
        <Box
          position="absolute"
          top="8px"
          right="8px"
          w="40px"
          h="40px"
          borderTop={`2px solid ${GOLD}`}
          borderRight={`2px solid ${GOLD}`}
          borderTopRightRadius="lg"
          opacity={0.6}
        />
        {/* Bottom Left */}
        <Box
          position="absolute"
          bottom="8px"
          left="8px"
          w="40px"
          h="40px"
          borderBottom={`2px solid ${GOLD}`}
          borderLeft={`2px solid ${GOLD}`}
          borderBottomLeftRadius="lg"
          opacity={0.6}
        />
        {/* Bottom Right */}
        <Box
          position="absolute"
          bottom="8px"
          right="8px"
          w="40px"
          h="40px"
          borderBottom={`2px solid ${GOLD}`}
          borderRight={`2px solid ${GOLD}`}
          borderBottomRightRadius="lg"
          opacity={0.6}
        />

        {/* --- THE CENTERPIECE (Breaking the Layout) --- */}
        <Box
          position="absolute"
          top="-50px" // Pushes the pot UP out of the box
          left="50%"
          transform="translateX(-50%)"
          zIndex={2}
          filter="drop-shadow(0 10px 10px rgba(0,0,0,0.3))"
        >
          <Image
            src={PONGAL_POT_URL}
            alt="Pongal Pot"
            w="100px" // Big and bold
            h="100px"
            objectFit="contain"
          />
          {/* Sparkles around the pot */}
          <Icon
            as={BsStars}
            color={GOLD}
            position="absolute"
            top="10%"
            right="-20%"
            animation="pulse 2s infinite"
          />
          <Icon
            as={BsStars}
            color={GOLD}
            position="absolute"
            bottom="10%"
            left="-20%"
            animation="pulse 3s infinite"
          />
        </Box>

        {/* --- CONTENT --- */}
        <VStack spacing={4} position="relative" zIndex={1}>
          {/* Title Badge */}
          <Text
            color={LIGHT_GOLD}
            fontSize="xs"
            fontWeight="bold"
            textTransform="uppercase"
            letterSpacing="widest"
            mt={4}
          >
            ✨ Campaigner's Pongal Wish ✨
          </Text>

          {/* The Message */}
          <Box position="relative">
            <Icon
              as={FaQuoteLeft}
              color={GOLD}
              opacity={0.3}
              w={6}
              h={6}
              position="absolute"
              top="-10px"
              left="-20px"
            />

            <Text
              color="white"
              fontSize={["lg", "xl"]} // Larger font for readability
              lineHeight="1.6"
              fontFamily="'Poppins', sans-serif" // Clean, modern font
              fontWeight="500"
              fontStyle="italic"
            >
              "This harvest season, as you celebrate abundance at home, remember
              to offer your{" "}
              <Text as="span" color={GOLD} fontWeight="bold">
                'First Harvest'
              </Text>{" "}
              to build Sri Krishna’s eternal home. Let your gratitude overflow
              like the Pongal pot."
            </Text>

            <Icon
              as={FaQuoteRight}
              color={GOLD}
              opacity={0.3}
              w={6}
              h={6}
              position="absolute"
              bottom="-10px"
              right="-20px"
            />
          </Box>

          {/* Bottom Decor: Mango Leaves (Toran style) */}
          {/* Bottom Decor: Single Sugarcane Image */}
          <Image
            src="https://pub-b9635d65c1914c4f902ad5cc420a61eb.r2.dev/cdn_files/jfkajf%20(2)%20(1).png" // ✅ Paste your image URL here
            alt="Sugarcane"
            w={["40px", "50px"]} // Adjust width as needed
            h="auto"
            mx="auto" // Centers the image horizontally
            mt={4} // Add space above the image
            opacity={0.9} // Keeps it subtle like the previous decoration
            objectFit="contain"
            filter="drop-shadow(0 2px 2px rgba(0,0,0,0.3))" // Adds nice depth against the navy background
          />
        </VStack>
      </Box>
    </Box>
  );
};

export default PongalMessageCard;
