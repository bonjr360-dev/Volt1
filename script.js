function calculateCurrent() {

    const powerInput = document.getElementById("power");
    const voltageInput = document.getElementById("voltage");
    const pfInput = document.getElementById("pf");
    const result = document.getElementById("result");

    if (!powerInput || !voltageInput || !pfInput || !result) return;

    const power = Number(powerInput.value);
    const voltage = Number(voltageInput.value);
    const pf = Number(pfInput.value);

    if (
        powerInput.value.trim() === "" ||
        voltageInput.value.trim() === "" ||
        pfInput.value.trim() === ""
    ) {
        result.textContent = "Please fill in all fields.";
        return;
    }

    if (!Number.isFinite(power) || power <= 0) {
        result.textContent =
            "Invalid Active Power. Please enter a value greater than 0 kW.";
        return;
    }

    if (!Number.isFinite(voltage) || voltage <= 0) {
        result.textContent =
            "Invalid Line Voltage. Please enter a value greater than 0 V.";
        return;
    }

    if (!Number.isFinite(pf) || pf <= 0 || pf > 1) {
        result.textContent =
            "Invalid Power Factor. PF must be greater than 0 and cannot exceed 1.";
        return;
    }

    const current = (power * 1000) /
        (Math.sqrt(3) * voltage * pf);

    result.textContent =
        "Current = " + current.toFixed(2) + " A";
}
function calculateSinglePhase() {

    const power = Number(document.getElementById("singlePower").value);
    const voltage = Number(document.getElementById("singleVoltage").value);
    const pf = Number(document.getElementById("singlePF").value);

    const result = document.getElementById("singleResult");

    if (
        document.getElementById("singlePower").value.trim() === "" ||
        document.getElementById("singleVoltage").value.trim() === "" ||
        document.getElementById("singlePF").value.trim() === ""
    ) {
        result.textContent = "Please fill in all fields.";
        return;
    }

    if (power <= 0 || voltage <= 0 || pf <= 0 || pf > 1 ||
        !Number.isFinite(power) ||
        !Number.isFinite(voltage) ||
        !Number.isFinite(pf)) {

        result.textContent = "Please enter valid values.";
        return;
    }

    const current = (power * 1000) / (voltage * pf);

    result.textContent = `Calculated Current: ${current.toFixed(2)} A`;
}

document.addEventListener("DOMContentLoaded", function () {

    const mode = document.getElementById("ohmsMode");
    const input1 = document.getElementById("ohmsInput1");
    const input2 = document.getElementById("ohmsInput2");
    const label1 = document.getElementById("ohmsLabel1");
    const label2 = document.getElementById("ohmsLabel2");
    const result = document.getElementById("ohmsResult");
    const button = document.getElementById("ohmsCalculateBtn");

    function updateInputs() {
        if (mode.value === "voltage") {
            label1.textContent = "Current (A)";
            label2.textContent = "Resistance (Ω)";
            input1.placeholder = "Enter current in amperes";
            input2.placeholder = "Enter resistance in ohms";
        } 
        else if (mode.value === "current") {
            label1.textContent = "Voltage (V)";
            label2.textContent = "Resistance (Ω)";
            input1.placeholder = "Enter voltage in volts";
            input2.placeholder = "Enter resistance in ohms";
        } 
        else {
            label1.textContent = "Voltage (V)";
            label2.textContent = "Current (A)";
            input1.placeholder = "Enter voltage in volts";
            input2.placeholder = "Enter current in amperes";
        }

        input1.value = "";
        input2.value = "";
        result.textContent = "Enter the required values.";
    }

    function calculateOhmsLaw() {
        const a = Number(input1.value);
        const b = Number(input2.value);

        if (input1.value.trim() === "" || input2.value.trim() === "") {
            result.textContent = "Please enter both values.";
            return;
        }

        if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || b <= 0) {
            result.textContent = "Please enter valid positive values.";
            return;
        }

        let answer;
        let parameter;
        let unit;

        if (mode.value === "voltage") {
            answer = a * b;
            parameter = "Voltage";
            unit = "V";
        } 
        else if (mode.value === "current") {
            answer = a / b;
            parameter = "Current";
            unit = "A";
        } 
        else {
            answer = a / b;
            parameter = "Resistance";
            unit = "Ω";
        }

        result.textContent =
            parameter + " = " + answer.toFixed(2) + " " + unit;
    }

    mode.addEventListener("change", updateInputs);
    button.addEventListener("click", calculateOhmsLaw);

    updateInputs();
});
// POWER FACTOR CALCULATOR

