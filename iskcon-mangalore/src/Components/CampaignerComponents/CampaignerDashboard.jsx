// src/pages/CampaignerDashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    Box,
    Text,
    VStack,
    Divider,
    Spinner,
    Center,
    useToast,
} from "@chakra-ui/react";
import { BE_API_URL } from "../../constants/homePage";


const BACKEND_URL = BE_API_URL; // ✅ safer config

const CampaignerDashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const toast = useToast();

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem("campaigner_jwt"); // ✅ match with login key name
                if (!token) {
                    toast({
                        title: "Please log in first",
                        description: "Your session expired or you are not logged in.",
                        status: "warning",
                        duration: 3000,
                    });
                    window.location.href = "/campaigner-login";
                    return;
                }

                // ✅ Get logged-in campaigner data using secure /me route
                const res = await axios.get(`${BACKEND_URL}/campaigner/me`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                setData(res.data);
            } catch (err) {
                console.error("Error fetching campaigner dashboard:", err);
                toast({
                    title: "Error",
                    description: "Unable to load your dashboard. Please try again later.",
                    status: "error",
                    duration: 3000,
                });

                if (err.response?.status === 401 || err.response?.status === 403) {
                    localStorage.removeItem("campaigner_jwt");
                    window.location.href = "/campaigner-login";
                }
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [toast]);

    if (loading)
        return (
            <Center minH="100vh" bg="#081229">
                <Spinner size="xl" color="gold" thickness="4px" />
            </Center>
        );

    if (!data)
        return (
            <Center minH="100vh" bg="#081229">
                <Text color="white" fontSize="lg">
                    No data found.
                </Text>
            </Center>
        );

    const { streak, badges, points, leaderboard, donors, campaigner } = data;

    return (
        <Box bg="#081229" minH="100vh" color="white" p={[4, 6, 8]}>
            <VStack spacing={10} maxW="900px" mx="auto">
                {/* 🌸 Lotus and Daily Seva
                <LotusVisualizer hasDonationToday={streak?.todayDonation || false} />
                <StreakCounter streak={streak?.currentStreak || 0} />

                <BadgeGallery badges={badges || []} />
                <ImpactVisualizer
                    completed={points?.totalSqft || 0}
                    target={(campaigner?.targetAmount || 0) / 5001}
                />
                <MilestoneBadges completedSqft={points?.totalSqft || 0} />

                <CampaignerPoints leaderboard={leaderboard || []} />

                <Divider borderColor="rgba(255,255,255,0.2)" />
                <DonorTable donors={donors || []} />

                <Text fontSize="sm" color="gray.400" mt={6}>
                    Hare Krishna 🙏 | Every square foot you inspire is a step closer to
                    Sri Krishna’s temple.
                </Text>*/}
            </VStack>
        </Box>
    );
};

export default CampaignerDashboard;
