import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { fetchSingleUser, postPaymentFormData } from "../Redux/clientSlices/clientUsers";
import avatar from "../assets/images/Avatar-PNG-Image.webp";
import ddd_poster_mob from "../assets/images/ddd_poster_mob.png";
import temple_main1 from "../assets/images/Front_View_from_AP.jpg";
import temple_main2 from "../assets/images/Top_Valley_View.jpg";
import temple_main3 from "../assets/images/Top_View.jpg";
import {
    Box,
    IconButton,
    Flex,
    Button,
    useBreakpointValue,
    Text,
    Icon,
    Stack,
    VStack,
    HStack,
    Progress,
    Grid,
    Image,
    Divider,
    Badge,
    List,
    ListItem,
    Avatar,
    Spacer,
} from "@chakra-ui/react";
import { FaArrowUp, FaMapMarkerAlt, FaLandmark, FaUserFriends, FaPhoneAlt, FaClock, FaHandHoldingHeart } from "react-icons/fa";

import DottedAnimation from "../Components/DottedAnimation";
import PageNotFound from "../Components/HomePageComponents/PageNotFound";
import DetailPageHeader from "../Components/HomePageComponents/DetailPageHeader";
import Funders from "../Components/HomePageComponents/Funders";
import { campaign } from "../constants/homePage";
import CapaignerProgressBox from "../Components/HomePageComponents/CapaignerProgressBox";
import PaymentPageFull from "../Components/HomePageComponents/PaymentPageFull";
import AdditionalDetails from "../Components/HomePageComponents/AdditionalDetails";
import CampaignTabs from "../Components/HomePageComponents/Tabs";
import ProjectVedio from "../Components/HomePageComponents/ProjectVedio";
import Fotter from "../Components/HomePageComponents/Fotter";
import PoppinFont from "../Components/HomePageComponents/PoppinFont";
import VCMTopHeaderTab from "../Components/HomePageComponents/VCMTopHeaderTab";
import img_annadanam from "../assets/images/annadanam_hall_1.png";
import img_festival from "../assets/images/festival_hall_1.png";
import img_kalamadhuryam from "../assets/images/kalamadhuryam_1.png";
import img_harinam from "../assets/images/harinaam_mandap_1.png";
import img_icvk from "../assets/images/icvk_1.png";
import img_gitalife from "../assets/images/gita_life_1.png";
import TestimonialSection from "../Components/HomePageComponents/TestimonialSection";
import DonorPrivilegeSection from "../Components/HomePageComponents/DonorPrivilegeSection";
import WhyDonateQuotes from "../Components/HomePageComponents/WhyDonateQuotes";
import FAQComponent from "../Components/HomePageComponents/FAQComponent";
import RecentContributors from "../Components/HomePageComponents/RecentContributors";
import PrabhupadaSection from "../Components/HomePageComponents/PrabhupadaSection";
import PrabhupadaQuoteCTA from "../Components/HomePageComponents/PrabhupadaQuoteCTA";
import FooterSection from "../Components/HomePageComponents/FooterSection";
import DonateNowButton from "../Components/HomePageComponents/DonateNowButton";
import DonationBottomBar from "../Components/HomePageComponents/DonationBottomBar";
import TempleBlueprintSection from "../Components/HomePageComponents/TempleBlueprintSection";
import TemplePurposeSection from "../Components/HomePageComponents/TemplePurposeSection";
import TempleFeaturesSplitScroll from "../Components/HomePageComponents/TempleFeaturesSplitScroll";
import TempleHighlights from "../Components/HomePageComponents/TempleHighlights";
import DailyGoalSection from "../Components/HomePageComponents/DailyGoalSection";
import DonorGrid from "../Components/HomePageComponents/DonorGrid";
import DonorWall from "../Components/HomePageComponents/DonorWall";
import WallOfDevotion from "../Components/HomePageComponents/WallOfDevotion";
import WallOfDevotion_Engraved from "../Components/HomePageComponents/WallOfDevotion_Engraved";

// Theme Colors
const NAVY = "#082032";
const BEIGE = "#FFFFFF";
const GOLD = "#D4AF37";
const CORAL = "#F28A7E";
const URGENT_RED = "#E63946";
const TEXT_DARK = "#1A1A1A";
const TEXT_MUTED = "#444444";

// Trust Strip
const TrustStrip = () => (
    <Box w="100%" bg={BEIGE} borderBottom="1px solid rgba(0,0,0,0.06)" py={3} fontFamily="'Lora', serif">
        <Flex
            maxW="1200px"
            mx="auto"
            justify={["center", "center", "flex-start"]}
            gap={[4, 8, 12]}
            flexWrap="wrap"
            px={4}
            fontFamily="'Lora', serif"
        >
            <Flex align="center" gap={2}>
                <Icon as={FaMapMarkerAlt} color={NAVY} />
                <Text fontSize="xs" fontWeight="700" color={TEXT_MUTED} textTransform="uppercase">
                    Thiruvanmiyur, Chennai
                </Text>
            </Flex>
            <Flex align="center" gap={2}>
                <Icon as={FaUserFriends} color={NAVY} />
                <Text fontSize="xs" fontWeight="700" color={TEXT_MUTED} textTransform="uppercase">
                    5,000+ Supporters
                </Text>
            </Flex>
            <Flex align="center" gap={2}>
                <Icon as={FaLandmark} color={NAVY} />
                <Text fontSize="xs" fontWeight="700" color={TEXT_MUTED} textTransform="uppercase">
                    Tax Benefits (80G)
                </Text>
            </Flex>
        </Flex>
    </Box>
);

