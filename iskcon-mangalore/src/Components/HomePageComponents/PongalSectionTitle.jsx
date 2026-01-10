import React from "react";
import { Flex, Text, Icon, VStack, Image } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
import { FaSun } from "react-icons/fa";

// --- REPLACE THESE WITH YOUR ACTUAL IMAGE PATHS ---
// Example: import sugarCaneImg from "../assets/pongal/sugarcane.png";
const DEFAULT_SUGARCANE = "https://pub-b9635d65c1914c4f902ad5cc420a61eb.r2.dev/cdn_files/sugar-cane%20(1).png"; // Placeholder
const DEFAULT_POT = "https://pub-b9635d65c1914c4f902ad5cc420a61eb.r2.dev/cdn_files/pongal.png"; // Placeholder

// --- THEME CONSTANTS ---
const NAVY = "#082032";
const TERRACOTTA = "#C05621";
const GOLD = "#FFD700";

// --- ANIMATIONS ---
const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
`;

const sway = keyframes`
  0%, 100% { transform: rotate(-10deg); }
  50% { transform: rotate(10deg); }
`;

const spinSlow = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const PongalSectionTitle = ({
    title,
    highlight,
    sugarcaneSrc = DEFAULT_SUGARCANE, // Pass your image here
    potSrc = DEFAULT_POT,             // Pass your image here
    mb = 8
}) => {
    return (
        <Flex
            justify="center"
            align="flex-end"
            mb={mb}
            position="relative"
            mt={8}
        >
            {/* Left Sugarcane Image */}
            <Image
                src={sugarcaneSrc}
                alt="Sugarcane"
                boxSize={["40px", "50px"]} // Adjust size as needed
                objectFit="contain"
                transform="rotate(-15deg)"
                mr={-2}
                mb={1}
                animation={`${sway} 4s ease-in-out infinite`}
                filter="drop-shadow(2px 2px 2px rgba(0,0,0,0.1))"
            />

            <VStack spacing={0} position="relative" zIndex={2}>
                {/* Floating Festive Header (Pot & Sun) */}
                <Flex
                    position="absolute"
                    top={[-9, -12]}
                    animation={`${float} 3s ease-in-out infinite`}
                    align="center"
                    gap={1}
                >
                    {/* Sun Glow (Left) */}
                    <Icon as={FaSun} color={GOLD} boxSize={4} animation={`${spinSlow} 10s linear infinite`} opacity={0.8} />

                    {/* Center Pot Image */}
                    <Image
                        src={potSrc}
                        alt="Pongal Pot"
                        boxSize={["40px", "50px"]} // Adjust size as needed
                        objectFit="contain"
                        filter="drop-shadow(0 4px 4px rgba(0,0,0,0.2))"
                    />

                    {/* Sun Glow (Right) */}
                    <Icon as={FaSun} color={GOLD} boxSize={4} animation={`${spinSlow} 10s linear infinite`} opacity={0.8} />
                </Flex>

                {/* Main Title Text */}
                <Text
                    textAlign="center"
                    fontSize={["3xl", "4xl"]}
                    fontWeight="800"
                    color={NAVY}
                    lineHeight="1.2"
                    letterSpacing="tight"
                    fontFamily="'Poppins', sans-serif"
                    px={2}
                >
                    {title} <Text as="span" color={TERRACOTTA}>{highlight}</Text>
                </Text>
            </VStack>

            {/* Right Sugarcane Image (Mirrored) */}
            <Image
                src={sugarcaneSrc}
                alt="Sugarcane"
                boxSize={["40px", "50px"]}
                objectFit="contain"
                transform="scaleX(-1) rotate(-15deg)" // Mirror effect
                ml={-2}
                mb={1}
                animation={`${sway} 4s ease-in-out infinite reverse`}
                filter="drop-shadow(-2px 2px 2px rgba(0,0,0,0.1))"
            />
        </Flex>
    );
};

export default PongalSectionTitle;