import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
    Box,
    Button,
    Spinner,
    Text,
    useToast,
    Icon,
    Heading
} from "@chakra-ui/react";
import { FaCheckCircle } from "react-icons/fa";
import ReactPixel from "react-facebook-pixel";

// Same per-square-foot price as the donation page
const SQFT_PRICE = 5000;

const PaymentPage = () => {
    const prevId = useRef(null);
    const { id } = useParams();
    const location = useLocation();
    const query = useMemo(() => new URLSearchParams(location.search), [location.search]);

    const paymentData = useMemo(() => {
        const getParam = (key, defaultValue = '') => {
            const value = query.get(key);
            return value !== null ? value : defaultValue;
        };
        return {
            name: getParam('name'),
            phone: getParam('phone'),
            email: getParam('email'),
            pan_number: getParam('pan_number'),
            amount: getParam('amount'),
            campaignsid: getParam('campaignsid'),
            campainerName: getParam('campainerName'),
            taxHouseNumber: getParam("taxHouseNumber"),
            taxStreet: getParam("taxStreet"),
            taxCity: getParam("taxCity"),
            taxState: getParam("taxState"),
            taxPincode: getParam("taxPincode"),
            taxLocation: getParam("taxLocation"),
            panno: getParam("panno"),
            dob: getParam("dob"),
            campaignerMob: getParam("campaignerMob"),
            source: getParam("source"),
        };
    }, [query]);

    const razorpayNotes = useMemo(() => {
        const notes = {
            name: paymentData.name,
            phone: paymentData.phone,
            email: paymentData.email,
            pan_number: paymentData.pan_number,
            amount: paymentData.amount,
            campainerName: paymentData.campainerName,
            taxHouseNumber: paymentData.taxHouseNumber,
            taxStreet: paymentData.taxStreet,
            taxCity: paymentData.taxCity,
            taxState: paymentData.taxState,
            taxPincode: paymentData.taxPincode,
            panno: paymentData.panno,
            dob: paymentData.dob,
            campaignerMob: paymentData.campaignerMob,
            taxLocation: paymentData.taxLocation,
        };
        // Which ad page the donation came from. Razorpay rejects more than 15 notes, so it takes the
        // place of pan_number, which the donation form never fills (the PAN is sent as "panno").
        if (paymentData.source) {
            delete notes.pan_number;
            notes.source = paymentData.source;
        }
        return notes;
    }, [paymentData]);

    const [orderConfirmId, setOrderConfirmId] = useState(null)
    const Toast = useToast();
    const navigate = useNavigate();
    const [paymentStatus, setPaymentStatus] = useState('');
    useEffect(() => {
        if (!id) return;
        if (prevId.current !== null && prevId.current === id) return;

        prevId.current = id;

        const loadRazorpayScript = () => {
            return new Promise((resolve) => {
                const script = document.createElement("script");
                script.src = "https://checkout.razorpay.com/v1/checkout.js";
                script.async = true;
                script.onload = () => resolve(true);
                script.onerror = () => resolve(false);
                document.body.appendChild(script);
            });
        };

        const openRazorpay = async () => {
            const isLoaded = await loadRazorpayScript();
            if (!isLoaded) {
                console.error("Failed to load Razorpay script.");
                return;
            }

            const options = {
                key: process.env.REACT_APP_RZP_KEY,
                currency: "INR",
                name: "Hare Krishna Movement Chennai",
                description: "Mandir Nirmana Seva",
                order_id: id,
                handler: function (response) {
                    setOrderConfirmId(response.razorpay_payment_id)
                     ReactPixel.track('Purchase', {
                        value: Number(paymentData.amount), // Sends the exact donation amount
                        currency: 'INR',
                        content_name: 'Donation',
                        order_id: response.razorpay_payment_id // Tracks unique transaction ID
                    });
                    // "replace" stops Back from reopening checkout.
                    const sqft = Math.floor(Number(paymentData.amount) / SQFT_PRICE);
                    navigate('/thank-you', {
                        replace: true,
                        state: {
                            name: paymentData.name,
                            email: paymentData.email,
                            seva: sqft > 0 ? `${sqft} Sq. Ft. Seva` : '',
                            amount: paymentData.amount,
                            campaignsid: paymentData.campaignsid,
                        },
                    });
                },
                prefill: {
                    name: paymentData.name || '',
                    email: paymentData.email || '',
                    contact: paymentData.phone || '',
                },
                notes: { ...razorpayNotes },
                theme: { color: "#3399cc" },
            };

            const rzp1 = new window.Razorpay(options);
            rzp1.open();
            rzp1.on("payment.failed", function (response) {
                console.error("Payment failed:", response);
                Toast({ title: "Payment Failed", status: "error", duration: 5000, isClosable: true });
                setPaymentStatus('failure');
            });
        };

        openRazorpay();
    }, [id, paymentData, Toast, navigate]);

    // ---------------------------------------------
    // FAILURE VIEW
    // ---------------------------------------------
    if (paymentStatus === 'failure') {
        return (
            <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="100vh" bg="gray.50" p={4}>
                <Box bg="white" p={8} borderRadius="xl" boxShadow="lg" textAlign="center" maxW="400px">
                    <Icon as={FaCheckCircle} color="red.500" w={12} h={12} mb={4} style={{ transform: 'rotate(45deg)' }} />
                    <Heading size="md" mb={2} color="gray.800">Payment Failed</Heading>
                    <Text color="gray.600" mb={6}>Unfortunately, your transaction could not be completed.</Text>
                    <Button colorScheme="red" onClick={() => navigate(paymentData.source ? `/donate/${paymentData.source}` : `/${paymentData.campaignsid}`)}>
                        Try Again
                    </Button>
                </Box>
            </Box>
        );
    }

    // ---------------------------------------------
    // LOADING VIEW
    // ---------------------------------------------
    return (
        <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="100vh" bg="white">
            <Spinner size="xl" thickness="4px" speed="0.65s" color="blue.500" emptyColor="gray.200" />
            <Text mt={4} fontSize="lg" fontWeight="medium" color="gray.600">
                Securely processing your donation...
            </Text>
        </Box>
    );
};

export default PaymentPage;