document.addEventListener("DOMContentLoaded", function () {

    const activePowerInput = document.getElementById("pfPower");
    const apparentPowerInput = document.getElementById("pfApparent");
    const calculateButton = document.getElementById("pfCalculateBtn");
    const result = document.getElementById("pfResult");

    calculateButton.addEventListener("click", function () {

        const P = Number(activePowerInput.value);
        const S = Number(apparentPowerInput.value);

        if (activePowerInput.value === "" || apparentPowerInput.value === "") {
            result.textContent = "Please enter both power values.";
            return;
        }

        if (P <= 0 || S <= 0 || P > S) {
            result.textContent = "Enter valid values. Active power cannot exceed apparent power.";
            return;
        }

        const powerFactor = P / S;
        const angle = Math.acos(powerFactor) * (180 / Math.PI);

        result.innerHTML = `
            <h3>Results</h3>
            <p>Power Factor: <strong>${powerFactor.toFixed(3)}</strong></p>
            <p>Phase Angle: <strong>${angle.toFixed(2)}°</strong></p>
        `;
    });

});
// =====================================
// VOLTAGE DROP CALCULATOR
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const system = document.getElementById("vdSystem");
    const voltage = document.getElementById("vdVoltage");
    const current = document.getElementById("vdCurrent");
    const length = document.getElementById("vdLength");

    const size = document.getElementById("vdSize");
    const customContainer = document.getElementById("customSizeContainer");
    const customInput = document.getElementById("customCableSize");

    const material = document.getElementById("vdMaterial");

    const button = document.getElementById("vdCalculateBtn");
    const result = document.getElementById("vdResult");


    // SHOW OR HIDE CUSTOM CABLE SIZE INPUT

    size.addEventListener("change", function () {

        if (size.value === "custom") {

            customContainer.style.display = "block";

        } else {

            customContainer.style.display = "none";
            customInput.value = "";

        }

    });


    // CALCULATE VOLTAGE DROP

    button.addEventListener("click", function () {

        const V = Number(voltage.value);
        const I = Number(current.value);
        const L = Number(length.value);

        const A = size.value === "custom"
            ? Number(customInput.value)
            : Number(size.value);

        const rho = Number(material.value);


        // INPUT VALIDATION

        if (
            voltage.value.trim() === "" ||
            current.value.trim() === "" ||
            length.value.trim() === ""
        ) {

            result.textContent = "Please fill in all required fields.";
            return;

        }

        if (
            !Number.isFinite(V) ||
            !Number.isFinite(I) ||
            !Number.isFinite(L) ||
            V <= 0 ||
            I <= 0 ||
            L <= 0
        ) {

            result.textContent = "Please enter valid positive values.";
            return;

        }

        if (size.value === "custom" && customInput.value.trim() === "") {

            result.textContent = "Please enter your cable size.";
            return;

        }

        if (!Number.isFinite(A) || A <= 0) {

            result.textContent = "Please enter a valid cable size.";
            return;

        }


        // VOLTAGE DROP CALCULATION

        let voltageDrop;

        if (system.value === "single") {

            // Single-phase resistive approximation
            voltageDrop = (2 * L * I * rho) / A;

        } else {

            // Three-phase resistive approximation
            voltageDrop = (Math.sqrt(3) * L * I * rho) / A;

        }


        // CALCULATE RESULTS

        const dropPercentage = (voltageDrop / V) * 100;

        const receivingVoltage = V - voltageDrop;


        // DISPLAY RESULTS

        result.innerHTML = `
            <h3>Calculation Results</h3>

            <p>
                Voltage Drop:
                <strong>${voltageDrop.toFixed(2)} V</strong>
            </p>

            <p>
                Voltage Drop Percentage:
                <strong>${dropPercentage.toFixed(2)}%</strong>
            </p>

            <p>
                Receiving-End Voltage:
                <strong>${receivingVoltage.toFixed(2)} V</strong>
            </p>

            <p>
                Cable Size:
                <strong>${A} mm²</strong>
            </p>

            <p>
                Conductor:
                <strong>${material.options[material.selectedIndex].text}</strong>
            </p>

            <small>
                Note: This is an estimated voltage drop using
                conductor resistivity at approximately 20°C.
                Cable reactance and operating temperature are not included.
            </small>
        `;

    });

});
// ==========================================
// CABLE SIZING ASSISTANT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const system = document.getElementById("csSystem");
    const voltage = document.getElementById("csVoltage");
    const power = document.getElementById("csPower");
    const pf = document.getElementById("csPF");
    const material = document.getElementById("csMaterial");
    const length = document.getElementById("csLength");
    const maxDrop = document.getElementById("csMaxDrop");

    const button = document.getElementById("csCalculateBtn");
    const result = document.getElementById("csResult");

    // STANDARD CABLE SIZES
    const cableSizes = [
        1.5, 2.5, 4, 6, 10, 16, 25, 35,
        50, 70, 95, 120, 150, 185, 240
    ];

    // CALCULATE CABLE SIZE
    button.addEventListener("click", function () {

        const V = Number(voltage.value);
        const P = Number(power.value) * 1000;
        const PF = Number(pf.value);
        const L = Number(length.value);
        const rho = Number(material.value);
        const allowedDrop = Number(maxDrop.value);

        // INPUT VALIDATION
        if (
            voltage.value === "" ||
            power.value === "" ||
            pf.value === "" ||
            length.value === "" ||
            maxDrop.value === ""
        ) {
            result.innerHTML = "Please fill in all required fields.";
            return;
        }

        if (
            V <= 0 ||
            P <= 0 ||
            PF <= 0 ||
            PF > 1 ||
            L <= 0 ||
            allowedDrop <= 0
        ) {
            result.innerHTML = "Please enter valid values.";
            return;
        }

        // ==================================
        // STEP 1: CALCULATE LOAD CURRENT
        // ==================================

        let current;

        if (system.value === "single") {

            current = P / (V * PF);

        } else {

            current = P / (Math.sqrt(3) * V * PF);

        }

        // ==================================
        // STEP 2: CALCULATE ALLOWABLE DROP
        // ==================================

        const maxVoltageDrop = V * (allowedDrop / 100);

        // ==================================
        // STEP 3: FIND REQUIRED CABLE SIZE
        // ==================================

        let selectedCable = null;

        for (let A of cableSizes) {

            let voltageDrop;

            if (system.value === "single") {

                voltageDrop = (2 * L * current * rho) / A;

            } else {

                voltageDrop = (Math.sqrt(3) * L * current * rho) / A;

            }

            if (voltageDrop <= maxVoltageDrop) {

                selectedCable = A;
                break;

            }

        }

        // ==================================
        // STEP 4: CHECK IF CABLE WAS FOUND
        // ==================================

        if (selectedCable === null) {

            result.innerHTML = `
                <h3>Calculation Results</h3>

                <p>
                    Load Current:
                    <strong>${current.toFixed(2)} A</strong>
                </p>

                <p style="color:red;">
                    No cable size in the available list
                    satisfies the selected voltage drop limit.
                </p>

                <p>
                    Consider a larger conductor or shorter cable length.
                </p>
            `;

            return;

        }

        // ==================================
        // STEP 5: CALCULATE FINAL RESULTS
        // ==================================

        let finalVoltageDrop;

        if (system.value === "single") {

            finalVoltageDrop =
                (2 * L * current * rho) / selectedCable;

        } else {

            finalVoltageDrop =
                (Math.sqrt(3) * L * current * rho) / selectedCable;

        }

        const dropPercentage = (finalVoltageDrop / V) * 100;

        const receivingVoltage = V - finalVoltageDrop;

        // ==================================
        // STEP 6: DISPLAY RESULTS
        // ==================================

        result.innerHTML = `
            <h3>Cable Sizing Results</h3>

            <p>
                Load Current:
                <strong>${current.toFixed(2)} A</strong>
            </p>

            <p>
                Recommended Cable Size:
                <strong>${selectedCable} mm²</strong>
            </p>

            <p>
                Voltage Drop:
                <strong>${finalVoltageDrop.toFixed(2)} V</strong>
            </p>

            <p>
                Voltage Drop Percentage:
                <strong>${dropPercentage.toFixed(2)} %</strong>
            </p>

            <p>
                Receiving-End Voltage:
                <strong>${receivingVoltage.toFixed(2)} V</strong>
            </p>

            <p>
                Conductor Material:
                <strong>${material.options[material.selectedIndex].text}</strong>
            </p>

            <p>
                Maximum Allowed Voltage Drop:
                <strong>${allowedDrop}%</strong>
            </p>

            <p style="color:green;">
                Cable satisfies the selected voltage-drop limit.
            </p>

            <small>
                This calculation is based on conductor resistivity
                at approximately 20°C. Cable reactance, operating
                temperature, installation method, grouping, and
                current-carrying capacity are not included.
            </small>
        `;

    });

});
// ==========================================
// ELECTRICAL POWER CALCULATOR
// ==========================================
console.log("Electrical Power Calculator loaded");

console.log("Power system:", document.getElementById("powerSystem"));
console.log("Calculate button:", document.getElementById("powerCalculateBtn"));
console.log("Result element:", document.getElementById("powerResult"));

