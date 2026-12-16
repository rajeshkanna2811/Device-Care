
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENT REFERENCES
    // =====================================

    const batteryForm = document.getElementById("batteryForm");
    const batteryFile = document.getElementById("batteryFile");
    const fileName = document.getElementById("fileName");
    const batteryMessage = document.getElementById("batteryMessage");

    const copyCommand = document.getElementById("copyCommand");
    const copyMessage = document.getElementById("copyMessage");

    const batteryResults = document.getElementById("batteryResults");
    const resetBattery = document.getElementById("resetBattery");

    // =====================================
    // COPY WINDOWS BATTERY COMMAND
    // =====================================

    if (copyCommand) {
        copyCommand.addEventListener("click", async () => {

            try {
                await navigator.clipboard.writeText(
                    "powercfg /batteryreport"
                );

                copyMessage.textContent = "Command copied successfully!";
                copyMessage.className = "helper-message";

            } catch (error) {

                copyMessage.textContent =
                    "Copy unavailable. Please copy the command manually.";

            }

        });
    }

    // =====================================
    // SHOW SELECTED FILE
    // =====================================

    if (batteryFile) {
        batteryFile.addEventListener("change", () => {

            const file = batteryFile.files[0];

            fileName.textContent = file
                ? file.name
                : "No file selected";

            batteryMessage.textContent = "";
            batteryMessage.classList.remove("success");

            if (batteryResults) {
                batteryResults.hidden = true;
            }

        });
    }

    // =====================================
    // PARSE BATTERY CAPACITY
    // =====================================

    function parseCapacity(value) {

        const text = value
            .replace(/,/g, "")
            .trim();

        const match = text.match(
            /^(\d+(?:\.\d+)?)\s*(mWh|Wh)?$/i
        );

        if (!match) {
            return null;
        }

        let amount = Number(match[1]);

        const unit = (match[2] || "mWh").toLowerCase();

        if (!Number.isFinite(amount) || amount <= 0) {
            return null;
        }

        // Convert Wh into mWh for consistent calculation.
        if (unit === "wh") {
            amount *= 1000;
        }

        return amount;
    }

    // =====================================
    // EXTRACT WINDOWS BATTERY INFORMATION
    // =====================================

    function extractBatteryCapacities(reportHTML) {

        const parser = new DOMParser();

        const report = parser.parseFromString(
            reportHTML,
            "text/html"
        );

        // Detect invalid HTML or unrelated files.
        if (
            !report.querySelector("html") ||
            !report.body
        ) {
            throw new Error("The uploaded file is not a valid HTML report.");
        }

        const tables = Array.from(
            report.querySelectorAll("table")
        );

        let designCapacity = null;
        let fullCapacity = null;

        for (const table of tables) {

            const rows = Array.from(
                table.querySelectorAll("tr")
            );

            for (const row of rows) {

                const cells = Array.from(
                    row.querySelectorAll("td, th")
                );

                if (cells.length < 2) {
                    continue;
                }

                const label = cells[0].textContent
                    .trim()
                    .toLowerCase()
                    .replace(/\s+/g, " ");

                const value = cells[1].textContent.trim();

                if (label.includes("design capacity")) {

                    designCapacity = parseCapacity(value);

                }

                if (label.includes("full charge capacity")) {

                    fullCapacity = parseCapacity(value);

                }

            }

            if (designCapacity && fullCapacity) {
                break;
            }

        }

        if (!designCapacity || !fullCapacity) {

            throw new Error(
                "Battery capacity information was not found. Upload the original Windows battery-report.html file."
            );

        }

        if (fullCapacity > designCapacity * 1.5) {

            throw new Error(
                "The battery capacity values appear inconsistent. Please check your report."
            );

        }

        return {
            designCapacity,
            fullCapacity
        };

    }

    // =====================================
    // FORMAT CAPACITY
    // =====================================

    function formatCapacity(value) {

        return (
            Math.round(value).toLocaleString("en-IN") +
            " mWh"
        );

    }

    // =====================================
    // CALCULATE BATTERY HEALTH
    // =====================================

    function calculateBatteryHealth(design, full) {

        const health = (full / design) * 100;

        const wear = Math.max(0, 100 - health);

        return {
            health,
            wear
        };

    }

    // =====================================
    // DISPLAY BATTERY RESULTS
    // =====================================

    function displayBatteryResults(design, full) {

        const result = calculateBatteryHealth(
            design,
            full
        );

        const health = result.health;
        const wear = result.wear;

        const healthValue = document.getElementById("healthValue");
        const healthBadge = document.getElementById("healthBadge");
        const healthTitle = document.getElementById("healthTitle");
        const healthDescription =
            document.getElementById("healthDescription");

        const designElement =
            document.getElementById("designCapacity");

        const fullElement =
            document.getElementById("fullCapacity");

        const wearElement =
            document.getElementById("wearValue");

        // Check that the result elements exist.
        if (
            !healthValue ||
            !healthBadge ||
            !healthTitle ||
            !healthDescription ||
            !designElement ||
            !fullElement ||
            !wearElement
        ) {
            throw new Error(
                "Battery results section is missing required HTML elements."
            );
        }

        // Display capacity values.
        designElement.textContent = formatCapacity(design);
        fullElement.textContent = formatCapacity(full);

        // Display health and wear.
        healthValue.textContent = health.toFixed(2) + "%";
        wearElement.textContent = wear.toFixed(2) + "%";

        // Reset previous badge styles.
        healthBadge.className = "health-badge";

        // Determine battery condition.
        if (health >= 80) {

            healthBadge.textContent = "GOOD";

            healthTitle.textContent =
                "Battery condition looks good";

            healthDescription.textContent =
                "Your battery retains at least 80% of its original design capacity.";

        } else if (health >= 60) {

            healthBadge.textContent = "FAIR";
            healthBadge.classList.add("warning");

            healthTitle.textContent =
                "Battery capacity has decreased";

            healthDescription.textContent =
                "Your battery has noticeable capacity loss. Monitor its performance.";

        } else {

            healthBadge.textContent = "LOW";
            healthBadge.classList.add("critical");

            healthTitle.textContent =
                "Battery capacity is significantly reduced";

            healthDescription.textContent =
                "Consider having your battery checked by a qualified technician.";

        }

        // Handle capacity above original design value.
        if (health > 100) {

            healthTitle.textContent =
                "Reported capacity exceeds design capacity";

            healthDescription.textContent =
                "The reported full charge capacity is above the design capacity. This can happen due to estimation or calibration differences. Interpret the result cautiously.";

        }

        // Show results.
        batteryResults.hidden = false;

        batteryResults.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

    // =====================================
    // UPLOAD AND ANALYSE BATTERY REPORT
    // =====================================

    if (batteryForm) {

        batteryForm.addEventListener("submit", async (event) => {

            event.preventDefault();

            batteryMessage.textContent = "";
            batteryMessage.classList.remove("success");

            batteryResults.hidden = true;

            const file = batteryFile.files[0];

            if (!file) {

                batteryMessage.textContent =
                    "Please select your battery report first.";

                return;

            }

            // Validate file extension.
            if (!/\.(html|htm)$/i.test(file.name)) {

                batteryMessage.textContent =
                    "Invalid file. Please upload an HTML battery report.";

                return;

            }

            // Validate file size.
            if (file.size > 10 * 1024 * 1024) {

                batteryMessage.textContent =
                    "File is too large. Please upload a file smaller than 10 MB.";

                return;

            }

            try {

                batteryMessage.textContent =
                    "Analysing your battery report...";

                const reportHTML = await file.text();

                const capacities = extractBatteryCapacities(
                    reportHTML
                );

                displayBatteryResults(
                    capacities.designCapacity,
                    capacities.fullCapacity
                );

                batteryMessage.textContent =
                    "Battery report analysed successfully.";

                batteryMessage.classList.add("success");

            } catch (error) {

                console.error("Battery analysis error:", error);

                batteryMessage.textContent =
                    error.message ||
                    "Unable to analyse this battery report.";

            }

        });

    }

    // =====================================
    // RESET AND UPLOAD ANOTHER REPORT
    // =====================================

    if (resetBattery) {

        resetBattery.addEventListener("click", () => {

            batteryForm.reset();

            fileName.textContent = "No file selected";

            batteryMessage.textContent = "";
            batteryMessage.classList.remove("success");

            copyMessage.textContent = "";

            batteryResults.hidden = true;

            document.querySelector(".upload-panel")
                .scrollIntoView({
                    behavior: "smooth"
                });

        });

    }

});
