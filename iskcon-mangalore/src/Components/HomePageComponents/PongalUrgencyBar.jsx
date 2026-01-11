import React from "react";
import { Box, Flex, Text, Icon } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
import { BsStars, BsFillLightningChargeFill } from "react-icons/bs";
import { FaLeaf } from "react-icons/fa";
import { GiCauldron } from "react-icons/gi";

// --- ANIMATIONS ---
const shine = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const pulse = keyframes`
  0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.7); }
  70% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(255, 215, 0, 0); }
  100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 215, 0, 0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
`;

const PongalUrgencyBar = () => {
  return (
    <Box
      w="100%"
      // The "Royal Temple" Gradient Background
      bgGradient="linear(to-r, #580808, #8B0000, #B7791F, #900000, #580808)"
      backgroundSize="200% 200%"
      animation={`${shine} 5s ease infinite`}
      py={3}
      px={4}
      boxShadow="0px 10px 20px -5px rgba(0, 0, 0, 0.4)"
      borderBottom="3px solid #FFD700"
      position="relative"
      zIndex={100}
    >
      <Flex
        maxW="1200px"
        mx="auto"
        justify="center"
        align="center"
        gap={[3, 4, 6]}
        direction={["column", "row"]}
        textAlign="center"
      >
        {/* --- LEFT ICON: Sugarcane (Symbol of Growth) --- */}
        <Box
          display={["none", "block"]}
          animation={`${float} 3s ease-in-out infinite`}
        >
          <Icon
            as={FaLeaf}
            color="#68D391"
            boxSize={6}
            transform="rotate(-45deg)"
            filter="drop-shadow(0 2px 2px rgba(0,0,0,0.3))"
          />
        </Box>

        {/* --- CENTER CONTENT --- */}
        <Flex align="center" gap={[2, 3]} direction={["column", "row"]}>
          {/* 1. The "Pulse" Badge - Grabs Attention First */}
          <Flex
            align="center"
            gap={1}
            bg="#FFD700"
            color="#580808"
            px={3}
            py={1}
            borderRadius="full"
            boxShadow="0 0 15px rgba(255, 215, 0, 0.6)"
            animation={`${pulse} 2s infinite`}
            mb={[1, 0]}
          >
            <Icon as={BsStars} boxSize={3} />
            <Text
              fontSize="xs"
              fontWeight="900"
              letterSpacing="wider"
              textTransform="uppercase"
            >
              Auspicious Time
            </Text>
          </Flex>

          {/* 2. The "Emotionally Charged" Text */}
          <Text
            color="white"
            fontSize={["sm", "md"]}
            fontWeight="500"
            letterSpacing="wide"
            lineHeight={1.4}
            fontFamily="'Poppins', sans-serif"
          >
            "As the Pongal pot overflows, let your heart overflow too. 🍯
            <Text
              as="span"
              display="block"
              fontSize={["xs", "sm"]}
              mt={1}
              opacity={0.9}
            >
              Gift a brick to Krishna today, and{" "}
              <Text
                as="span"
                color="#FFD700"
                fontWeight="bold"
                textDecoration="underline"
                textUnderlineOffset="3px"
              >
                He will gift abundance to your home.
              </Text>{" "}
              ✨
            </Text>
          </Text>
        </Flex>

        {/* --- RIGHT ICON: The Pot (Symbol of Fullness) --- */}
        <Box animation={`${float} 3.5s ease-in-out infinite`}>
          {/* If you have your real image, swap Icon for Image here */}
          <Icon
            as={GiCauldron}
            color="#FFD700"
            boxSize={8}
            filter="drop-shadow(0 4px 4px rgba(0,0,0,0.3))"
          />
        </Box>
      </Flex>
    </Box>
  );
};

export default PongalUrgencyBar;