document.addEventListener("DOMContentLoaded", function () {

    const system = document.getElementById("powerSystem");
    const voltage = document.getElementById("powerVoltage");
    const current = document.getElementById("powerCurrent");
    const pf = document.getElementById("powerPF");
    const powerType = document.getElementById("powerType");

    const button = document.getElementById("powerCalculateBtn");
    const result = document.getElementById("powerResult");
    const triangle = document.getElementById("powerTriangle");

    // UPDATE POWER FACTOR TYPE
    pf.addEventListener("input", function () {

        const value = Number(pf.value);

        if (value === 1) {
            powerType.value = "unity";
            powerType.disabled = true;
        } else {
            powerType.disabled = false;

            if (powerType.value === "unity") {
                powerType.value = "lagging";
            }
        }

    });

    // CALCULATE ELECTRICAL POWER
    button.addEventListener("click", function () {
        console.log("Calculate button clicked!");

        const V = Number(voltage.value);
        const I = Number(current.value);
        const PF = Number(pf.value);

        // INPUT VALIDATION
        if (
            voltage.value.trim() === "" ||
            current.value.trim() === "" ||
            pf.value.trim() === ""
        ) {
            result.textContent = "Please fill in all required fields.";
            triangle.innerHTML = "";
            return;
        }

        if (
            !Number.isFinite(V) ||
            !Number.isFinite(I) ||
            !Number.isFinite(PF) ||
            V <= 0 ||
            I <= 0 ||
            PF <= 0 ||
            PF > 1
        ) {
            result.textContent = "Please enter valid positive values. Power factor must be between 0 and 1.";
            triangle.innerHTML = "";
            return;
        }

        // CALCULATE APPARENT POWER
        let S;

        if (system.value === "single") {

            S = V * I;

        } else {

            S = Math.sqrt(3) * V * I;

        }

        // CALCULATE ACTIVE POWER
        const P = S * PF;

        // CALCULATE REACTIVE POWER MAGNITUDE
        const Q = Math.sqrt(Math.max(0, S * S - P * P));

        // CALCULATE PHASE ANGLE
        const angle = Math.acos(PF) * (180 / Math.PI);

        // DETERMINE LEADING OR LAGGING
        const type = PF === 1 ? "unity" : powerType.value;

        const reactivePower = type === "leading" ? -Q : Q;

        // CONVERT TO PRACTICAL UNITS
        const activeKW = P / 1000;
        const reactiveKVAR = reactivePower / 1000;
        const apparentKVA = S / 1000;

        // DISPLAY RESULTS
        result.innerHTML = `
            <h3>Electrical Power Results</h3>

            <p>
                Active Power:
                <strong>${activeKW.toFixed(2)} kW</strong>
            </p>

            <p>
                Reactive Power:
                <strong>${reactiveKVAR.toFixed(2)} kVAR</strong>
            </p>

            <p>
                Apparent Power:
                <strong>${apparentKVA.toFixed(2)} kVA</strong>
            </p>

            <p>
                Power Factor:
                <strong>${PF.toFixed(3)}</strong>
            </p>

            <p>
                Phase Angle:
                <strong>${angle.toFixed(2)}°</strong>
            </p>

            <p>
                Power Factor Type:
                <strong>${type.toUpperCase()}</strong>
            </p>
        `;

        // POWER TRIANGLE
        const direction = type === "leading" ? -1 : 1;

        triangle.innerHTML = `
            <h3>Power Triangle</h3>

            <svg viewBox="0 0 320 220"
                 width="100%"
                 role="img"
                 aria-label="Power triangle showing active power, reactive power and apparent power">

                <line x1="40" y1="175"
                      x2="270" y2="175"
                      stroke="black"
                      stroke-width="2"/>

                <line x1="270" y1="175"
                      x2="270" y2="${175 - direction * Math.min(Q / S * 120, 120)}"
                      stroke="black"
                      stroke-width="2"/>

                <line x1="40" y1="175"
                      x2="270" y2="${175 - direction * Math.min(Q / S * 120, 120)}"
                      stroke="blue"
                      stroke-width="3"/>

                <text x="140" y="198" font-size="12">
                    P = ${activeKW.toFixed(2)} kW
                </text>

                <text x="275" y="${direction === 1 ? 110 : 205}"
                      font-size="12">
                    Q = ${Math.abs(reactiveKVAR).toFixed(2)} kVAR
                </text>

                <text x="105" y="${direction === 1 ? 115 : 215}"
                      font-size="12">
                    S = ${apparentKVA.toFixed(2)} kVA
                </text>

            </svg>

            <small>
                ${type === "leading"
                    ? "Reactive power is negative (leading)."
                    : type === "lagging"
                    ? "Reactive power is positive (lagging)."
                    : "Unity power factor: reactive power is zero."}
            </small>
        `;

    });

});
document.addEventListener("DOMContentLoaded", function () {

    const applianceName = document.getElementById("energyAppliance");
    const powerInput = document.getElementById("energyPower");
    const unitInput = document.getElementById("energyUnit");
    const quantityInput = document.getElementById("energyQuantity");
    const hoursInput = document.getElementById("energyHours");

    const daysInput = document.getElementById("energyDays");
    const tariffInput = document.getElementById("energyTariff");

    const addButton = document.getElementById("energyAddBtn");
    const cancelButton = document.getElementById("energyCancelEditBtn");
    const calculateButton = document.getElementById("energyCalculateBtn");

    const applianceList = document.getElementById("energyApplianceList");
    const result = document.getElementById("energyResult");

    let appliances = [];
    let editingIndex = -1;

    function convertToKW(value, unit) {
        if (unit === "W") return value / 1000;
        if (unit === "HP") return value * 0.746;
        return value;
    }

    function displayAppliances() {

        if (appliances.length === 0) {
            applianceList.innerHTML = "<p>No appliances added yet.</p>";
            return;
        }

        let table = `
            <table>
                <tr>
                    <th>Appliance</th>
                    <th>Rated Power</th>
                    <th>Equivalent Power</th>
                    <th>Quantity</th>
                    <th>Hours/Day</th>
                    <th>Actions</th>
                </tr>
        `;

        appliances.forEach((appliance, index) => {

            table += `
                <tr>
                    <td>${escapeHTML(appliance.name)}</td>
                    <td>${appliance.ratedPower} ${appliance.unit}</td>
                    <td>${appliance.powerKW.toFixed(3)} kW</td>
                    <td>${appliance.quantity}</td>
                    <td>${appliance.hours}</td>
                    <td>
                        <button data-edit="${index}">Edit</button>
                        <button data-remove="${index}">Remove</button>
                    </td>
                </tr>
            `;
        });

        table += "</table>";

        applianceList.innerHTML = table;

        applianceList.querySelectorAll("[data-edit]").forEach(button => {
            button.addEventListener("click", function () {
                editAppliance(Number(this.dataset.edit));
            });
        });

        applianceList.querySelectorAll("[data-remove]").forEach(button => {
            button.addEventListener("click", function () {
                const index = Number(this.dataset.remove);

                appliances.splice(index, 1);

                if (editingIndex === index) {
                    cancelEdit();
                } else if (editingIndex > index) {
                    editingIndex--;
                }

                displayAppliances();
            });
        });
    }

    function escapeHTML(text) {
        return String(text).replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[character];
        });
    }

    function clearInputs() {
        applianceName.value = "";
        powerInput.value = "";
        unitInput.value = "W";
        quantityInput.value = "1";
        hoursInput.value = "";
    }

    function editAppliance(index) {

        const appliance = appliances[index];

        applianceName.value = appliance.name;
        powerInput.value = appliance.ratedPower;
        unitInput.value = appliance.unit;
        quantityInput.value = appliance.quantity;
        hoursInput.value = appliance.hours;

        editingIndex = index;

        addButton.textContent = "Update Appliance";
        cancelButton.style.display = "inline-block";
    }

    function cancelEdit() {

        editingIndex = -1;

        clearInputs();

        addButton.textContent = "Add Appliance";
        cancelButton.style.display = "none";
    }

    addButton.addEventListener("click", function () {

        const name = applianceName.value.trim();
        const power = Number(powerInput.value);
        const unit = unitInput.value;
        const quantity = Number(quantityInput.value);
        const hours = Number(hoursInput.value);

        if (
            name === "" ||
            powerInput.value === "" ||
            quantityInput.value === "" ||
            hoursInput.value === ""
        ) {
            alert("Please fill in all appliance details.");
            return;
        }

        if (
            !Number.isFinite(power) ||
            power <= 0 ||
            !Number.isInteger(quantity) ||
            quantity <= 0 ||
            !Number.isFinite(hours) ||
            hours <= 0 ||
            hours > 24
        ) {
            alert("Enter valid power, quantity and operating hours.");
            return;
        }

        const appliance = {
            name: name,
            ratedPower: power,
            unit: unit,
            powerKW: convertToKW(power, unit),
            quantity: quantity,
            hours: hours
        };

        if (editingIndex === -1) {
            appliances.push(appliance);
        } else {
            appliances[editingIndex] = appliance;
            cancelEdit();
        }

        if (editingIndex === -1) {
            clearInputs();
        }

        displayAppliances();
        result.innerHTML = "";
    });

    cancelButton.addEventListener("click", cancelEdit);

    calculateButton.addEventListener("click", function () {

        if (appliances.length === 0) {
            alert("Please add at least one appliance.");
            return;
        }

        const days = Number(daysInput.value);
        const tariff = Number(tariffInput.value);

        if (
            daysInput.value === "" ||
            !Number.isInteger(days) ||
            days < 1 ||
            days > 31 ||
            tariffInput.value === "" ||
            !Number.isFinite(tariff) ||
            tariff < 0
        ) {
            alert("Enter valid operating days and electricity tariff.");
            return;
        }

        let connectedLoad = 0;
        let dailyEnergy = 0;

        appliances.forEach(appliance => {

            connectedLoad += appliance.powerKW * appliance.quantity;

            dailyEnergy +=
                appliance.powerKW *
                appliance.quantity *
                appliance.hours;
        });

        const monthlyEnergy = dailyEnergy * days;
        const annualEnergy = monthlyEnergy * 12;

        const dailyCost = dailyEnergy * tariff;
        const monthlyCost = monthlyEnergy * tariff;
        const annualCost = annualEnergy * tariff;

        result.innerHTML = `
            <h3>Energy Consumption Results</h3>

            <p><strong>Total Appliances:</strong> ${appliances.length}</p>

            <p><strong>Total Connected Load:</strong>
            ${connectedLoad.toFixed(3)} kW</p>

            <h4>Energy Consumption (Units)</h4>

            <p><strong>Daily Units:</strong>
            ${dailyEnergy.toFixed(2)} kWh</p>

            <p><strong>Monthly Units:</strong>
            ${monthlyEnergy.toFixed(2)} kWh</p>

            <p><strong>Annual Units:</strong>
            ${annualEnergy.toFixed(2)} kWh</p>

            <h4>Estimated Electricity Cost</h4>

            <p><strong>Daily Cost:</strong>
            TZS ${dailyCost.toLocaleString("en-US", {maximumFractionDigits: 2})}</p>

            <p><strong>Monthly Cost:</strong>
            TZS ${monthlyCost.toLocaleString("en-US", {maximumFractionDigits: 2})}</p>

            <p><strong>Annual Cost:</strong>
            TZS ${annualCost.toLocaleString("en-US", {maximumFractionDigits: 2})}</p>

            <small>One electricity unit equals 1 kWh.
            Annual estimates assume the same operating days per month
            throughout the year.</small>
        `;
    });

    displayAppliances();

});
// ================================
// TRANSFORMER CALCULATOR
// ================================

