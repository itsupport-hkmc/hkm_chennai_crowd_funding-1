// Razorpay rejects checkout when a payment has more than this many notes.
export const MAX_RAZORPAY_NOTES = 15;

// Notes attached to the Razorpay payment. Pabbly reads these from the payment webhook, so renaming
// or removing a key here can break a Pabbly step.
export const buildRazorpayNotes = (paymentData) => {
    const notes = {
        name: paymentData.name,
        phone: paymentData.phone,
        email: paymentData.email,
        amount: paymentData.amount,
        // For Pabbly's Lookup Table step. Trimmed because some campaign names are saved with a trailing
        // space. The misspelled key is kept as it was because Pabbly steps may still be mapped to it.
        campaignerName: (paymentData.campainerName || "").trim(),
        campainerName: paymentData.campainerName,
        taxHouseNumber: paymentData.taxHouseNumber,
        taxStreet: paymentData.taxStreet,
        taxCity: paymentData.taxCity,
        taxState: paymentData.taxState,
        taxPincode: paymentData.taxPincode,
        taxLocation: paymentData.taxLocation,
        panno: paymentData.panno,
        dob: paymentData.dob,
        campaignerMob: paymentData.campaignerMob,
    };
    // Which ad page the donation came from. There is no room for a 16th note, so it takes the place
    // of campaignerMob, which is always empty on ad pages because they have no campaigner.
    if (paymentData.source) {
        delete notes.campaignerMob;
        notes.source = paymentData.source;
    }
    return notes;
};
