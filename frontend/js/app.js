
// ==========================================
// BLOOD DONATION SYSTEM
// Frontend JavaScript
// ==========================================


// ==========================================
// 1. DONOR REGISTRATION
// ==========================================

const donorForm = document.getElementById("donorForm");
const donorMessage = document.getElementById("donorMessage");

if (donorForm) {
    donorForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = donorForm.querySelector(
            'button[type="submit"]'
        );

        const donorData = {
            name: document.getElementById("name").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            email: document.getElementById("email").value.trim(),
            bloodGroup: document.getElementById("bloodGroup").value,
            location: document.getElementById("location").value.trim()
        };

        try {
            submitButton.disabled = true;
            submitButton.textContent = "Registering...";

            donorMessage.textContent = "Submitting your registration...";
            donorMessage.style.color = "#555";

            const response = await fetch("/api/donors", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(donorData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to register donor."
                );
            }

            donorMessage.textContent =
                "Registration successful! Thank you for becoming a donor.";

            donorMessage.style.color = "green";

            donorForm.reset();

        } catch (error) {
            console.error("Donor registration error:", error);

            donorMessage.textContent =
                error.message || "Something went wrong. Please try again.";

            donorMessage.style.color = "red";

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Register as Donor";
        }
    });
}


// ==========================================
// 2. PUBLIC BLOOD REQUEST
// ==========================================

const requestForm = document.getElementById("requestForm");

const publicRequestMessage = document.getElementById(
    "publicRequestMessage"
);

if (requestForm) {
    requestForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = document.getElementById(
            "publicRequestSubmit"
        );

        const requestData = {
            patientName: document.getElementById("patientName").value.trim(),

            hospital: document.getElementById("hospital").value.trim(),

            bloodGroup: document.getElementById(
                "requestBloodGroup"
            ).value,

            units: Number(
                document.getElementById("requestUnits").value
            ),

            contact: document.getElementById(
                "requestContact"
            ).value.trim(),

            location: document.getElementById(
                "requestLocation"
            ).value.trim(),

            urgency: document.getElementById(
                "requestUrgency"
            ).value
        };

        try {
            submitButton.disabled = true;
            submitButton.textContent = "Submitting Request...";

            publicRequestMessage.textContent =
                "Submitting your blood request...";

            publicRequestMessage.style.color = "#555";

            const response = await fetch("/api/requests", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(requestData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to submit blood request."
                );
            }

            publicRequestMessage.textContent =
                "Blood request submitted successfully! Your request has been recorded.";

            publicRequestMessage.style.color = "green";

            requestForm.reset();

        } catch (error) {
            console.error("Blood request error:", error);

            publicRequestMessage.textContent =
                error.message || "Something went wrong. Please try again.";

            publicRequestMessage.style.color = "red";

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Submit Blood Request";
        }
    });
}