document.addEventListener("DOMContentLoaded", function () {

    const transformerType = document.getElementById("transformerType");
    const transformerConnection = document.getElementById("transformerConnection");
    const transformerVectorGroup = document.getElementById("transformerVectorGroup");
    const ratingInput = document.getElementById("transformerRating");
    const ratingUnit = document.getElementById("transformerRatingUnit");

    const primaryVoltage = document.getElementById("transformerPrimaryVoltage");
    const secondaryVoltage = document.getElementById("transformerSecondaryVoltage");

    const impedanceInput = document.getElementById("transformerImpedance");
    const actualLoadInput = document.getElementById("transformerActualLoad");

    const calculateButton = document.getElementById("transformerCalculateBtn");
    const result = document.getElementById("transformerResult");
    const loadingVisual = document.getElementById("transformerLoadingVisual");
const loadingBar = document.getElementById("transformerLoadingBar");
const loadingPercentageDisplay = document.getElementById("transformerLoadingPercentage");
const loadingStatus = document.getElementById("transformerLoadingStatus");
// Transformer Efficiency inputs
const outputPowerInput = document.getElementById("transformerOutputPower");
const ironLossInput = document.getElementById("transformerIronLoss");
const copperLossInput = document.getElementById("transformerCopperLoss");

// Transformer Voltage Regulation inputs
const noLoadVoltageInput = document.getElementById("transformerNoLoadVoltage");
const fullLoadVoltageInput = document.getElementById("transformerFullLoadVoltage");
function updateConnectionAvailability() {

    if (transformerType.value === "single") {

        transformerConnection.disabled = true;

    } else {

        transformerConnection.disabled = false;

    }

}
const vectorGroups = {

    YY: [
        { value: "Yy0", label: "Yy0 - 0°" },
        { value: "Yy6", label: "Yy6 - 180°" }
    ],

    DD: [
        { value: "Dd0", label: "Dd0 - 0°" },
        { value: "Dd6", label: "Dd6 - 180°" }
    ],

    YD: [
        { value: "Yd1", label: "Yd1 - 30° lag" },
        { value: "Yd11", label: "Yd11 - 30° lead" }
    ],

    DY: [
        { value: "Dy1", label: "Dy1 - 30° lag" },
        { value: "Dy11", label: "Dy11 - 30° lead" }
    ]

};
function updateVectorGroups() {

    const connection = transformerConnection.value;

    transformerVectorGroup.innerHTML =
        '<option value="">Select Vector Group</option>';

    if (transformerType.value === "single") {

        transformerVectorGroup.disabled = true;
        return;

    }

    transformerVectorGroup.disabled = false;

    vectorGroups[connection].forEach(group => {

        const option = document.createElement("option");

        option.value = group.value;
        option.textContent = group.label;

        transformerVectorGroup.appendChild(option);

    });

}
transformerType.addEventListener("change", function () {

    updateConnectionAvailability();
    updateVectorGroups();

});

transformerConnection.addEventListener("change", updateVectorGroups);

updateConnectionAvailability();
updateVectorGroups();
    calculateButton.addEventListener("click", function () {

        const type = transformerType.value;
        if (type === "three" && !transformerVectorGroup.value) {
    alert("Please select a transformer vector group.");
    return;
}
        const rating = Number(ratingInput.value);
        const unit = ratingUnit.value;

        const V1 = Number(primaryVoltage.value);
        const V2 = Number(secondaryVoltage.value);

        const impedance = Number(impedanceInput.value);
        const actualLoad = Number(actualLoadInput.value);


        // Validate transformer rating
        if (
            ratingInput.value === "" ||
            !Number.isFinite(rating) ||
            rating <= 0
        ) {
            alert("Please enter a valid transformer rating.");
            return;
        }

        // Validate voltages
        if (
            primaryVoltage.value === "" ||
            secondaryVoltage.value === "" ||
            !Number.isFinite(V1) ||
            !Number.isFinite(V2) ||
            V1 <= 0 ||
            V2 <= 0
        ) {
            alert("Please enter valid primary and secondary voltages.");
            return;
        }


        // Convert transformer rating to VA
        let ratingVA;

        if (unit === "VA") {
            ratingVA = rating;
        } else if (unit === "kVA") {
            ratingVA = rating * 1000;
        } else if (unit === "MVA") {
            ratingVA = rating * 1000000;
        }
        // Validate converted transformer rating
if (!Number.isFinite(ratingVA) || ratingVA <= 0) {
    alert("Invalid transformer rating or rating unit.");
    return;
}


        // Calculate rated currents
        let primaryCurrent;
        let secondaryCurrent;

        if (type === "single") {

            primaryCurrent = ratingVA / V1;
            secondaryCurrent = ratingVA / V2;

        } else {

            primaryCurrent = ratingVA / (Math.sqrt(3) * V1);
            secondaryCurrent = ratingVA / (Math.sqrt(3) * V2);

        }


        // Voltage transformation ratio
        const transformationRatio = V1 / V2;
        // Transformer connection configuration

// Transformer connection and vector group

let connectionName = "Not applicable";
let vectorGroupName = "Not applicable";
let phaseDisplacement = "Not applicable";

if (type === "three") {

    const connection = transformerConnection.value;
    const vectorGroup = transformerVectorGroup.value;

    const connections = {
        YY: "Star-Star (Y-Y)",
        DD: "Delta-Delta (Δ-Δ)",
        YD: "Star-Delta (Y-Δ)",
        DY: "Delta-Star (Δ-Y)"
    };

   const clockNumbers = {
    Yy0: 0,
    Yy6: 180,
    Dd0: 0,
    Dd6: 180,
    Yd1: -30,
    Yd11: 30,
    Dy1: -30,
    Dy11: 30
};

    if (!vectorGroup || clockNumbers[vectorGroup] === undefined) {
        alert("Please select a transformer vector group.");
        return;
    }

    connectionName = connections[connection];
    vectorGroupName = vectorGroup;

    const clockNumber = Number(vectorGroup.slice(-1));

    phaseDisplacement = clockNumbers[vectorGroup] + "°";

}


        // Transformer loading
        let loadingPercentage = null;
        let remainingCapacity = null;
        let overloadPercentage = null;
        // Reset loading visualization before each calculation
loadingVisual.style.display = "none";
loadingBar.style.width = "0%";
loadingPercentageDisplay.textContent = "";
loadingStatus.textContent = "";

        if (actualLoadInput.value !== "") {

            if (!Number.isFinite(actualLoad) || actualLoad < 0) {
                alert("Please enter a valid actual load.");
                return;
            }

            const actualLoadVA = actualLoad * 1000;

            loadingPercentage = (actualLoadVA / ratingVA) * 100;
            // Update transformer loading visualization
loadingVisual.style.display = "block";

const visualPercentage = Math.min(loadingPercentage, 100);

loadingBar.style.width = visualPercentage + "%";

if (loadingPercentage < 80) {

    loadingBar.style.background = "#22c55e";
    loadingStatus.textContent = "NORMAL LOADING";
    loadingStatus.style.color = "#16a34a";

} else if (loadingPercentage <= 100) {

    loadingBar.style.background = "#f59e0b";
    loadingStatus.textContent = "HIGH LOADING";
    loadingStatus.style.color = "#d97706";

} else {

    loadingBar.style.background = "#ef4444";
    loadingStatus.textContent = "OVERLOADED";
    loadingStatus.style.color = "#dc2626";

}

loadingPercentageDisplay.textContent =
    "Transformer Loading: " + loadingPercentage.toFixed(2) + "%";

            remainingCapacity = ratingVA - actualLoadVA;

            overloadPercentage = loadingPercentage > 100
                ? loadingPercentage - 100
                : 0;
        }


        // Short-circuit current estimate
        let shortCircuitCurrent = null;

        if (impedanceInput.value !== "") {

            if (
                !Number.isFinite(impedance) ||
                impedance <= 0
            ) {
                alert("Please enter a valid transformer impedance percentage.");
                return;
            }

            const impedancePU = impedance / 100;

            shortCircuitCurrent = secondaryCurrent / impedancePU;
        }
        // ==================================
// TRANSFORMER EFFICIENCY
// ==================================

let efficiency = null;
let totalLosses = null;
let inputPower = null;

const efficiencyInputs = [
    outputPowerInput,
    ironLossInput,
    copperLossInput
];

const efficiencyEntered = efficiencyInputs.some(
    input => input.value.trim() !== ""
);

if (efficiencyEntered) {

    const outputPower = Number(outputPowerInput.value);
    const ironLoss = Number(ironLossInput.value);
    const copperLoss = Number(copperLossInput.value);

    if (
        efficiencyInputs.some(input => input.value.trim() === "") ||
        !Number.isFinite(outputPower) ||
        !Number.isFinite(ironLoss) ||
        !Number.isFinite(copperLoss) ||
        outputPower <= 0 ||
        ironLoss < 0 ||
        copperLoss < 0
    ) {
        alert("Enter valid output power and transformer losses.");
        return;
    }

    totalLosses = ironLoss + copperLoss;

    inputPower = outputPower + (totalLosses / 1000);

    efficiency = (outputPower / inputPower) * 100;
}


// ==================================
// TRANSFORMER VOLTAGE REGULATION
// ==================================

let voltageRegulation = null;

const regulationInputs = [
    noLoadVoltageInput,
    fullLoadVoltageInput
];

const regulationEntered = regulationInputs.some(
    input => input.value.trim() !== ""
);

if (regulationEntered) {

    const noLoadVoltage = Number(noLoadVoltageInput.value);
    const fullLoadVoltage = Number(fullLoadVoltageInput.value);

    if (
        regulationInputs.some(input => input.value.trim() === "") ||
        !Number.isFinite(noLoadVoltage) ||
        !Number.isFinite(fullLoadVoltage) ||
        noLoadVoltage <= 0 ||
        fullLoadVoltage <= 0
    ) {
        alert("Enter valid no-load and full-load voltages.");
        return;
    }

    voltageRegulation =
        ((noLoadVoltage - fullLoadVoltage) / fullLoadVoltage) * 100;

}

// Convert transformer rating to kVA
const ratingKVA =
    Number(ratingInput.value) *
    (ratingUnit.value === "VA" ? 0.001 :
     ratingUnit.value === "MVA" ? 1000 : 1);
        // Format outputs
        const formatNumber = (number) =>
            number.toLocaleString("en-US", {
                maximumFractionDigits: 2
            });


        // Display results
       result.innerHTML  = `

            <h3>Transformer Calculation Results</h3>
            <div class="transformer-result-card">
    <h4>Transformer Rating</h4>
    <p>${formatNumber(ratingKVA)} kVA</p>
    <small>Rated apparent power capacity</small>
</div>

            <h4>Rated Current</h4>

           <div class="transformer-result-card">
    <h4>Primary Full-Load Current</h4>
    <p>${formatNumber(primaryCurrent)} A</p>
    <small>Rated current on the primary side</small>
</div>

           <div class="transformer-result-card">
    <h4>Secondary Full-Load Current</h4>
    <p>${formatNumber(secondaryCurrent)} A</p>
    <small>Rated current on the secondary side</small>
</div>

           <div class="transformer-result-card">
    <h4>Voltage Transformation Ratio</h4>
    <p>${formatNumber(transformationRatio)} : 1</p>
    <small>Primary-to-secondary voltage ratio</small>
</div>
<h4>Transformer Connection</h4>

<p>
    <strong>Connection:</strong>
    ${connectionName}
</p>

<p>
    <strong>Vector Group:</strong>
    ${vectorGroupName}
</p>

<p>
    <strong>Phase Displacement:</strong>
    ${phaseDisplacement}
</p>

            <p>
                <strong>Voltage Difference:</strong>
                ${formatNumber(V1 - V2)} V
            </p>

  ${loadingPercentage !== null ? `

    <h4 class="transformer-section-title">Transformer Loading</h4>

    <div class="transformer-result-grid">

        <div class="transformer-result-card">
            <h4>Loading Percentage</h4>
            <p>${formatNumber(loadingPercentage)} %</p>
            <small>Percentage of rated capacity in use</small>
        </div>

        <div class="transformer-result-card">
            <h4>Remaining Capacity</h4>
            <p>${formatNumber(remainingCapacity / 1000)} kVA</p>
            <small>Available apparent power capacity</small>
        </div>

    </div>
                ${
                    loadingPercentage > 100
                    ? `
                        <p style="color:red;">
                            <strong>Overloaded by:</strong>
                            ${formatNumber(overloadPercentage)} %
                        </p>
                    `
                    : `
                        <p style="color:green;">
                            <strong>Operating within rated capacity.</strong>
                        </p>
                    `
                }

            ` : ""}

            ${shortCircuitCurrent !== null ? `

    <h4 class="transformer-section-title">Short-Circuit Estimation</h4>

    <div class="transformer-result-card">
        <h4>Estimated Secondary Short-Circuit Current</h4>
        <p>${formatNumber(shortCircuitCurrent)} A</p>
        <small>Approximate current at transformer secondary terminals</small>
    </div>

                <small>
                    This is an approximate value assuming an infinite primary supply
                    and a short circuit at the transformer secondary terminals.
                </small>

            ` : ""}
${efficiency !== null ? `

    <h4 class="transformer-section-title">Transformer Efficiency Results</h4>

    <div class="transformer-result-grid">

        <div class="transformer-result-card">
            <h4>Transformer Efficiency</h4>
            <p>${formatNumber(efficiency)} %</p>
            <small>Ratio of output power to input power</small>
        </div>

        <div class="transformer-result-card">
            <h4>Total Losses</h4>
            <p>${formatNumber(totalLosses)} W</p>
            <small>Iron losses + copper losses</small>
        </div>

        <div class="transformer-result-card">
            <h4>Input Power</h4>
            <p>${formatNumber(inputPower)} kW</p>
            <small>Total power supplied to the transformer</small>
        </div>

        <div class="transformer-result-card">
            <h4>Output Power</h4>
            <p>${formatNumber(Number(outputPowerInput.value))} kW</p>
            <small>Useful power delivered to the load</small>
        </div>

    </div>

` : ""}

${voltageRegulation !== null ? `

    <h4 class="transformer-section-title">Transformer Voltage Regulation</h4>

    <div class="transformer-result-card">
        <h4>Voltage Regulation</h4>
        <p>${formatNumber(voltageRegulation)} %</p>
        <small>Change in secondary voltage from no-load to full-load</small>
    </div>

` : ""}

        `;

    });

});
// ==================================
// ELECTRICAL FAULT CURRENT CALCULATOR
// ==================================

