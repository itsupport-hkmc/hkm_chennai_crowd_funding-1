import React from "react";
import { Box, Text, Icon, Flex, Badge, Image } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
import { FaLeaf, FaSun } from "react-icons/fa"; // Fallback icons
import { BsStars, BsFillCloudSunFill } from "react-icons/bs";
import { GiCauldron } from "react-icons/gi"; // Using a Cauldron icon as a Pongal Pot substitute

// --- THEME ---
const NAVY = "#082032";
const GOLD = "#D4AF37";

// --- ANIMATIONS ---
const spinSlow = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
`;

const PongalMessageCard = ({ message }) => {

    // Default Pongal Message (If campaigner hasn't set one)
    const defaultMessage = "This Pongal, as we celebrate the harvest, let us also plant seeds of devotion. I invite you to join me in offering our gratitude to the Lord. A small contribution today is a blessing for generations.";

    return (
        <Box
            position="relative"
            mt={8}
            mb={6}
            mx="auto"
            maxW="600px"
        >
            {/* 1. Festive Border Container */}
            <Box
                bg="white"
                border="1px dashed"
                borderColor={GOLD}
                borderRadius="2xl"
                p={[6, 8]}
                position="relative"
                boxShadow="0 10px 30px rgba(0,0,0,0.05)"
                _before={{
                    content: '""',
                    position: "absolute",
                    top: "4px", left: "4px", right: "4px", bottom: "4px",
                    border: "1px solid",
                    borderColor: "orange.100",
                    borderRadius: "xl",
                    pointerEvents: "none"
                }}
            >
                {/* 2. Background Watermark (Spinning Sun) */}
                <Icon
                    as={FaSun}
                    color={GOLD}
                    opacity={0.05}
                    boxSize="120px"
                    position="absolute"
                    top="50%"
                    left="50%"
                    transform="translate(-50%, -50%)"
                    animation={`${spinSlow} 25s linear infinite`}
                    zIndex={0}
                />

                {/* 3. Header Badge */}
                <Flex justify="center" position="absolute" top="-14px" left="0" right="0" w="100%">
                    <Badge
                        bg={NAVY}
                        color={GOLD}
                        px={4}
                        py={1}
                        borderRadius="full"
                        fontSize="xs"
                        fontWeight="bold"
                        textTransform="uppercase"
                        letterSpacing="1px"
                        display="flex"
                        alignItems="center"
                        gap={2}
                        boxShadow="md"
                        border="1px solid"
                        borderColor={GOLD}
                    >
                        <Icon as={BsStars} />
                        Campaigner's Pongal Wish
                        <Icon as={BsStars} />
                    </Badge>
                </Flex>

                {/* 4. The Message Content with PONGAL ICONS */}
                <Flex direction="column" align="center" position="relative" zIndex={1}>

                    {/* Top Icon: Pongal Pot (Replacing Left Quote) */}
                    <Box alignSelf="flex-start" mb={-2} animation={`${float} 3s ease-in-out infinite`}>
                         {/* Replace GiCauldron with your own <Image src={pongalPot} w={8} /> if you have it */}
                        <Icon as={GiCauldron} color="#D4AF37" w={8} h={8} filter="drop-shadow(0 2px 2px rgba(0,0,0,0.2))" />
                    </Box>

                    <Text
                        color={NAVY}
                        fontSize={["md", "lg"]}
                        textAlign="center"
                        fontFamily="'Satoshi', sans-serif"
                        lineHeight="1.8"
                        fontWeight="500"
                        px={4}
                        fontStyle="italic"
                    >
                        "The first scoop of Pongal belongs to the Lord. This harvest season, as you celebrate abundance at home, remember to offer your 'First Harvest' to build Sri Krishna’s eternal home. Let your gratitude overflow like the Pongal pot."
                    </Text>

                    {/* Bottom Icon: Sugarcane (Replacing Right Quote) */}
                    <Box alignSelf="flex-end" mt={-2} animation={`${float} 4s ease-in-out infinite`}>
                         {/* Replace FaLeaf with your <Image src={sugarCane} w={8} /> if available */}
                        <Icon as={FaLeaf} color="#48BB78" w={6} h={6} transform="rotate(45deg)" />
                    </Box>
                </Flex>
            </Box>
        </Box>
    );
};

export default PongalMessageCard;