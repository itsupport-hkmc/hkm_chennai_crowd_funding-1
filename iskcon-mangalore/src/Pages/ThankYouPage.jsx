import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Box, Button, Flex, Image, Text } from "@chakra-ui/react";
import { FaCheck, FaEnvelopeOpenText } from "react-icons/fa6";
import logo from "../assets/iskcon_chennai_logo.png";
import { formatCurrency } from "../Components/utils";

// Same palette as the campaign pages: maroon header, gold stripes, cream panels.
const maroon = "#800000";
const deepMaroon = "#4B0000";
const gold = "#D4AF37";
const brightGold = "#FFD700";
const cream = "#FAF3E0";
const ink = "#3B2F2F";
const serif = "'Merriweather', Georgia, serif";

const GoldStripe = () => (
  <Box w="100%" h="6px" bgGradient={`linear(to-r, ${gold}, ${brightGold}, ${gold})`} />
);

const Divider = ({ color = gold }) => (
  <Flex align="center" justify="center" gap="0.75rem" aria-hidden="true">
    <Box w={["50px", "90px"]} h="1px" bgGradient={`linear(to-r, transparent, ${color})`} />
    <Box w="8px" h="8px" bg={color} transform="rotate(45deg)" />
    <Box w={["50px", "90px"]} h="1px" bgGradient={`linear(to-l, transparent, ${color})`} />
  </Flex>
);

const DetailRow = ({ label, value }) => (
  <Flex
    flex="1"
    justify="space-between"
    align="baseline"
    gap="1rem"
    py="0.7rem"
    borderBottom={["1px solid", "none"]}
    borderColor="rgba(212, 175, 55, 0.4)"
    _last={{ borderBottom: "none" }}
  >
    <Text fontSize="xs" letterSpacing="0.15em" textTransform="uppercase" color={ink} opacity={0.7}>
      {label}
    </Text>
    <Text fontFamily={serif} fontWeight="700" color={maroon} textAlign="right">
      {value}
    </Text>
  </Flex>
);

const ThankYouPage = () => {
  // Filled in by PaymentPage after a successful payment; empty on a direct visit.
  const { state } = useLocation();
  const { name, email, seva, amount, campaignsid } = state || {};
  // A custom-amount donation arrives with no sq ft seva, so it gets a general heading.
  const isCustom = Boolean(state) && !seva;
  const heading = isCustom ? "Thank you for your Donation" : "Thank you for Donating to Sq Feet Seva";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Box className="thank-you-page" w="100%" minH="100vh" display="flex" flexDirection="column" bg={cream} color={ink}>
      {/* React moves these into <head> */}
      <title>{heading}</title>
      <meta name="robots" content="noindex, nofollow" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,400;0,700;1,400&display=swap"
        precedence="default"
      />

      <GoldStripe />
      <Flex bg="white" justify="center" py={["0.6rem", "0.5rem"]} px="1rem">
        <Image
          src={logo}
          alt="Srila Prabhupada's ISKCON, Thiruvanmiyur, Chennai"
          w={["220px", "260px"]}
          maxW="80%"
          h="auto"
        />
      </Flex>
      <GoldStripe />

      <Box
        bgGradient={`linear(to-b, ${deepMaroon}, ${maroon})`}
        color="white"
        textAlign="center"
        px="1.25rem"
        pt={["1.75rem", "2rem"]}
        pb={["4.5rem", "5rem"]}
      >
        <Text color={brightGold} fontSize={["xs", "sm"]} letterSpacing="0.35em" textTransform="uppercase">
          Hare Krishna
        </Text>
        <Text
          as="h1"
          maxW="760px"
          mx="auto"
          my={["0.75rem", "0.85rem"]}
          fontFamily={serif}
          fontWeight="700"
          fontSize="clamp(1.5rem, 1rem + 2.6vw, 2.35rem)"
          lineHeight="1.35"
          style={{ textWrap: "balance" }}
        >
          {heading}
        </Text>
        <Divider color={brightGold} />
        <Text mt="0.85rem" color={cream} fontFamily={serif} fontStyle="italic" fontSize={["sm", "md"]} style={{ textWrap: "balance" }}>
          Dakshina Dwaraka Dham, Thiruvanmiyur, Chennai
        </Text>
      </Box>

      <Box flex="1" px={["0.75rem", "2rem"]} pb={["2rem", "2.5rem"]}>
        <Box
          position="relative"
          maxW="760px"
          mx="auto"
          mt={["-2.5rem", "-3rem"]}
          bg="white"
          p="8px"
          border="1px solid"
          borderColor={gold}
          boxShadow="0 24px 60px -20px rgba(75, 0, 0, 0.35)"
        >
          <Flex
            position="absolute"
            top="-32px"
            left="50%"
            transform="translateX(-50%)"
            w="64px"
            h="64px"
            align="center"
            justify="center"
            borderRadius="full"
            bg={maroon}
            color={brightGold}
            border="3px solid"
            borderColor={gold}
            fontSize="1.6rem"
          >
            <FaCheck aria-hidden="true" />
          </Flex>

          <Box border="1px solid" borderColor={gold} px={["1rem", "2rem", "3rem"]} pt="2.75rem" pb={["1.75rem", "2rem"]} textAlign="center">
            <Text fontFamily={serif} fontWeight="700" fontSize={["xl", "2xl"]} color={maroon}>
              {name ? `Dear ${name},` : "Dear Devotee,"}
            </Text>
            <Text mt="0.75rem" lineHeight="1.75" style={{ textWrap: "pretty" }}>
              Your offering has been received with gratitude. It helps build the magnificent
              Dakshina Dwaraka Dham, a cultural complex to preserve and promote Indian heritage.
            </Text>

            {(seva || amount) && (
              <Flex mt="1.25rem" direction={["column", "row"]} columnGap="3rem" px={["1rem", "1.5rem"]} py="0.25rem" bg={cream} borderTop="3px solid" borderColor={gold}>
                {seva && <DetailRow label="Seva" value={seva} />}
                {amount && <DetailRow label="Contribution" value={formatCurrency(amount)} />}
              </Flex>
            )}

            {!(isCustom && !email) && (
              <Flex mt="1.25rem" align="center" justify="center" gap="0.75rem" color={maroon}>
                <Box flexShrink={0} fontSize="1.5rem">
                  <FaEnvelopeOpenText aria-hidden="true" />
                </Box>
                <Text textAlign="left" fontWeight="600" color={ink} minW="0">
                  You will receive an email with your donation receipt
                  {email ? (
                    <>
                      {" "}at
                      <Box as="span" display="block" color={maroon} sx={{ overflowWrap: "anywhere" }}>{email}</Box>
                    </>
                  ) : "."}
                </Text>
              </Flex>
            )}

            <Box my="1.25rem">
              <Divider />
            </Box>

            <Text fontFamily={serif} fontStyle="italic" lineHeight="1.75" style={{ textWrap: "balance" }}>
              &ldquo;If you build a temple of Lord Krishna in this world, Krishna will build a palace
              for you in the spiritual world.&rdquo;
            </Text>

            <Button
              as={Link}
              to={campaignsid ? `/${campaignsid}` : "/"}
              mt="1.5rem"
              h="50px"
              px="2.5rem"
              w={["100%", "auto"]}
              borderRadius="2px"
              bg={maroon}
              color="white"
              border="1px solid"
              borderColor={gold}
              _hover={{ bg: deepMaroon, color: brightGold }}
              fontWeight="700"
              fontSize="sm"
              letterSpacing="0.18em"
              textTransform="uppercase"
            >
              {campaignsid ? "Back to Campaign" : "Back to Home"}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ThankYouPage;