document.addEventListener("DOMContentLoaded", function () {

    const faultType = document.getElementById("faultType");
    const faultVoltage = document.getElementById("faultVoltage");
    const faultVoltageType = document.getElementById("faultVoltageType");

// Positive sequence impedance
const positiveResistance = document.getElementById("positiveResistance");
const positiveReactance = document.getElementById("positiveReactance");

// Negative sequence impedance
const negativeResistance = document.getElementById("negativeResistance");
const negativeReactance = document.getElementById("negativeReactance");

// Zero sequence impedance
const zeroResistance = document.getElementById("zeroResistance");
const zeroReactance = document.getElementById("zeroReactance");

    const faultCalculateBtn = document.getElementById("faultCalculateBtn");
    const faultResult = document.getElementById("faultResult");
    // Fault type descriptions
const faultDescriptions = {
    threePhase: "Three-Phase Fault",
    singleGround: "Single Line-to-Ground Fault",
    lineLine: "Line-to-Line Fault",
    doubleGround: "Double Line-to-Ground Fault"
};
// Create complex sequence impedances
function getSequenceImpedances() {

    const Z1 = {
        re: Number(positiveResistance.value),
        im: Number(positiveReactance.value)
    };

    const Z2 = {
        re: Number(negativeResistance.value),
        im: Number(negativeReactance.value)
    };

    const Z0 = {
        re: Number(zeroResistance.value),
        im: Number(zeroReactance.value)
    };

    return { Z1, Z2, Z0 };
}
// Complex number operations

function complexAdd(a, b) {
    return {
        re: a.re + b.re,
        im: a.im + b.im
    };
}
// Subtract complex numbers
function complexSubtract(a, b) {
    return {
        re: a.re - b.re,
        im: a.im - b.im
    };
}

// Multiply a complex number by a real number
function complexScale(z, scalar) {
    return {
        re: z.re * scalar,
        im: z.im * scalar
    };
}

function complexMultiply(a, b) {
    return {
        re: a.re * b.re - a.im * b.im,
        im: a.re * b.im + a.im * b.re
    };
}

function complexDivide(a, b) {

    const denominator = b.re * b.re + b.im * b.im;

    if (denominator < 1e-12) {
        throw new Error("Invalid impedance: division by zero.");
    }

    return {
        re: (a.re * b.re + a.im * b.im) / denominator,
        im: (a.im * b.re - a.re * b.im) / denominator
    };
}

// Calculate magnitude of a complex number
function complexMagnitude(z) {
    return Math.sqrt(z.re * z.re + z.im * z.im);
}
// Validate fault calculator inputs
function validateFaultInputs() {

    const requiredInputs = [
        faultVoltage,
        positiveResistance,
        positiveReactance,
        negativeResistance,
        negativeReactance,
        zeroResistance,
        zeroReactance
    ];

    // Check for empty or invalid inputs
    for (const input of requiredInputs) {

        if (input.value.trim() === "") {
            alert("Please fill in all voltage and impedance fields.");
            input.focus();
            return false;
        }

        if (!Number.isFinite(Number(input.value))) {
            alert("Please enter valid numerical values.");
            input.focus();
            return false;
        }
    }

    // Check system voltage
    if (Number(faultVoltage.value) <= 0) {
        alert("System voltage must be greater than zero.");
        faultVoltage.focus();
        return false;
    }

    // Check resistance values
    const resistanceInputs = [
        positiveResistance,
        negativeResistance,
        zeroResistance
    ];

    for (const input of resistanceInputs) {

        if (Number(input.value) < 0) {
            alert("Resistance values cannot be negative.");
            input.focus();
            return false;
        }
    }

    return true;
}
// Convert entered voltage to phase voltage
function getPhaseVoltage() {

    const voltage = Number(faultVoltage.value);

    if (faultVoltageType.value === "line") {
        return voltage / Math.sqrt(3);
    }

    return voltage;
}
// Calculate three-phase fault current
function calculateThreePhaseFault(Z1, phaseVoltage) {

    const impedanceMagnitude = complexMagnitude(Z1);

    if (impedanceMagnitude < 1e-12) {
        throw new Error("Positive sequence impedance cannot be zero.");
    }

    const faultCurrent = phaseVoltage / impedanceMagnitude;

    return faultCurrent;
}
// Calculate single line-to-ground fault current
function calculateSingleGroundFault(Z1, Z2, Z0, phaseVoltage) {

    const totalImpedance = complexAdd(
        complexAdd(Z1, Z2),
        Z0
    );

    const impedanceMagnitude = complexMagnitude(totalImpedance);

    if (impedanceMagnitude < 1e-12) {
        throw new Error("Total sequence impedance cannot be zero.");
    }

    const faultCurrent = (3 * phaseVoltage) / impedanceMagnitude;

    return faultCurrent;
}
// Calculate line-to-line fault current
function calculateLineLineFault(Z1, Z2, phaseVoltage) {

    const totalImpedance = complexAdd(Z1, Z2);

    const impedanceMagnitude = complexMagnitude(totalImpedance);

    if (impedanceMagnitude < 1e-12) {
        throw new Error("Total sequence impedance cannot be zero.");
    }

    const faultCurrent =
        (Math.sqrt(3) * phaseVoltage) / impedanceMagnitude;

    return faultCurrent;
}
// Calculate double line-to-ground fault current
function calculateDoubleGroundFault(Z1, Z2, Z0, phaseVoltage) {

    // Calculate Z2 + Z0
    const Z2plusZ0 = complexAdd(Z2, Z0);

    // Calculate parallel combination of Z2 and Z0
    const parallelImpedance = complexDivide(
        complexMultiply(Z2, Z0),
        Z2plusZ0
    );

    // Calculate total impedance
    const totalImpedance = complexAdd(Z1, parallelImpedance);

    if (complexMagnitude(totalImpedance) < 1e-12) {
        throw new Error("Total sequence impedance cannot be zero.");
    }

    // Positive sequence current
    const I1 = complexDivide(
        { re: phaseVoltage, im: 0 },
        totalImpedance
    );

    // Negative sequence current
    const I2 = complexScale(
        complexMultiply(
            I1,
            complexDivide(Z0, Z2plusZ0)
        ),
        -1
    );

    // Zero sequence current
    const I0 = complexScale(
        complexMultiply(
            I1,
            complexDivide(Z2, Z2plusZ0)
        ),
        -1
    );

    // Ground current magnitude
    const groundCurrent = 3 * complexMagnitude(I0);

    return {
        I1: complexMagnitude(I1),
        I2: complexMagnitude(I2),
        I0: complexMagnitude(I0),
        groundCurrent: groundCurrent
    };
}
// Handle fault current calculation button
faultCalculateBtn.addEventListener("click", function () {

    // Validate inputs
    if (!validateFaultInputs()) {
        return;
    }

    try {

        // Get sequence impedances
        const { Z1, Z2, Z0 } = getSequenceImpedances();

        // Get phase voltage
        const phaseVoltage = getPhaseVoltage();

        // Get line voltage
        const lineVoltage = faultVoltageType.value === "line"
            ? Number(faultVoltage.value)
            : phaseVoltage * Math.sqrt(3);

        // Get selected fault type
        const type = faultType.value;
        // Set appropriate fault current label
const faultCurrentLabels = {
    threePhase: "Three-Phase Fault Current",
    singleGround: "Ground Fault Current",
    lineLine: "Line-to-Line Fault Current",
    doubleGround: "Ground Current"
};

const currentLabel = faultCurrentLabels[type];

        let faultCurrent = 0;
        let equivalentImpedance = 0;
        let additionalResults = "";
let result = null;

        // Three-phase fault
        if (type === "threePhase") {

            faultCurrent = calculateThreePhaseFault(Z1, phaseVoltage);

            equivalentImpedance = complexMagnitude(Z1);

        }

        // Single line-to-ground fault
        else if (type === "singleGround") {

            const totalImpedance = complexAdd(
                complexAdd(Z1, Z2),
                Z0
            );

            faultCurrent = calculateSingleGroundFault(
                Z1, Z2, Z0, phaseVoltage
            );

            equivalentImpedance = complexMagnitude(totalImpedance);

        }

        // Line-to-line fault
        else if (type === "lineLine") {

            const totalImpedance = complexAdd(Z1, Z2);

            faultCurrent = calculateLineLineFault(
                Z1, Z2, phaseVoltage
            );

            equivalentImpedance = complexMagnitude(totalImpedance);

        }

        // Double line-to-ground fault
        else if (type === "doubleGround") {

            result = calculateDoubleGroundFault(
                Z1, Z2, Z0, phaseVoltage
            );

            faultCurrent = result.groundCurrent;

            const Z2plusZ0 = complexAdd(Z2, Z0);

            const parallelImpedance = complexDivide(
                complexMultiply(Z2, Z0),
                Z2plusZ0
            );

            const totalImpedance = complexAdd(
                Z1, parallelImpedance
            );

            equivalentImpedance = complexMagnitude(totalImpedance);

            additionalResults = `
                <p><strong>Positive Sequence Current:</strong>
                ${result.I1.toFixed(2)} A</p>

                <p><strong>Negative Sequence Current:</strong>
                ${result.I2.toFixed(2)} A</p>

                <p><strong>Zero Sequence Current:</strong>
                ${result.I0.toFixed(2)} A</p>
            `;
        }

        // Calculate three-phase fault level only
        const faultLevel = type === "threePhase"
            ? (Math.sqrt(3) * lineVoltage * faultCurrent) / 1000000
            : null;

        // Display results
faultResult.innerHTML = `
    <div class="fault-results">

        <h3>${faultDescriptions[type]} Results</h3>

        <div class="fault-result-grid">

            <div class="fault-result-card">
                <span>${currentLabel}</span>
                <h2>${faultCurrent.toFixed(2)} A</h2>
                <p>${(faultCurrent / 1000).toFixed(4)} kA</p>
            </div>

            <div class="fault-result-card">
                <span>Equivalent Impedance</span>
                <h2>${equivalentImpedance.toFixed(4)} Ω</h2>
            </div>

            ${faultLevel !== null ? `
                <div class="fault-result-card">
                    <span>Three-Phase Fault Level</span>
                    <h2>${faultLevel.toFixed(4)} MVA</h2>
                </div>
            ` : ""}

            <div class="fault-result-card">
                <span>Phase Voltage</span>
                <h2>${phaseVoltage.toFixed(2)} V</h2>
            </div>

            <div class="fault-result-card">
                <span>Line Voltage</span>
                <h2>${lineVoltage.toFixed(2)} V</h2>
            </div>

        </div>

        ${type === "doubleGround" ? `
            <h4>Sequence Currents</h4>

            <div class="fault-result-grid">

                <div class="fault-result-card">
                    <span>Positive Sequence (I₁)</span>
                    <h2>${additionalResults ? "" : ""}${result.I1.toFixed(2)} A</h2>
                </div>

                <div class="fault-result-card">
                    <span>Negative Sequence (I₂)</span>
                    <h2>${result.I2.toFixed(2)} A</h2>
                </div>

                <div class="fault-result-card">
                    <span>Zero Sequence (I₀)</span>
                    <h2>${result.I0.toFixed(2)} A</h2>
                </div>

                <div class="fault-result-card">
                    <span>Ground Current (3I₀)</span>
                    <h2>${faultCurrent.toFixed(2)} A</h2>
                </div>

            </div>
        ` : ""}

        <p class="fault-assumptions">
            Results assume a solid fault and supplied equivalent
            sequence impedances at the fault location.
            This is a simplified symmetrical-component calculation,
            not a complete IEC 60909 study.
        </p>

    </div>
`;

    } catch (error) {

        alert(error.message);

    }

});
});
// POWER FACTOR CORRECTION CALCULATOR