// Urgency Bar
const UrgencyBar = () => (
    <Box bg={NAVY} w="100%" py={2} px={4}>
        <Flex maxW="1200px" mx="auto" justify="center" align="center" gap={2}>
            <Icon as={FaClock} color={URGENT_RED} />
            <Text color="white" fontSize="sm" fontWeight="bold" fontFamily="'Inter', sans-serif">
                Donate <Text as="span" color={URGENT_RED}>1 SQFT</Text> & Receive Maha Prasadam at your home
            </Text>
        </Flex>
    </Box>
);

// Main Component
const HomeSinglePage = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLoading, getSingleUser } = useSelector((state) => state.clientUsers);
    const isMobile = useBreakpointValue({ base: true, lg: false });

    const [amount, setAmount] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [paymentModel, setPaymentModel] = useState(false);
    const [errors, setErrors] = useState("");

    const [formData, setFormData] = useState({
        email: "", mobileno: "", country: "Indian", pincode: "", panno: "",
        address: "", taxPincode: "", houseNumber: "", city: "", state: "",
        street: "", dob: "", amount: amount, username: "", campaignsid: id,
        prasadRequired: false, taxExemption: false, isanonymous: false,
        taxCity: "", taxState: "", taxHouseNumber: "", taxStreet: "",
    });

    useEffect(() => { dispatch(fetchSingleUser(id)); }, [dispatch, id]);
    useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, []);

    const handleClick = () => {
        if (amount === null) return setErrorMessage("Please enter an amount");
        if (amount < 500) return setErrorMessage("Minimum contribution amount is INR 500");
        setErrorMessage("");
        setPaymentModel(true);
        setFormData(prev => ({ ...prev, amount: amount, campaignsid: id }));
    };

    if (getSingleUser?.status === 404) return <PageNotFound />;

    if (paymentModel) {
        return (
            <PaymentPageFull
                amount={amount}
                handleSubmit={(e) => e.preventDefault()}
                handleOnChange={() => {}}
                formData={formData}
                errors={errors}
                setPaymentModel={setPaymentModel}
                setFormData={setFormData}
            />
        );
    }

    const cd = getSingleUser?.campaignDetails || {};
    const PRICE_PER_SQFT = 5001;
    const goalAmount = cd.targetAmount || 0;
    const raisedAmount = cd.raisedtotal || 0;
    const goalSqft = PRICE_PER_SQFT ? Math.round(goalAmount / PRICE_PER_SQFT) : 0;
    const raisedSqft = PRICE_PER_SQFT ? Math.round(raisedAmount / PRICE_PER_SQFT) : 0;
    const finalPercent = goalSqft > 0 ? Math.min(100, Math.round((raisedSqft / goalSqft) * 100)) : 0;

    return (
        <Box w="100%" minH="100vh" bg={BEIGE} fontFamily="'Lora', serif" position="relative">
            <PoppinFont />
            <DetailPageHeader getSingleUser={getSingleUser} />
            <TrustStrip />

            {/* HERO */}
            <Box as="section" pt={[4, 10, 14]} pb={[8, 10]}>
                <Flex direction="column" align="center" maxW="1200px" mx="auto" px={[4, 6]}>
                    <Text fontSize="lg" fontFamily="'Lora', serif" color={NAVY}>
                        A message from the campaigner
                    </Text>
                    <Text fontFamily="'Inter', sans-serif" fontStyle="italic" textAlign="center" color={TEXT_DARK}>
                        “Whatever you give in charity - do that as an offering to Me.” — Bhagavad-Gita 9.27
                    </Text>
                </Flex>
            </Box>

            {/* PROGRESS */}
            <Box w="100%" mt={[6, 8]}>
                <Stack direction={["column", "row"]} align="center" spacing={4} w={["100%", "80%", "60%"]} mx="auto">
                    <Text fontWeight={800} color={NAVY} fontSize="lg" fontFamily="'Lora', serif">GOAL:</Text>
                    <Box flex="1" w="100%">
                        <Progress
                            value={finalPercent}
                            size="lg"
                            borderRadius="40px"
                            bg="rgba(0,0,0,0.04)"
                            sx={{ "& > div": { bg: URGENT_RED } }}
                        />
                    </Box>
                </Stack>
            </Box>

            {/* Sqft Status */}
            <Box mt={6} textAlign="center">
                <Text fontFamily="'Inter', sans-serif" fontSize="lg" color={TEXT_DARK} fontWeight={600}>
                    <Text as="span" color={URGENT_RED}>{finalPercent}%</Text> ({raisedSqft.toLocaleString()} Sq Ft) of{" "}
                    <Text as="span" color={URGENT_RED}>{goalSqft.toLocaleString()}</Text> raised
                </Text>
            </Box>

            <TempleHighlights />
            <TestimonialSection />
            <DonorPrivilegeSection />
            <RecentContributors getSingleUser={getSingleUser} />
            <DonateNowButton getSingleUser={getSingleUser} />
            <WallOfDevotion_Engraved />
            <WhyDonateQuotes />
            <FAQComponent />
            <PrabhupadaSection />
            <PrabhupadaQuoteCTA />
            <FooterSection />
            <DonationBottomBar />
        </Box>
    );
};

export default HomeSinglePage;