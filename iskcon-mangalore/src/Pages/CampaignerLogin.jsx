// src/pages/CampaignerLogin.jsx
import React, { useState } from "react";
import {
    Box,
    Flex,
    Button,
    Text,
    Heading,
    VStack,
    Image,
    useToast,
    Spinner,
} from "@chakra-ui/react";
import { FcGoogle } from "react-icons/fc";
import { signInWithGoogle, auth } from "../utils/firebase";
import axios from "axios";

const BACKEND_URL = "https://yourbackend.com/api"; // 🔧 Replace with your backend base URL

const CampaignerLogin = () => {
    const [loading, setLoading] = useState(false);
    const toast = useToast();

    const handleGoogleLogin = async () => {
        setLoading(true);
        try {
            const result = await signInWithGoogle();
            const firebaseUser = result.user;
            const idToken = await firebaseUser.getIdToken();

            // Send Firebase token to your backend
            const response = await axios.post(`${BACKEND_URL}/auth/firebase-login`, {
                firebaseToken: idToken,
            });

            const { token } = response.data;
            localStorage.setItem("campaigner_jwt", token);

            toast({
                title: "Welcome!",
                description: `Namaste ${firebaseUser.displayName || "Campaigner"} 🙏`,
                status: "success",
            });

            window.location.href = "/campaigner-dashboard"; // redirect to dashboard
        } catch (err) {
            console.error(err);
            toast({
                title: "Login Failed",
                description: err.message,
                status: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Flex
            minH="100vh"
            align="center"
            justify="center"
            bgGradient="linear(to-b, #0A122A, #102A44)"
            color="white"
            fontFamily="'Lora', serif"
        >
            <Box
                bg="rgba(255,255,255,0.08)"
                p={[6, 8]}
                borderRadius="lg"
                boxShadow="0 6px 30px rgba(0,0,0,0.3)"
                w={["90%", "400px"]}
                textAlign="center"
            >
                <VStack spacing={6}>
                    <Image
                        src="/images/lotus_logo.png"
                        alt="Dakshina Dwaraka Dham"
                        boxSize="80px"
                        borderRadius="full"
                    />

                    <Heading size="lg" color="gold">
                        Campaigner Login
                    </Heading>

                    <Text color="gray.300" fontSize="sm" maxW="80%">
                        Sign in with your <b>Google account</b> to access your campaign dashboard
                    </Text>

                    <Button
                        w="full"
                        leftIcon={<FcGoogle />}
                        colorScheme="whiteAlpha"
                        variant="solid"
                        bg="white"
                        color="black"
                        _hover={{ bg: "gray.100" }}
                        onClick={handleGoogleLogin}
                        disabled={loading}
                        borderRadius="full"
                    >
                        {loading ? <Spinner /> : "Continue with Google"}
                    </Button>

                    <Text fontSize="xs" color="gray.400" mt={3}>
                        By continuing, you agree to our Terms of Service.
                    </Text>
                </VStack>
            </Box>
        </Flex>
    );
};

export default CampaignerLogin;