function initializePFC() {

    const pfcPhase = document.getElementById("pfcPhase");
    const pfcConnectionContainer = document.getElementById("pfcConnectionContainer");

    const pfcPower = document.getElementById("pfcPower");
    const pfcPowerUnit = document.getElementById("pfcPowerUnit");

    const pfcInitialPF = document.getElementById("pfcInitialPF");
    const pfcTargetPF = document.getElementById("pfcTargetPF");

    const pfcVoltage = document.getElementById("pfcVoltage");
    const pfcVoltageUnit = document.getElementById("pfcVoltageUnit");

    const pfcFrequency = document.getElementById("pfcFrequency");
    const pfcConnection = document.getElementById("pfcConnection");

    const pfcCalculateBtn = document.getElementById("pfcCalculateBtn");
    const pfcResult = document.getElementById("pfcResult");

    if (!pfcPhase || !pfcConnectionContainer) {
        console.error("PFC HTML elements not found.");
        return;
    }

    function updatePFCConnection() {

        if (pfcPhase.value === "three") {
            pfcConnectionContainer.style.display = "block";
        } else {
            pfcConnectionContainer.style.display = "none";
        }

    }

    pfcPhase.addEventListener("change", updatePFCConnection);
    // Calculate Power Factor Correction

pfcCalculateBtn.addEventListener("click", function () {

    const phase = pfcPhase.value;

    let power = Number(pfcPower.value);
    const powerUnit = pfcPowerUnit.value;

    const initialPF = Number(pfcInitialPF.value);
    const targetPF = Number(pfcTargetPF.value);

    let voltage = Number(pfcVoltage.value);
    const voltageUnit = pfcVoltageUnit.value;

    const frequency = Number(pfcFrequency.value);

    // Convert power to kW
    if (powerUnit === "MW") {
        power *= 1000;
    }

    // Convert voltage to volts
    if (voltageUnit === "kV") {
        voltage *= 1000;
    }

    // Validate inputs
    if (
        !Number.isFinite(power) || power <= 0 ||
        !Number.isFinite(voltage) || voltage <= 0 ||
        !Number.isFinite(initialPF) || initialPF <= 0 || initialPF >= 1 ||
        !Number.isFinite(targetPF) || targetPF <= initialPF || targetPF > 1
    ) {
        pfcResult.innerHTML = `
            <p class="error">
                Please enter valid values. Target PF must be greater
                than initial PF and cannot exceed 1.
            </p>
        `;
        return;
    }

    // Calculate power factor angles
    const phi1 = Math.acos(initialPF);
    const phi2 = Math.acos(targetPF);

    // Calculate reactive power
    const Q1 = power * Math.tan(phi1);
    const Q2 = power * Math.tan(phi2);

    // Required capacitor bank
    const Qc = Q1 - Q2;

    // Apparent power
    const S1 = power / initialPF;
    const S2 = power / targetPF;

    // Calculate capacitor current
    let capacitorCurrent;

    if (phase === "single") {
        capacitorCurrent = (Qc * 1000) / voltage;
    } else {
        capacitorCurrent = (Qc * 1000) / (Math.sqrt(3) * voltage);
    }

    // Calculate capacitance
    const omega = 2 * Math.PI * frequency;

    let capacitance;

    if (phase === "single") {
        capacitance = (Qc * 1000) / (omega * voltage ** 2);
    } else if (pfcConnection.value === "delta") {
        capacitance = (Qc * 1000) / (3 * omega * voltage ** 2);
    } else {
        capacitance = (Qc * 1000) / (omega * voltage ** 2);
    }

    // Convert capacitance to microfarad
    capacitance *= 1000000;

    // Display results
    pfcResult.innerHTML = `
    <div class="pfc-dashboard">

        <div class="pfc-hero">
            <span>REQUIRED CAPACITOR BANK</span>
            <h2>${Qc.toFixed(2)} <small>kVAR</small></h2>
            <p>Recommended reactive power compensation</p>
        </div>

        <h3>Power Factor Improvement</h3>

        <div class="pfc-comparison">

            <div class="pfc-pf-box">
                <span>Before Correction</span>
                <strong>${initialPF.toFixed(2)}</strong>
            </div>

            <div class="pfc-arrow">→</div>

            <div class="pfc-pf-box">
                <span>After Correction</span>
                <strong>${targetPF.toFixed(2)}</strong>
            </div>

        </div>

        <h3>Electrical Performance</h3>

        <div class="pfc-results">

            <div class="pfc-result-card">
                <h4>Initial Reactive Power</h4>
                <p>${Q1.toFixed(2)} kVAR</p>
            </div>

            <div class="pfc-result-card">
                <h4>Corrected Reactive Power</h4>
                <p>${Q2.toFixed(2)} kVAR</p>
            </div>

            <div class="pfc-result-card">
                <h4>Initial Apparent Power</h4>
                <p>${S1.toFixed(2)} kVA</p>
            </div>

            <div class="pfc-result-card">
                <h4>Corrected Apparent Power</h4>
                <p>${S2.toFixed(2)} kVA</p>
            </div>

            <div class="pfc-result-card">
                <h4>Capacitor Current</h4>
                <p>${capacitorCurrent.toFixed(2)} A</p>
            </div>

            <div class="pfc-result-card">
                <h4>Capacitance per Phase</h4>
                <p>${capacitance.toFixed(2)} μF</p>
            </div>

        </div>

        <div class="pfc-summary">
            <h3>Correction Summary</h3>
            <p>Reactive power compensated: <strong>${Qc.toFixed(2)} kVAR</strong></p>
            <p>Apparent power reduction: <strong>${(S1 - S2).toFixed(2)} kVA</strong></p>
            <p>System: <strong>${phase === "single" ? "Single Phase" : "Three Phase"}</strong></p>
            <p>Frequency: <strong>${frequency} Hz</strong></p>
        </div>

        <div class="pfc-assumptions">
            <strong>Engineering Note:</strong>
            Calculations assume a balanced, sinusoidal system with a lagging
            initial power factor. Actual capacitor bank selection should
            consider harmonics, voltage variations, protection and
            switching requirements.
        </div>

    </div>
`;

});

    updatePFCConnection();

    console.log("Power Factor Correction Calculator initialized.");

}

