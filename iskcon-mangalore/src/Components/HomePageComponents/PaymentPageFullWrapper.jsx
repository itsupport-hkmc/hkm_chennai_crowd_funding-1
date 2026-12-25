// src/Pages/PaymentPageFullWrapper.jsx
import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchSingleUser, postPaymentFormData } from "../../Redux/clientSlices/clientUsers";
import DonationPage from "./DonationPage";

// "source" is set only on the ad landing pages (/donate/meta, /donate/google).
const PaymentPageFullWrapper = ({ source }) => {
    const { id = "" } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // ✅ get campaign data from router state
    const loadedCampaign = useSelector((state) => state.clientUsers.getSingleUser?.campaignDetails);
    // Router state is missing when the donate link is opened directly, so use the loaded campaign then.
    // Only accept the campaign in this URL, so a donation never carries another campaigner's name.
    const campaignDetails = [location.state?.getSingleUser?.campaignDetails, loadedCampaign]
        .find((campaign) => id && campaign?.id === id);
    const hasCampaign = Boolean(campaignDetails);

    useEffect(() => {
        if (id && !hasCampaign) dispatch(fetchSingleUser(id));
    }, [dispatch, id, hasCampaign]);

    const [amount, setAmount] = useState(0);
    const [errors, setErrors] = useState({});

    // ✅ 1. State for loading status
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        mobileno: "",
        country: "Indian",
        pincode: "",
        panno: "",
        address: "",
        city: "",
        state: "",
        username: "",
        prasadRequired: false,
        taxExemption: false,
        isanonymous: false,
    });

    const handleOnChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // ✅ 2. Prevent double submission if already loading
        if (isLoading) return;

        // ✅ 3. Activate Loader and Grey out button
        setIsLoading(true);

        // The donor can submit before the campaign has loaded, so make sure we have it
        let campaign = campaignDetails;
        if (id && !campaign) {
            const res = await dispatch(fetchSingleUser(id));
            campaign = res?.payload?.campaignDetails;
        }
        const campainerName = campaign?.campaignName || (source ? "ISKCON Chennai" : "#Campainer Name");

        const payload = { ...formData, campainerName, amount, campaignsid: id };

        dispatch(postPaymentFormData(payload))
            .then((res) => {
                const orderId = res?.payload?.order?.id;
                if (orderId) {
                    const params = new URLSearchParams({
                        name: formData.username || "",
                        phone: formData.mobileno || "",
                        email: formData.email || "",
                        seva: "Mandir Nirmana Seva",
                        amount: formData.amount || amount,
                        campaignsid: id,
                        taxHouseNumber: formData.taxHouseNumber || "",
                        taxStreet: formData.taxStreet || "",
                        taxCity: formData.taxCity || "",
                        taxState: formData.taxState || "",
                        taxPincode: formData.taxPincode || "",
                        taxLocation: formData.taxLocation || "",
                        panno: formData.panno || "",
                        dob: formData.dob || "",
                        campainerName,
                        campaignerMob: campaign?.phoneno || "",
                        ...(source ? { source } : {})
                    });
                    navigate(`/payment/${orderId}?${params.toString()}`);
                } else {
                    setIsLoading(false);
                }
            })
            .catch((err) => {
                console.error("Payment Error:", err);
                setIsLoading(false);
            });
    };

    return (
        <>
            {/* Ad pages stay out of search results */}
            {source && <meta name="robots" content="noindex, nofollow" />}

            {/* ✅ 4. Full Screen Loader Overlay */}
            {isLoading && (
                <div style={styles.overlay}>
                    <div style={styles.loaderBox}>
                        <div style={styles.spinner}></div>
                        <h3 style={styles.loadingText}>Please wait...</h3>
                        <p style={styles.loadingSubText}>
                            We are processing your request and taking you to the next step soon.
                        </p>
                    </div>
                </div>
            )}

            <DonationPage
                amount={amount}
                setAmount={setAmount}
                handleSubmit={handleSubmit}
                handleOnChange={handleOnChange}
                formData={formData}
                errors={errors}
                setPaymentModel={() => navigate(-1)}
                setFormData={setFormData}
                campaignerName={campaignDetails?.campaignName || "ISKCON Chennai"}
                campaignerPhoto={campaignDetails?.imgurl || "/images/campaigner.jpg"}
                campaignDetails={campaignDetails}
                // ✅ 5. Pass isLoading prop to DonationPage so it can disable the button
                isLoading={isLoading}
                hideCampaigner={Boolean(source)}
            />
        </>
    );
};

// Styles for the loader
const styles = {
    overlay: {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
    },
    loaderBox: {
        backgroundColor: "#fff",
        padding: "30px",
        borderRadius: "12px",
        textAlign: "center",
        boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        maxWidth: "90%",
        width: "400px",
    },
    spinner: {
        border: "5px solid #f3f3f3",
        borderTop: "5px solid #d35400",
        borderRadius: "50%",
        width: "40px",
        height: "40px",
        animation: "spin 1s linear infinite",
        margin: "0 auto 15px auto",
    },
    loadingText: {
        margin: "0 0 10px 0",
        fontSize: "1.2rem",
        color: "#333",
        fontWeight: "600"
    },
    loadingSubText: {
        margin: 0,
        color: "#666",
        fontSize: "0.95rem",
        lineHeight: "1.4"
    }
};

const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
document.head.appendChild(styleSheet);

export default PaymentPageFullWrapper;