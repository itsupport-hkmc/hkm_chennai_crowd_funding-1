import { buildRazorpayNotes, MAX_RAZORPAY_NOTES } from "./razorpayNotes";

const donation = { name: "Donor", phone: "9000000000", campainerName: "Test Campaigner", campaignerMob: "9111111111" };

test("sends the campaigner name under both spellings", () => {
    const notes = buildRazorpayNotes(donation);
    expect(notes.campaignerName).toBe("Test Campaigner");
    expect(notes.campainerName).toBe("Test Campaigner");
    expect(notes.campaignerMob).toBe("9111111111");
    expect(notes).not.toHaveProperty("source");
});

test("ad page donations keep the campaigner name and carry the source", () => {
    const notes = buildRazorpayNotes({ ...donation, campainerName: "ISKCON Chennai", campaignerMob: "", source: "meta" });
    expect(notes.campaignerName).toBe("ISKCON Chennai");
    expect(notes.source).toBe("meta");
});

test.each([undefined, "meta", "google"])("stays within Razorpay's note limit (source: %s)", (source) => {
    expect(Object.keys(buildRazorpayNotes({ ...donation, source })).length).toBeLessThanOrEqual(MAX_RAZORPAY_NOTES);
});

test("trims stray spaces from the campaigner name", () => {
    expect(buildRazorpayNotes({ ...donation, campainerName: "Test Campaigner " }).campaignerName).toBe("Test Campaigner");
});
