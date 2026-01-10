import React from "react";
import { Box, Flex, Text, Icon, VStack } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
import {
    FaLandmark,
    FaMountain,
    FaUmbrellaBeach,
    FaRegBuilding,
    FaCheck,
    FaLeaf,
    FaSun
} from "react-icons/fa";
import { GiCauldron } from "react-icons/gi"; // Represents Pongal Pot
import { highlightBg } from "../../constants/cdnImages";

// --- THEME ---
const NAVY = "#082032";
const GOLD = "#FFD700"; // Bright Pongal Gold
const SUGARCANE_GREEN = "#68D391";
const TERRACOTTA = "#C05621"; // Pot Color

// --- ANIMATIONS ---
const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
`;

const sway = keyframes`
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
`;

// --- DATA ---
const HIGHLIGHTS = [
    {
        icon: FaMountain,
        title: "Tallest Temple in Chennai",
        desc: "A grand landmark rising above the city skyline.",
    },
    {
        icon: FaLandmark,
        title: "Pallava Architecture",
        desc: "Inspired by traditional stone-carved South Indian architecture.",
    },
    {
        icon: FaUmbrellaBeach,
        title: "Seashore Temple",
        desc: "Located in Thiruvanmiyur Beach Seashore.",
    },
    {
        icon: FaRegBuilding,
        title: "40,000 Sq Ft Complex",
        desc: "A cultural & spiritual campus serving thousands daily.",
    },
    {
        icon: FaCheck,
        title: "2nd Phase Under Construction",
        desc: "Your support helps complete the remaining works.",
    },
];

const TempleHighlights = () => {
    return (
        <Box
            w="100%"
            maxW="900px"
            mx="auto"
            px={[4, 6]}
            mt={12}
            mb={10}
            fontFamily="'Poppins', sans-serif"
            position="relative"
            overflow="hidden"
        >
            {/* 🖼️ Background Image Layer */}
            <Box
                position="absolute"
                top="50%"
                left="50%"
                transform="translate(-50%, -50%)"
                w="100%"
                h="100%"
                backgroundImage={`url(${highlightBg})`}
                backgroundRepeat="no-repeat"
                backgroundPosition="center"
                backgroundSize="contain"
                opacity="0.5"
                zIndex={0}
                pointerEvents="none"
            />

            {/* Foreground Content */}
            <Box position="relative" zIndex={2}>

                {/* --- PONGAL DECORATED TITLE --- */}
                <Flex
                    justify="center"
                    align="flex-end"
                    mb={10}
                    position="relative"
                >
                    {/* Left Sugarcane */}
                    <Icon
                        as={FaLeaf}
                        color={SUGARCANE_GREEN}
                        boxSize={[8, 10]}
                        transform="rotate(-25deg)"
                        mr={-2}
                        mb={1}
                        animation={`${sway} 4s ease-in-out infinite`}
                    />

                    <VStack spacing={0} position="relative">
                        {/* Floating Pot & Sun centered above text */}
                        <Flex
                            position="absolute"
                            top={[-8, -10]}
                            animation={`${float} 3s ease-in-out infinite`}
                            align="center"
                            gap={2}
                        >
                            <Icon as={FaSun} color={GOLD} boxSize={5} opacity={0.8} />
                            {/* If you have your own Pot Image, replace Icon below with <Image src={potImg} w="30px" /> */}
                            <Icon as={GiCauldron} color={TERRACOTTA} boxSize={8} filter="drop-shadow(0 2px 2px rgba(0,0,0,0.2))" />
                            <Icon as={FaSun} color={GOLD} boxSize={5} opacity={0.8} />
                        </Flex>

                        {/* Main Title */}
                        <Text
                            textAlign="center"
                            fontSize={["3xl", "4xl"]} // Slightly larger for impact
                            fontWeight="800"
                            color={NAVY}
                            lineHeight="1.2"
                        >
                            Temple <Text as="span" color={TERRACOTTA}>Highlights</Text>
                        </Text>
                    </VStack>

                    {/* Right Sugarcane */}
                    <Icon
                        as={FaLeaf}
                        color={SUGARCANE_GREEN}
                        boxSize={[8, 10]}
                        transform="scaleX(-1) rotate(-25deg)"
                        ml={-2}
                        mb={1}
                        animation={`${sway} 4s ease-in-out infinite reverse`}
                    />
                </Flex>

                {/* --- TIMELINE --- */}
                <VStack
                    spacing={10}
                    position="relative"
                    align="stretch"
                    maxW="600px"
                    mx="auto"
                >
                    {/* Vertical line - Changed to Gold for Pongal */}
                    <Box
                        position="absolute"
                        left="28px"
                        top="0"
                        h="100%"
                        w="2px"
                        bgGradient={`linear(to-b, ${GOLD}, ${NAVY})`}
                        opacity={0.3}
                    />

                    {HIGHLIGHTS.map((h, i) => (
                        <Flex key={i} align="flex-start" position="relative">
                            {/* Icon Bubble */}
                            <Flex
                                w="56px"
                                h="56px"
                                borderRadius="full"
                                bg="white"
                                // ✅ Changed border to GOLD/Orange for Pongal festive look
                                border={`2px solid ${GOLD}`}
                                align="center"
                                justify="center"
                                zIndex={2}
                                boxShadow="0 4px 12px rgba(212, 175, 55, 0.2)"
                            >
                                <Icon as={h.icon} color={NAVY} boxSize={6} />
                            </Flex>

                            {/* Content */}
                            <Box ml={5} flex="1">
                                <Text fontWeight="700" fontSize="lg" color={NAVY} mb={1}>
                                    {h.title}
                                </Text>
                                <Text fontSize="md" fontFamily="'Satoshi', sans-serif" color="#4A5568" lineHeight="1.6">
                                    {h.desc}
                                </Text>
                            </Box>
                        </Flex>
                    ))}
                </VStack>
            </Box>
        </Box>
    );
};

export default TempleHighlights;