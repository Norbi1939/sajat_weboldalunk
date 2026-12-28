document.addEventListener("DOMContentLoaded", () => {
    const byId = id => document.getElementById(id);
    const form = byId("reserve");
    const date = byId("date");
    const time = byId("time");
    const guests = byId("guests");
    const chips = byId("chips");
    const slots = byId("slots");
    const translate = (hu, en) => SiteLanguage.get() === "en" ? en : hu;
    const {clock} = demoBooking;
    const availableTimes = day => demoBooking.availableTimes(day, date);
    let receipt;
    let attempted = false;

    const translations = [...form.closest("main").querySelectorAll("[data-en],[data-example]")].map(el => {
        const prop = el.dataset.example ? "placeholder" : "textContent";
        const hu = el[prop];
        return () => { el[prop] = translate(hu, el.dataset.example || el.dataset.en); };
    });

    function expand(open) {
        slots.hidden = !open;
        time.setAttribute("aria-expanded", String(open));
    }
    function renderSlots() {
        const current = chips.querySelector(":checked")?.value;
        const options = availableTimes(date.value);
        chips.replaceChildren();
        for (const value of options) {
            const label = document.createElement("label");
            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "time";
            radio.id = label.htmlFor = "slot-" + value.replace(":", "");
            radio.value = value;
            radio.checked = value === current;
            radio.required = true;
            const span = document.createElement("span");
            span.textContent = value;
            label.append(radio, span);
            chips.append(label);
        }
        time.textContent = options.includes(current) ? current : translate("Válasszon", "Choose");
        if (!options.length && date.value && date.validity.valid) {
            chips.textContent = translate("Erre a napra nincs több időpont. Válasszon másik napot.", "No times left. Choose another date.");
        }
    }

    function setGuests(count) {
        guests.value = Math.max(1, Math.min(20, count));
        byId("minus").disabled = guests.value === "1";
        byId("plus").disabled = guests.value === "20";
    }
    byId("minus").onclick = () => setGuests(Number(guests.value) - 1);
    byId("plus").onclick = () => setGuests(Number(guests.value) + 1);
    time.onclick = () => expand(slots.hidden);
    date.onchange = () => {
        renderSlots();
        expand(true);
        if (attempted) validate();
    };
    chips.onchange = event => {
        time.textContent = event.target.value;
        if (attempted) validate();
    };

    function validate() {
        const copy = CHAT_UI_STRINGS[SiteLanguage.get()];
        const values = Object.fromEntries(new FormData(form));
        const options = availableTimes(date.value);
        const errors = {};
        if (!date.value) errors.date = copy.errorRequired;
        else if (!date.validity.valid) errors.date = copy.errorDatePast;
        if (!options.includes(values.time)) {
            errors.time = translate("Válasszon elérhető időpontot.", "Select an available time.");
            expand(true);
        }
        for (const field of ["name", "email"]) {
            if (!values[field]?.trim()) errors[field] = copy.errorRequired;
        }
        const phone = values.phone.trim();
        if (phone && (!/^\+?[\d ()/-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, "")))) {
            errors.phone = copy.errorPhoneInvalid;
        }
        if (values.email && (!byId("email").validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))) {
            errors.email = copy.errorEmailInvalid;
        }
        if (!byId("consent").checked) errors.consent = translate("Kérjük, igazolja, hogy elolvasta a tájékoztatót.", "Please confirm you have read the privacy notice.");
        for (const id of ["date", "time", "name", "phone", "email", "consent"]) {
            byId(id + "Error").textContent = errors[id] || "";
            byId(id).setAttribute("aria-invalid", String(Boolean(errors[id])));
        }
        return Object.keys(errors)[0];
    }
    form.oninput = () => {
        if (attempted) validate();
    };

    function showReceipt() {
        const values = receipt;
        byId("confirmationTitle").textContent = receipt.status === "cancelled"
            ? translate("Mintafoglalás lemondva", "Demo booking cancelled")
            : translate("Sikeres próbafoglalás", "Demo booking complete");
        form.hidden = true;
        byId("confirmation").hidden = false;
        demoBooking.showCode(byId("code"), receipt.code);
        byId("summary").replaceChildren();
        for (const key of ["date", "time", "guests"]) {
            if (!values[key].trim()) continue;
            const term = document.createElement("dt");
            const description = document.createElement("dd");
            term.textContent = form.querySelector('label[for="' + key + '"]').textContent;
            description.textContent = key === "date"
                ? new Date(values.date + "T12:00:00").toLocaleDateString(translate("hu-HU", "en-GB"), {dateStyle: "long"})
                : values[key].trim();
            byId("summary").append(term, description);
        }
    }
    form.onsubmit = event => {
        event.preventDefault();
        if (receipt) return;
        attempted = true;
        renderSlots();
        const invalid = validate();
        if (invalid) {
            byId(invalid).focus();
            return;
        }
        try {
            receipt = demoBooking.create(Object.fromEntries(new FormData(form)));
        } catch {
            byId("saveError").textContent = demoBooking.storageError();
            return;
        }
        if (!receipt) return validate();
        form.reset();
        showReceipt();
        byId("confirmation").focus();
        byId("reservation").scrollIntoView();
    };
    document.addEventListener("demo-change", event => {
        if (event.detail.code !== receipt?.code) return;
        receipt = event.detail;
        showReceipt();
    });

    function localize() {
        translations.forEach(apply => apply());
        byId("minus").setAttribute("aria-label", translate("Egy fővel kevesebb", "Remove one guest"));
        byId("plus").setAttribute("aria-label", translate("Egy fővel több", "Add one guest"));
        byId("submitBooking").textContent = translate("Foglalás elküldése", "Book a table");
        if (receipt) return showReceipt();
        renderSlots();
        if (attempted) validate();
    }
    date.value = clock.format(new Date()).split(" ")[0];
    if (!availableTimes(date.value).length) date.stepUp();
    localize();
    byId("fields").disabled = false;
    SiteLanguage.subscribe(localize);
});