// Wait until the HTML is ready

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePFC);
} else {
    initializePFC();
}
// ELECTRICAL MOTOR CALCULATOR

function initializeMotorCalculator() {

    const motorPhase = document.getElementById("motorPhase");

    const motorPower = document.getElementById("motorPower");
    const motorPowerUnit = document.getElementById("motorPowerUnit");

    const motorVoltage = document.getElementById("motorVoltage");
    const motorVoltageUnit = document.getElementById("motorVoltageUnit");

    const motorPF = document.getElementById("motorPF");
    const motorEfficiency = document.getElementById("motorEfficiency");

    const motorFrequency = document.getElementById("motorFrequency");

    const motorStartingMultiplier = document.getElementById("motorStartingMultiplier");

    const motorRPM = document.getElementById("motorRPM");

    const motorCalculateBtn = document.getElementById("motorCalculateBtn");
    const motorResult = document.getElementById("motorResult");

    if (!motorPhase || !motorCalculateBtn || !motorResult) {
        console.error("Motor Calculator HTML elements not found.");
        return;
    }
// MOTOR PERFORMANCE CALCULATIONS

motorCalculateBtn.addEventListener("click", function () {

    // Read inputs
    const phase = motorPhase.value;

    let outputPower = Number(motorPower.value);
    const powerUnit = motorPowerUnit.value;

    let voltage = Number(motorVoltage.value);
    const voltageUnit = motorVoltageUnit.value;

    const pf = Number(motorPF.value);
    const efficiencyPercent = Number(motorEfficiency.value);

    const frequency = Number(motorFrequency.value);
    const startingMultiplier = Number(motorStartingMultiplier.value);

    const rpmInput = motorRPM.value.trim();
    const rpm = rpmInput === "" ? null : Number(rpmInput);

    // Convert HP to kW
    if (powerUnit === "HP") {
        outputPower *= 0.746;
    }

    // Convert voltage to volts
    if (voltageUnit === "kV") {
        voltage *= 1000;
    }

    const efficiency = efficiencyPercent / 100;

    // Validate motor parameters

if (!Number.isFinite(outputPower) || outputPower <= 0) {
    motorResult.innerHTML = `<p class="error">Invalid Motor Power. Enter a value greater than 0.</p>`;
    return;
}

if (!Number.isFinite(voltage) || voltage <= 0) {
    motorResult.innerHTML = `<p class="error">Invalid Voltage. Enter a value greater than 0.</p>`;
    return;
}

if (!Number.isFinite(efficiencyPercent) || efficiencyPercent <= 0 || efficiencyPercent > 100) {
    motorResult.innerHTML = `<p class="error">Invalid Efficiency. Enter a value greater than 0% and not exceeding 100%.</p>`;
    return;
}

if (!Number.isFinite(pf) || pf <= 0 || pf > 1) {
    motorResult.innerHTML = `<p class="error">Invalid Power Factor. Enter a value greater than 0 and not exceeding 1.</p>`;
    return;
}

if (!Number.isFinite(startingMultiplier) || startingMultiplier <= 0) {
    motorResult.innerHTML = `<p class="error">Invalid Starting Multiplier. Enter a value greater than 0.</p>`;
    return;
}

if (rpm !== null && (!Number.isFinite(rpm) || rpm <= 0)) {
    motorResult.innerHTML = `<p class="error">Invalid Motor Speed. Enter a value greater than 0 RPM.</p>`;
    return;
}
if (voltage <= 0) {
    motorResult.innerHTML = `<p class="error">Invalid Voltage. Please enter a value greater than 0.</p>`;
    return;
}

if (efficiency <= 0 || efficiency > 100) {
    motorResult.innerHTML = `
        <p class="error">
            Invalid Efficiency. Enter a value greater than 0%
            and not exceeding 100%.
        </p>
    `;
    return;
}

if (startingMultiplier <= 0) {
    motorResult.innerHTML = `<p class="error">Invalid Starting Multiplier. Please enter a value greater than 0.</p>`;
    return;
}

if (pf <= 0 || pf > 1) {
    motorResult.innerHTML = `<p class="error">Invalid Power Factor. PF must be greater than 0 and cannot exceed 1.</p>`;
    return;
}

    // Electrical input power
    const inputPower = outputPower / efficiency;

    // Apparent power
    const apparentPower = inputPower / pf;

    // Reactive power
    const reactivePower = Math.sqrt(
        Math.max(0, apparentPower ** 2 - inputPower ** 2)
    );

    // Rated current
    let ratedCurrent;

    if (phase === "single") {
        ratedCurrent = (apparentPower * 1000) / voltage;
    } else {
        ratedCurrent = (apparentPower * 1000) /
            (Math.sqrt(3) * voltage);
    }

    // Starting current
    const startingCurrent = ratedCurrent * startingMultiplier;

    // Starting apparent power
    let startingApparentPower;

    if (phase === "single") {
        startingApparentPower =
            (voltage * startingCurrent) / 1000;
    } else {
        startingApparentPower =
            (Math.sqrt(3) * voltage * startingCurrent) / 1000;
    }

    // Motor power losses
    const powerLosses = inputPower - outputPower;

    // Motor torque
    const torque = rpm !== null
        ? (9550 * outputPower) / rpm
        : null;

    // Display results
    motorResult.innerHTML = `
        <div class="motor-dashboard">

            <div class="motor-hero">
                <span>RATED MOTOR CURRENT</span>
                <h2>${ratedCurrent.toFixed(2)} <small>A</small></h2>
                <p>Full-load electrical current</p>
            </div>

            <h3>Motor Electrical Performance</h3>

            <div class="motor-results">

                <div class="motor-result-card">
                    <h4>Electrical Input Power</h4>
                    <p>${inputPower.toFixed(2)} kW</p>
                </div>

                <div class="motor-result-card">
                    <h4>Mechanical Output Power</h4>
                    <p>${outputPower.toFixed(2)} kW</p>
                </div>

                <div class="motor-result-card">
                    <h4>Apparent Power</h4>
                    <p>${apparentPower.toFixed(2)} kVA</p>
                </div>

                <div class="motor-result-card">
                    <h4>Reactive Power</h4>
                    <p>${reactivePower.toFixed(2)} kVAR</p>
                </div>

                <div class="motor-result-card">
                    <h4>Motor Efficiency</h4>
                    <p>${efficiencyPercent.toFixed(2)}%</p>
                </div>

                <div class="motor-result-card">
                    <h4>Power Factor</h4>
                    <p>${pf.toFixed(2)}</p>
                </div>

                <div class="motor-result-card">
                    <h4>Power Losses</h4>
                    <p>${powerLosses.toFixed(2)} kW</p>
                </div>

            </div>

            <h3>Motor Starting Performance</h3>

            <div class="motor-results">

                <div class="motor-result-card">
                    <h4>Starting Current</h4>
                    <p>${startingCurrent.toFixed(2)} A</p>
                </div>

                <div class="motor-result-card">
                    <h4>Starting Apparent Power</h4>
                    <p>${startingApparentPower.toFixed(2)} kVA</p>
                </div>

                <div class="motor-result-card">
                    <h4>Starting Current Multiplier</h4>
                    <p>${startingMultiplier.toFixed(2)} ×</p>
                </div>

            </div>

            <h3>Mechanical Performance</h3>

            <div class="motor-results">

                <div class="motor-result-card">
                    <h4>Rated Speed</h4>
                    <p>${rpm !== null ? rpm.toFixed(0) + " RPM" : "Not supplied"}</p>
                </div>

                <div class="motor-result-card">
                    <h4>Shaft Torque</h4>
                    <p>${torque !== null ? torque.toFixed(2) + " Nm" : "Not calculated"}</p>
                </div>

            </div>

            <div class="motor-summary">
                <h3>Motor Summary</h3>
                <p>Motor type: <strong>${phase === "single" ? "Single Phase" : "Three Phase"}</strong></p>
                <p>Rated voltage: <strong>${voltage.toFixed(1)} V</strong></p>
                <p>Supply frequency: <strong>${frequency} Hz</strong></p>
                <p>Rated output: <strong>${outputPower.toFixed(2)} kW</strong></p>
            </div>

            <div class="motor-assumptions">
                <strong>Engineering Note:</strong>
                Starting current is estimated using the entered
                multiplier. Actual starting current depends on
                motor design and starting method. Calculations
                assume balanced sinusoidal operation and
                constant rated voltage.
            </div>

        </div>
    `;

});
    console.log("Electrical Motor Calculator initialized.");

}
// Initialize Motor Calculator after HTML loads

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeMotorCalculator);
} else {
    initializeMotorCalculator();
}
// =====================================
// VOLTEDGE DASHBOARD NAVIGATION
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const dashboard = document.getElementById("dashboard");
    const calculatorCards = document.querySelectorAll(".calculator-card");
    // Automatically count available calculators
