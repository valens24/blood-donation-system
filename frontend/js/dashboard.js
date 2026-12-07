// ==========================================
// BLOOD DONATION SYSTEM
// MANAGEMENT DASHBOARD JAVASCRIPT
// ==========================================

const API = "http://localhost:5000/api";

// ==========================================
// 1. DASHBOARD STATISTICS
// ==========================================

async function loadStats() {
    try {
        const response = await fetch(`${API}/stats`);
        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Failed to load statistics");
        }

        document.getElementById("totalDonors").textContent = result.stats.totalDonors;
        document.getElementById("totalRequests").textContent = result.stats.totalRequests;
        document.getElementById("pendingRequests").textContent = result.stats.pendingRequests;
        document.getElementById("fulfilledRequests").textContent = result.stats.fulfilledRequests;

    } catch (error) {
        console.error("Statistics error:", error);
    }
}

// ==========================================
// 2. HTML ESCAPE FUNCTION
// ==========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// ==========================================
// 3. LOAD DONORS
// ==========================================

async function loadDonors() {
    try {
        const response = await fetch(`${API}/donors`);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Failed to load donors");
        }

        const donors = Array.isArray(result) ? result : result.donors || [];
        const donorTable = document.getElementById("donorTable");

        if (!donorTable) return;

        if (donors.length === 0) {
            donorTable.innerHTML = `
                <tr><td colspan="7">No donors registered yet.</td></tr>
            `;
            return;
        }

        donorTable.innerHTML = donors.map(donor => `
            <tr>
                <td>${escapeHTML(donor.name)}</td>
                <td>${escapeHTML(donor.phone)}</td>
                <td>${escapeHTML(donor.email || "N/A")}</td>
                <td>${escapeHTML(donor.bloodGroup)}</td>
                <td>${escapeHTML(donor.location)}</td>
                <td>${escapeHTML(donor.availability || "Available")}</td>
                <td>
                    <button type="button" onclick="deleteDonor('${escapeHTML(donor._id)}')">
                        Delete
                    </button>
                </td>
            </tr>
        `).join("");

    } catch (error) {
        console.error("Donors loading error:", error);
    }
}

// ==========================================
// 4. FILTER DONORS
// ==========================================

function filterDonors() {
    const searchInput = document.getElementById("donorSearch");
    const bloodFilter = document.getElementById("bloodFilter");

    const searchValue = searchInput ? searchInput.value.toLowerCase() : "";
    const bloodValue = bloodFilter ? bloodFilter.value : "";

    document.querySelectorAll("#donorTable tr").forEach(row => {
        const text = row.textContent.toLowerCase();
        const bloodGroup = row.cells[3] ? row.cells[3].textContent.trim() : "";

        row.style.display =
            text.includes(searchValue) &&
            (!bloodValue || bloodGroup === bloodValue) ? "" : "none";
    });
}

// ==========================================
// 5. LOAD BLOOD REQUESTS
// ==========================================

async function loadRequests() {
    try {
        const response = await fetch(`${API}/requests`);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Failed to load requests");
        }

        const requests = Array.isArray(result) ? result : result.requests || [];
        const requestTable = document.getElementById("requestTable");

        if (!requestTable) return;

        if (requests.length === 0) {
            requestTable.innerHTML = `
                <tr><td colspan="9">No blood requests found.</td></tr>
            `;
            return;
        }

        requestTable.innerHTML = requests.map(request => `
            <tr>
                <td>${escapeHTML(request.patientName)}</td>
                <td>${escapeHTML(request.hospital)}</td>
                <td>${escapeHTML(request.bloodGroup)}</td>
                <td>${escapeHTML(request.units)}</td>
                <td>${escapeHTML(request.contact)}</td>
                <td>${escapeHTML(request.location)}</td>
                <td>${escapeHTML(request.urgency)}</td>
                <td>${escapeHTML(request.status)}</td>
                <td>
                    ${request.status === "Pending" ? `
                        <button type="button"
                            onclick="updateRequestStatus('${escapeHTML(request._id)}', 'Fulfilled')">
                            Mark Fulfilled
                        </button>
                    ` : ""}
                    <button type="button"
                        onclick="deleteRequest('${escapeHTML(request._id)}')">
                        Delete
                    </button>
                </td>
            </tr>
        `).join("");

    } catch (error) {
        console.error("Requests loading error:", error);
    }
}

// ==========================================
// 6. ADD BLOOD REQUEST
// ==========================================

const requestForm = document.getElementById("requestForm");

if (requestForm) {
    requestForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = document.getElementById("requestSubmit");

        const requestData = {
            patientName: document.getElementById("patientName").value.trim(),
            hospital: document.getElementById("hospital").value.trim(),
            bloodGroup: document.getElementById("requestBloodGroup").value,
            units: Number(document.getElementById("requestUnits").value),
            contact: document.getElementById("requestContact").value.trim(),
            location: document.getElementById("requestLocation").value.trim(),
            urgency: document.getElementById("requestUrgency").value
        };

        try {
            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Submitting...";
            }

            const response = await fetch(`${API}/requests`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to submit request");
            }

            alert("Blood request added successfully!");
            requestForm.reset();
            await refreshDashboard();

        } catch (error) {
            console.error("Request submission error:", error);
            alert(error.message || "Something went wrong.");

        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Submit Request";
            }
        }
    });
}

// ==========================================
// 7. DELETE DONOR
// ==========================================

async function deleteDonor(id) {
    if (!confirm("Are you sure you want to delete this donor?")) return;

    try {
        const response = await fetch(`${API}/donors/${encodeURIComponent(id)}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to delete donor");
        }

        alert("Donor deleted successfully!");
        await refreshDashboard();

    } catch (error) {
        console.error("Delete donor error:", error);
        alert(error.message || "Unable to delete donor.");
    }
}

// ==========================================
// 8. UPDATE REQUEST STATUS
// ==========================================

async function updateRequestStatus(id, status) {
    try {
        const response = await fetch(
            `${API}/requests/${encodeURIComponent(id)}/status`,
            {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to update request");
        }

        alert("Request status updated successfully!");
        await refreshDashboard();

    } catch (error) {
        console.error("Update status error:", error);
        alert(error.message || "Unable to update request status.");
    }
}

// ==========================================
// 9. DELETE BLOOD REQUEST
// ==========================================

async function deleteRequest(id) {
    if (!confirm("Are you sure you want to delete this blood request?")) return;

    try {
        const response = await fetch(`${API}/requests/${encodeURIComponent(id)}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to delete request");
        }

        alert("Blood request deleted successfully!");
        await refreshDashboard();

    } catch (error) {
        console.error("Delete request error:", error);
        alert(error.message || "Unable to delete request.");
    }
}

// ==========================================
// 10. REFRESH DASHBOARD
// ==========================================

async function refreshDashboard() {
    await Promise.all([
        loadStats(),
        loadDonors(),
        loadRequests()
    ]);
}

// ==========================================
// 11. INITIALIZE DASHBOARD
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
    const donorSearch = document.getElementById("donorSearch");
    const bloodFilter = document.getElementById("bloodFilter");

    if (donorSearch) {
        donorSearch.addEventListener("input", filterDonors);
    }

    if (bloodFilter) {
        bloodFilter.addEventListener("change", filterDonors);
    }

    refreshDashboard();
});
