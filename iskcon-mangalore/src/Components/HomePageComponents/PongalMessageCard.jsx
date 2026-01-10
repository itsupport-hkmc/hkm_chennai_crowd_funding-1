import React from "react";
import { Box, Text, Icon, Flex, Badge, Image } from "@chakra-ui/react";
import { BsStars } from "react-icons/bs";

// --- THEME ---
const NAVY = "#082032";
const GOLD = "#D4AF37";

const PongalMessageCard = ({ message }) => {
  return (
    <Box position="relative" mt={8} mb={6} mx="auto" maxW="600px">
      {/* 1. Festive Border Container */}
      <Box
        bg="white"
        border="1px dashed"
        borderColor={GOLD}
        borderRadius="2xl"
        p={[6, 8]}
        position="relative"
        boxShadow="0 10px 30px rgba(0,0,0,0.05)"
        overflow="hidden" // Ensures the large image stays inside the rounded corners
        _before={{
          content: '""',
          position: "absolute",
          top: "4px",
          left: "4px",
          right: "4px",
          bottom: "4px",
          border: "1px solid",
          borderColor: "orange.100",
          borderRadius: "xl",
          pointerEvents: "none",
          zIndex: 2, // Keeps border on top
        }}
      >
        {/* 2. CENTER BACKGROUND IMAGE (Watermark Style) */}
        <Image
          src="https://pub-b9635d65c1914c4f902ad5cc420a61eb.r2.dev/cdn_files/jfkajf%20(3)%20(1).png"
          alt="Pongal Pot Background"
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          w={["60%", "50%"]} // Takes up half the card width
          maxW="250px" // Maximum size constraint
          opacity={0.15} // ✅ Low opacity ensures text is readable
          zIndex={0} // Sits behind the text
          filter="sepia(30%)" // Slight golden tint to blend with theme
        />

        {/* 3. Header Badge */}
        <Flex
          justify="center"
          position="absolute"
          top="-14px"
          left="0"
          right="0"
          w="100%"
          zIndex={3}
        >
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

        {/* 4. The Message Content */}
        <Flex
          direction="column"
          align="center"
          justify="center"
          position="relative"
          zIndex={1}
          h="100%"
        >
          <Text
            color={NAVY}
            fontSize={["md", "lg"]}
            textAlign="center"
            lineHeight="1.8"
            fontWeight="600" // Slightly bolder to pop against the background
            px={2}
            fontStyle="italic"
          >
            "This harvest season, as you celebrate abundance at home, remember
            to offer your 'First Harvest' to build Sri Krishna’s eternal home.
            Let your gratitude overflow like the Pongal pot."
          </Text>
        </Flex>
      </Box>
    </Box>
  );
};

export default PongalMessageCard;