const totalCalculators = document.getElementById("totalCalculators");

totalCalculators.textContent = calculatorCards.length;
    const calculators = document.querySelectorAll("main .calculator");

    // Initially hide all calculators
    calculators.forEach(calculator => {
        calculator.style.display = "none";
    });

    // Open selected calculator
    calculatorCards.forEach(card => {

        card.addEventListener("click", function () {

            const calculatorId = this.dataset.calculator;
            const selectedCalculator = document.getElementById(calculatorId);

            if (!selectedCalculator) {
                alert("Calculator not found. Please check its HTML ID.");
                return;
            }

            dashboard.style.display = "none";
            backButton.style.display = "inline-block";

            calculators.forEach(calculator => {
                calculator.style.display = "none";
            });

            selectedCalculator.style.display = "block";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    });
    // Back to dashboard
const backButton = document.getElementById("backToDashboard");

backButton.addEventListener("click", function () {

    calculators.forEach(calculator => {
        calculator.style.display = "none";
    });

    dashboard.style.display = "block";
    backButton.style.display = "none";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// VOLTEDGE SEARCH & CATEGORY FILTER
// =====================================

const searchInput = document.getElementById("calculatorSearch");
const categoryFilter = document.getElementById("categoryFilter");

function filterCalculators() {

    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    let visibleCount = 0;

    calculatorCards.forEach(card => {

        const calculatorName = card.textContent.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchesSearch = calculatorName.includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            cardCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    // Update calculator count
    totalCalculators.textContent = visibleCount;
}

// Listen for search and category changes
searchInput.addEventListener("input", filterCalculators);
categoryFilter.addEventListener("change", filterCalculators);

});
// =====================================
// VOLTEDGE SERVICE WORKER REGISTRATION
// =====================================

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("./service-worker.js")

            .then(registration => {
                console.log(
                    "VoltEdge Service Worker registered successfully:",
                    registration.scope
                );
            })

            .catch(error => {
                console.error(
                    "VoltEdge Service Worker registration failed:",
                    error
                );
            });

    });

}
// =====================================
// VOLTEDGE CURRENT CALCULATOR WIRING
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const threePhaseButton = document.getElementById("threePhaseCalculateBtn");

    if (threePhaseButton) {
        threePhaseButton.addEventListener("click", calculateCurrent);
    }

    const singlePhaseButton = document.getElementById("singlePhaseCalculateBtn");

    if (singlePhaseButton) {
        singlePhaseButton.addEventListener("click", calculateSinglePhase);
    }

});
