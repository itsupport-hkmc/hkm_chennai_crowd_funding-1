// PongalAvatar.jsx
import React from "react";
import { Box, Image, Icon, Badge } from "@chakra-ui/react";
import { FaLeaf } from "react-icons/fa"; // Using Leaf as abstract sugarcane
import { BsStars } from "react-icons/bs";

const PongalAvatar = ({ src, name }) => {
    return (
        <Box position="relative" display="inline-block" mx="auto" mb={4}>
            {/* 1. The Sugarcane Arch (Left) */}
            <Icon
                as={FaLeaf}
                color="#48BB78"
                boxSize="50px"
                position="absolute"
                bottom="-5px"
                left="-15px"
                transform="rotate(-45deg)"
                zIndex={2}
                filter="drop-shadow(0 0 5px rgba(0,0,0,0.3))"
            />

            {/* 2. The Sugarcane Arch (Right) */}
            <Icon
                as={FaLeaf}
                color="#48BB78"
                boxSize="50px"
                position="absolute"
                bottom="-5px"
                right="-15px"
                transform="rotate(45deg)"
                zIndex={2}
                filter="drop-shadow(0 0 5px rgba(0,0,0,0.3))"
            />

            {/* 3. The Photo */}
            <Box
                p="4px"
                borderRadius="full"
                bgGradient="linear(to-br, #FFD700, #FFA500)" // Turmeric Gold Border
                boxShadow="0 0 20px rgba(255, 215, 0, 0.6)"
            >
                <Image
                    src={src}
                    alt={name}
                    boxSize={["100px", "120px"]}
                    borderRadius="full"
                    objectFit="cover"
                    border="3px solid white"
                />
            </Box>

            {/* 4. The Festive Badge */}
            <Badge
                position="absolute"
                bottom="-10px"
                left="50%"
                transform="translateX(-50%)"
                bg="#D4AF37"
                color="white"
                px={3}
                py={1}
                borderRadius="full"
                border="2px solid white"
                zIndex={3}
                fontSize="xs"
                whiteSpace="nowrap"
                display="flex"
                alignItems="center"
                gap={1}
            >
                <Icon as={BsStars} size="10px" />
                Iniya Pongal
            </Badge>
        </Box>
    );
};

export default PongalAvatar;