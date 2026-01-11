import React from "react";
import { Box, Text, Button, Flex, Icon, Image } from "@chakra-ui/react";
import { FaHandHoldingHeart } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";

const DonateNowButton = ({ getSingleUser }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const handleClick = () => {
    // ✅ navigate and send campaign details through state
    navigate(`/campaign/${id}/donate`, { state: { getSingleUser } });
  };
  return (
    <Box maxW="1200px" mx="auto" px={[4, 6]} mt={8}>
      <Flex justify="center">
        <Button
          onClick={handleClick}
          bgGradient="linear(to-r, #FFD700, #FFB200)"
          color="#2C0A0A"
          fontWeight="800"
          borderRadius="full"
          px={[6, 8]}
          py={6}
          fontSize={["md", "lg"]}
          boxShadow="0 6px 18px rgba(255,183,0,0.45)"
          _hover={{
            transform: "scale(1.05)",
            boxShadow: "0 8px 25px rgba(255,183,0,0.55)",
          }}
          transition="all 0.2s ease"
          // ✅ CHANGED: Replaced Icon with Image
          rightIcon={
            <Image
              src="https://pub-b9635d65c1914c4f902ad5cc420a61eb.r2.dev/cdn_files/vase.png" // Replace with your image source
              alt="Pongal Pot"
              h="28px" // Adjust height to fit button text
              w="auto"
              objectFit="contain"
            />
          }
        >
          CONTRIBUTE NOW
        </Button>
      </Flex>
      {/* SOFT, ITALIC MESSAGE BELOW BUTTON */}
      <Text
        fontSize="0.75em"
        fontStyle="italic"
        color="#082032" // deep navy blue
        opacity={0.85}
        textAlign="center"
        mt={1}
      >
        Every Square Feet You Donate Lives Forever
      </Text>
    </Box>
  );
};

export default DonateNowButton;
