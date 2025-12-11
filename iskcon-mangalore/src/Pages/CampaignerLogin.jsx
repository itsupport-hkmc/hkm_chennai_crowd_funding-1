// src/pages/CampaignerLogin.jsx
import React, { useState } from "react";
import {
    Box,
    Input,
    Button,
    Text,
    VStack,
    Flex,
    Heading,
    useToast,
} from "@chakra-ui/react";
import {
    signInWithPhoneNumber,
    RecaptchaVerifier,
    signOut,
} from "firebase/auth";
import axios from "axios";
import { auth, setupRecaptcha } from "../utils/firebase";

const BACKEND_URL = "https://yourbackend.com/api"; // change to your API URL

const CampaignerLogin = () => {
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState(1); // 1 = phone input, 2 = OTP input
    const [confirmationResult, setConfirmationResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const toast = useToast();

    const sendOtp = async () => {
        if (!phone.match(/^[6-9]\d{9}$/)) {
            toast({
                title: "Invalid Number",
                description: "Please enter a valid 10-digit Indian number.",
                status: "warning",
            });
            return;
        }

        setLoading(true);

        try {
            setupRecaptcha(`+91${phone}`);
            const appVerifier = window.recaptchaVerifier;
            const result = await signInWithPhoneNumber(auth, `+91${phone}`, appVerifier);
            setConfirmationResult(result);
            setStep(2);
            toast({
                title: "OTP Sent",
                description: `An OTP has been sent to +91 ${phone}`,
                status: "success",
            });
        } catch (err) {
            console.error(err);
            toast({
                title: "Error Sending OTP",
                description: err.message,
                status: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    const verifyOtp = async () => {
        if (otp.length !== 6) {
            toast({
                title: "Invalid OTP",
                description: "Please enter a valid 6-digit code.",
                status: "warning",
            });
            return;
        }

        setLoading(true);

        try {
            const result = await confirmationResult.confirm(otp);
            const firebaseUser = result.user;
            const idToken = await firebaseUser.getIdToken();

            // Call your backend to get your 30-day JWT
            const response = await axios.post(`${BACKEND_URL}/auth/firebase-login`, {
                firebaseToken: idToken,
            });

            const { token } = response.data;

            localStorage.setItem("campaigner_jwt", token);

            toast({
                title: "Login Successful",
                description: "Welcome back to your Seva Dashboard 🙏",
                status: "success",
            });

            // redirect to campaigner dashboard
            window.location.href = "/campaigner-dashboard";
        } catch (err) {
            console.error(err);
            toast({
                title: "Invalid OTP",
                description: "Please try again.",
                status: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Flex
            align="center"
            justify="center"
            minH="100vh"
            bgGradient="linear(to-b, #081229, #0f213d)"
            color="white"
            fontFamily="'Lora', serif"
        >
            <Box
                bg="rgba(255,255,255,0.1)"
                p={[6, 8]}
                borderRadius="lg"
                boxShadow="0 8px 30px rgba(0,0,0,0.3)"
                w={["90%", "400px"]}
                textAlign="center"
            >
                <Heading mb={6} color="gold">
                    Campaigner Login
                </Heading>

                <VStack spacing={4}>
                    {step === 1 && (
                        <>
                            <Text fontSize="sm" color="gray.300">
                                Enter your registered phone number to receive an OTP.
                            </Text>
                            <Input
                                placeholder="Enter mobile number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                textAlign="center"
                                bg="white"
                                color="black"
                                borderRadius="full"
                            />
                            <Button
                                w="100%"
                                colorScheme="yellow"
                                onClick={sendOtp}
                                isLoading={loading}
                                borderRadius="full"
                            >
                                Send OTP
                            </Button>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <Text fontSize="sm" color="gray.300">
                                Enter the 6-digit OTP sent to your phone.
                            </Text>
                            <Input
                                placeholder="Enter OTP"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                textAlign="center"
                                bg="white"
                                color="black"
                                borderRadius="full"
                            />
                            <Button
                                w="100%"
                                colorScheme="green"
                                onClick={verifyOtp}
                                isLoading={loading}
                                borderRadius="full"
                            >
                                Verify & Login
                            </Button>
                            <Button
                                variant="ghost"
                                mt={2}
                                color="gray.400"
                                size="sm"
                                onClick={() => setStep(1)}
                            >
                                Change Number
                            </Button>
                        </>
                    )}
                </VStack>

                <Box id="recaptcha-container"></Box>
            </Box>
        </Flex>
    );
};

export default CampaignerLogin;