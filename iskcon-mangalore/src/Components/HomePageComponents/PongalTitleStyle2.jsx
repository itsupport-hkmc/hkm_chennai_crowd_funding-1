// PongalTitleStyle2.jsx
import React from "react";
import { Box, Flex, Text, Image, Icon } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
import { FaSun } from "react-icons/fa";

// --- PLACEHOLDERS (Replace with your Paddy Images) ---
// Search for "Rice Paddy Vector PNG" or "Wheat Sheaf PNG"
const DEFAULT_PADDY = "https://pub-b9635d65c1914c4f902ad5cc420a61eb.r2.dev/cdn_files/wheat.png";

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

const PongalTitleStyle2 = ({
    title,
    highlight,
    paddySrc = DEFAULT_PADDY,
    mb = 8
}) => {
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
                <Icon as={FaSun} color={GOLD} w="120px" h="120px" animation={`${shine} 20s linear infinite`} />
            </Box>

            {/* Main Content */}
            <Flex justify="center" align="center" position="relative" zIndex={1} gap={2}>
                {/* Left Paddy */}
                <Image
                    src={paddySrc}
                    w={["30px", "40px"]}
                    transform="scaleX(-1) rotate(-10deg)"
                    animation={`${sway} 5s ease-in-out infinite`}
                    filter="drop-shadow(2px 2px 2px rgba(0,0,0,0.1))"
                />

                <Text
                    fontSize={["3xl", "4xl"]}
                    fontWeight="800"
                    color={NAVY}
                    lineHeight="1.2"
                    fontFamily="'Poppins', sans-serif"
                    textTransform="capitalize"
                >
                    {title} <Text as="span" color={HARVEST_ORANGE} textDecoration="underline" textDecorationColor={GOLD} textUnderlineOffset="5px">{highlight}</Text>
                </Text>

                {/* Right Paddy */}
                <Image
                    src={paddySrc}
                    w={["30px", "40px"]}
                    transform="rotate(10deg)"
                    animation={`${sway} 5s ease-in-out infinite reverse`}
                    filter="drop-shadow(2px 2px 2px rgba(0,0,0,0.1))"
                />
            </Flex>
        </Box>
    );
};

export default PongalTitleStyle2;