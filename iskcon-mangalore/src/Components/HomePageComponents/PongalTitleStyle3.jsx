// PongalTitleStyle3.jsx
import React from "react";
import { Box, Flex, Text, Image, VStack } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";

// --- PLACEHOLDERS ---
// Search for "Hanging Diya PNG" or "Temple Bell PNG"
const DEFAULT_LAMP = "https://pub-b9635d65c1914c4f902ad5cc420a61eb.r2.dev/cdn_files/diya-lamp.png";

const NAVY = "#082032";
const DEEP_RED = "#E63946";
const GOLD = "#D4AF37";

// --- ANIMATIONS ---
const flicker = keyframes`
  0%, 100% { filter: drop-shadow(0 0 2px ${GOLD}); opacity: 0.9; }
  50% { filter: drop-shadow(0 0 8px ${GOLD}); opacity: 1; }
`;

const swing = keyframes`
  0% { transform: rotate(2deg); }
  50% { transform: rotate(-2deg); }
  100% { transform: rotate(2deg); }
`;

const PongalTitleStyle3 = ({
    title,
    highlight,
    lampSrc = DEFAULT_LAMP,
    mb = 8
}) => {
    return (
        <Box mb={mb} mt={6} textAlign="center">
            <Flex justify="center" align="flex-start" gap={[2, 4]}>

                {/* Left Lamp */}
                <VStack spacing={0} mt={-2}>
                    <Box h="20px" w="2px" bg={GOLD} /> {/* String */}
                    <Image
                        src={lampSrc}
                        w={["25px", "35px"]}
                        animation={`${swing} 3s ease-in-out infinite`}
                    />
                </VStack>

                {/* Text Block */}
                <VStack spacing={1}>
                    <Text
                        fontSize={["3xl", "4xl"]}
                        fontWeight="800"
                        color={NAVY}
                        lineHeight="1.1"
                        fontFamily="'Poppins', sans-serif"
                    >
                        {title} <Text as="span" color={DEEP_RED}>{highlight}</Text>
                    </Text>

                    {/* Decorative Kolam Line (CSS Drawing) */}
                    <Flex align="center" gap={1}>
                         <Box w="6px" h="6px" borderRadius="full" bg={GOLD} animation={`${flicker} 1s infinite`} />
                         <Box w="40px" h="2px" bgGradient={`linear(to-r, transparent, ${DEEP_RED}, transparent)`} />
                         <Box w="6px" h="6px" borderRadius="full" bg={GOLD} animation={`${flicker} 1.5s infinite`} />
                    </Flex>
                </VStack>

                {/* Right Lamp */}
                <VStack spacing={0} mt={-2}>
                    <Box h="20px" w="2px" bg={GOLD} /> {/* String */}
                    <Image
                        src={lampSrc}
                        w={["25px", "35px"]}
                        animation={`${swing} 4s ease-in-out infinite`}
                    />
                </VStack>
            </Flex>
        </Box>
    );
};

export default PongalTitleStyle3;