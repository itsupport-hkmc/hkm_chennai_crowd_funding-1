import React from "react";
import { Box, Text, Flex, Button, Icon, VStack, Image } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
import { FaHandHoldingHeart, FaLeaf, FaSun } from "react-icons/fa";
import { BsStars, BsFillLightningFill } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

// --- ASSETS ---
// Use a clean transparent PNG of a Pongal Pot if you have one,
// otherwise, I will create a CSS representation or use a placeholder icon.
// For this code, I will build a stylized CSS Pot to keep it lightweight and fast.

// --- THEME ---
const NAVY = "#082032";
const GOLD = "#D4AF37";
const PONGAL_YELLOW = "#FFD700";
const SUGARCANE_GREEN = "#48BB78";

// --- ANIMATIONS ---
const boil = keyframes`
  0% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-3px) scale(1.02); }
  100% { transform: translateY(0) scale(1); }
`;

const steam = keyframes`
  0% { opacity: 0; transform: translateY(0) scale(0.5); }
  50% { opacity: 0.6; }
  100% { opacity: 0; transform: translateY(-20px) scale(1.5); }
`;

const sunRotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const pulseBtn = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.7); }
  70% { box-shadow: 0 0 0 10px rgba(212, 175, 55, 0); }
  100% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0); }
`;

const PongalOverflowWidget = ({ getSingleUser }) => {
    const navigate = useNavigate();

    const handleDonate = () => {
        if (getSingleUser?._id) {
             navigate(`/campaign/${getSingleUser._id}/donate`, { state: { getSingleUser } });
        }
    };

    return (
        <Box
            w="100%"
            mt={8}
            mb={8}
            px={[4, 6]}
            py={[8, 10]}
            bgGradient={`linear(to-br, ${NAVY}, #1a202c)`}
            borderRadius={["xl", "3xl"]}
            position="relative"
            overflow="hidden"
            border="1px solid"
            borderColor={GOLD}
            boxShadow="0 10px 40px -10px rgba(0,0,0,0.5)"
            textAlign="center"
        >
            {/* --- BACKGROUND DECORATION --- */}
            {/* Spinning Sun (Surya Bhagavan) */}
            <Icon
                as={FaSun}
                color={GOLD}
                opacity={0.05}
                boxSize="300px"
                position="absolute"
                top="-80px"
                right="-80px"
                animation={`${sunRotate} 30s linear infinite`}
            />

            {/* Sugarcane Graphic (Left & Right) */}
            <Icon as={FaLeaf} color={SUGARCANE_GREEN} opacity={0.15} boxSize="80px" position="absolute" bottom="-20px" left="-20px" transform="rotate(45deg)" />
            <Icon as={FaLeaf} color={SUGARCANE_GREEN} opacity={0.15} boxSize="80px" position="absolute" bottom="-20px" right="-20px" transform="rotate(-45deg)" />

            <VStack spacing={5} position="relative" zIndex={2}>

                {/* 1. FESTIVAL HEADER */}
                <Flex
                    align="center"
                    gap={2}
                    bg="rgba(255, 215, 0, 0.15)"
                    border={`1px solid ${GOLD}`}
                    px={5}
                    py={1.5}
                    borderRadius="full"
                    backdropFilter="blur(5px)"
                >
                    <Icon as={BsStars} color={PONGAL_YELLOW} boxSize={3} />
                    <Text
                        color={PONGAL_YELLOW}
                        fontSize={["xs", "sm"]}
                        fontWeight="900"
                        textTransform="uppercase"
                        letterSpacing="widest"
                        fontFamily="'Satoshi', sans-serif"
                    >
                        Pongal 2026 Special
                    </Text>
                    <Icon as={BsStars} color={PONGAL_YELLOW} boxSize={3} />
                </Flex>

                {/* 2. MAIN HEADLINE (Tamil Sentiment) */}
                <Box>
                    <Text
                        fontSize={["3xl", "4xl", "5xl"]}
                        fontWeight="900"
                        fontFamily="'Poppins', sans-serif"
                        color="white"
                        lineHeight="1.1"
                    >
                        Make the Divine Pot <br />
                        <Text
                            as="span"
                            bgGradient="linear(to-r, #FFD700, #FFF5C3, #FFD700)"
                            bgClip="text"
                            color="transparent"
                        >
                            Overflow!
                        </Text>
                    </Text>
                    <Text
                        color="gray.300"
                        mt={3}
                        fontSize={["sm", "lg"]}
                        fontFamily="'Satoshi', sans-serif"
                        fontStyle="italic"
                    >
                        "Thai Pirandhal Vazhi Pirakkum"
                    </Text>
                </Box>

                {/* 3. VISUAL REPRESENTATION (CSS PONGAL POT) */}
                <Box position="relative" mt={2} mb={4}>
                    {/* Steam Animation */}
                    <Box position="absolute" top="-20px" left="50%" transform="translateX(-50%)">
                        <Box w="10px" h="10px" bg="white" borderRadius="full" opacity={0} animation={`${steam} 2s infinite`} />
                        <Box w="8px" h="8px" bg="white" borderRadius="full" opacity={0} animation={`${steam} 2.5s infinite 0.5s`} ml={4} mt={2} />
                        <Box w="6px" h="6px" bg="white" borderRadius="full" opacity={0} animation={`${steam} 1.8s infinite 1s`} ml={-4} mt={1} />
                    </Box>

                    {/* The Pot */}
                    <Flex
                        w={["100px", "120px"]}
                        h={["100px", "120px"]}
                        bgGradient="radial(#B7791F, #8B5A2B)"
                        borderRadius="full"
                        align="center"
                        justify="center"
                        boxShadow={`0 0 30px ${GOLD}`}
                        animation={`${boil} 3s ease-in-out infinite`}
                        borderTop="4px solid white" // Milk overflowing
                        position="relative"
                    >
                        {/* Overflowing Milk Effect */}
                        <Box position="absolute" top="-5px" w="100%" h="10px" bg="white" borderRadius="50%" filter="blur(4px)" opacity={0.8} />
                        <Icon as={FaHandHoldingHeart} color="white" boxSize={8} zIndex={2} />
                    </Flex>
                </Box>

                {/* 4. THE PITCH */}
                <Text color="white" maxW="600px" fontSize={["sm", "md"]} px={2} lineHeight="1.6">
                    Just as the milk overflows to signify abundance in your home, let your gratitude overflow for the Lord. <br />
                    <strong>Start this Thai month by offering 1 Sq. Ft. to Krishna.</strong>
                </Text>

                {/* 5. CTA BUTTON */}
                <Button
                    size="lg"
                    h="auto"
                    py={5}
                    px={10}
                    bgGradient="linear(to-r, #FFD700, #FFB200)"
                    color="#2C0A0A"
                    fontSize={["lg", "xl"]}
                    fontWeight="800"
                    borderRadius="full"
                    rightIcon={<BsFillLightningFill />}
                    animation={`${pulseBtn} 2s infinite`}
                    _hover={{
                        transform: "translateY(-3px)",
                        boxShadow: "0 0 30px rgba(255, 215, 0, 0.6)"
                    }}
                    onClick={handleDonate}
                    w={["100%", "auto"]}
                >
                    Offer My "Pongal Seva"
                </Button>

                <Text fontSize="xs" color="gray.500">
                    Auspicious contribution for Jan 2026
                </Text>

            </VStack>
        </Box>
    );
};

export default PongalOverflowWidget;