/* =========================================================
   COUNTRY TANYA ÉTTEREM — AI CHAT WIDGET
   =========================================================
   Kommunikál a MEGLÉVŐ, változatlan n8n PROD webhookkal.
   A request/response contract megegyezik a Valenne frontend
   (index-2-chatbot-kesz-FIXED.html) által használttal.

   A frontend NEM dönt intent-ről — kizárólag megjeleníti a
   backend (n8n) válaszát, annak "type" mezője alapján választva
   megjelenítési formát (sima szöveg / success card / error card).
========================================================= */

(function () {
    "use strict";

    // Az induló nyelv az EGYSÉGES, közös weboldal-nyelvi állapotból jön
    // (window.SiteLanguage — js/i18n.js), nem egy külön chat-only
    // alapértelmezésből. Ha valamiért még nem töltődött be az i18n.js,
    // visszaesünk a CHAT_CONFIG.defaultLanguage-re.
    let currentLanguage = (window.SiteLanguage ? window.SiteLanguage.get() : null)
        || (CHAT_CONFIG.defaultLanguage === "en" ? "en" : "hu");
    let isBusy = false;
    let sessionId = null;

    // Igaz, amint a felhasználó ténylegesen elküldött egy üzenetet —
    // ettől kezdve a nyelvváltás már NEM írja felül visszamenőleg
    // az üdvözlő üzenetet (vagy bármi mást a beszélgetésben).
    let hasRealConversationStarted = false;

    // A foglalási mód-választó panel (AI vs. manuális/online) sora a
    // chat-body-ban — élőben tartva, hogy nyelvváltáskor a HELYBEN
    // látható tartalmát (cím, gombok, vagy éppen nyitott űrlap mezői)
    // frissíteni tudjuk anélkül, hogy a beírt adatok elvesznének.
    let bookingChoiceRow = null;
    // A manuális űrlapba korábban beírt értékek — megőrizzük "Vissza"
    // navigáció és nyelvváltás között is, hogy a felhasználó ne veszítse
    // el, amit már kitöltött.
    let manualFormValues = { date: "", time: "", guests: "", name: "", phone: "", email: "", notes: "" };

    // DOM refs (betöltve DOMContentLoaded-kor)
    let chatFab, chatPanel, chatBody, chatInput, chatSendBtn, chatCloseBtn;
    let chatQuickActions, chatPrivacyNotice, chatOnlineStatus, chatFabLabel;
    let langButtons;

    /* ==================== SESSION / HISTORY ==================== */

    function getSessionId() {
        if (sessionId) return sessionId;
        try {
            let stored = sessionStorage.getItem(CHAT_CONFIG.sessionIdStorageKey);
            if (!stored) {
                stored = "ctd-" + Date.now().toString(36) + "-" +
                    Math.random().toString(36).slice(2, 10);
                sessionStorage.setItem(CHAT_CONFIG.sessionIdStorageKey, stored);
            }
            sessionId = stored;
        } catch (e) {
            sessionId = "ctd-fallback-" + Date.now();
        }
        return sessionId;
    }

    function loadHistory() {
        try {
            const raw = sessionStorage.getItem(CHAT_CONFIG.historyStorageKey);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function saveHistory(history) {
        try {
            sessionStorage.setItem(
                CHAT_CONFIG.historyStorageKey,
                JSON.stringify(history.slice(-CHAT_CONFIG.historyMaxMessages))
            );
        } catch (e) {
            /* privát böngészés — nem kritikus */
        }
    }

    function appendToHistory(role, content) {
        if (!content) return;
        const history = loadHistory();
        history.push({ role, content: String(content) });
        saveHistory(history);
    }

    /* ==================== UI STRINGS ==================== */

    function t(key) {
        const strings = CHAT_UI_STRINGS[currentLanguage] || CHAT_UI_STRINGS.hu;
        return strings[key] || "";
    }

    function applyUiStrings() {
        chatOnlineStatus.textContent = t("onlineStatus");
        chatInput.placeholder = t("inputPlaceholder");
        chatSendBtn.setAttribute("aria-label", t("sendButton"));
        chatCloseBtn.setAttribute("aria-label", t("closeButton"));
        chatFabLabel.textContent = t("openButton");

        const headerTitleEl = document.getElementById("chatHeaderTitle");
        if (headerTitleEl) headerTitleEl.textContent = `Country Tanya · ${t("headerTitle")}`;

        const inputLabelEl = document.querySelector('label[for="chatInput"]');
        if (inputLabelEl) inputLabelEl.textContent = t("inputLabel");

        document.querySelector(".chat-lang-toggle")?.setAttribute("aria-label", t("langToggleAria"));

        chatQuickActions.innerHTML = `
            <button type="button" class="chat-quick-btn" data-quick="book">${t("quickBook")}</button>
            <button type="button" class="chat-quick-btn" data-quick="modify">${t("quickModify")}</button>
            <button type="button" class="chat-quick-btn" data-quick="cancel">${t("quickCancel")}</button>
            <button type="button" class="chat-quick-btn" data-quick="hours">${t("quickHours")}</button>
        `;
        chatQuickActions.querySelectorAll("[data-quick]").forEach(btn => {
            btn.addEventListener("click", () => handleQuickAction(btn.dataset.quick));
        });

        // A jogi oldal linkje a chat AKTUÁLIS nyelvét követi, hogy a
        // főoldalról (chatből) megnyitott jogi oldal a kiválasztott
        // nyelven jelenjen meg (privacy.html / privacy-en.html — a jogi
        // TARTALOM maga nem itt, hanem azokban a fájlokban van).
        const privacyHref = currentLanguage === "en" ? "privacy-en.html" : "privacy.html";
        chatPrivacyNotice.innerHTML =
            `${t("privacyNotice")}<a href="${privacyHref}">${t("privacyLinkText")}</a>.`;
    }

    function handleQuickAction(action) {
        const prompts = {
            hu: {
                book: "Szeretnék asztalt foglalni.",
                modify: "Módosítani szeretném a foglalásomat.",
                cancel: "Le szeretném mondani a foglalásomat.",
                hours: "Mikor vannak nyitva?"
            },
            en: {
                book: "I'd like to book a table.",
                modify: "I'd like to modify my reservation.",
                cancel: "I'd like to cancel my reservation.",
                hours: "What are your opening hours?"
            }
        };
        const text = (prompts[currentLanguage] || prompts.hu)[action];
        if (!text) return;
        chatInput.value = text;
        sendMessage();
    }

    /* ==================== LANGUAGE TOGGLE ==================== */

    function setLanguage(lang) {
        currentLanguage = lang === "en" ? "en" : "hu";
        langButtons.forEach(btn => {
            const active = btn.dataset.lang === currentLanguage;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", String(active));
        });
        applyUiStrings();

        // A statikus üdvözlő üzenetet is frissítjük — de KIZÁRÓLAG addig,
        // amíg a felhasználó nem kezdett még valódi beszélgetést. Így a
        // váltás nem fordítja vissza a már elhangzott, valódi
        // felhasználói/AI üzeneteket, és nem hoz létre új buborékot.
        //
        // Szándékosan NEM tárolt DOM-referenciára támaszkodunk, hanem
        // minden nyelvváltáskor élőben megkeressük az aktuális üdvözlő
        // elemet a data-chat-welcome="true" jelölő alapján — így nincs
        // törékeny, esetlegesen elavulttá váló referencia-állapot.
        if (!hasRealConversationStarted && chatBody) {
            const welcomeRow = chatBody.querySelector('[data-chat-welcome="true"]');
            const bubbleEl = welcomeRow && welcomeRow.querySelector(".bubble");
            if (bubbleEl) bubbleEl.textContent = t("welcomeMessage");
        }

        // A foglalási mód-választó / nyitott manuális űrlap is azonnal,
        // oldalfrissítés nélkül vált nyelvet — a beírt adatok megmaradnak.
        refreshBookingChoiceLanguage();
    }

    /* ==================== OPEN / CLOSE ==================== */

    function openChat() {
        chatPanel.hidden = false;
        chatFab.hidden = true;
        document.addEventListener("keydown", onPanelKeydown);

        if (!chatBody.dataset.initialized) {
            chatBody.dataset.initialized = "true";
            const welcomeRow = appendSystemBubble(t("welcomeMessage"), "assistant");
            welcomeRow.dataset.chatWelcome = "true";

            // A foglalási mód-választó panel közvetlenül az üdvözlő
            // üzenet ALATT jelenik meg, egyetlen alkalommal chat-
            // munkamenetenként (ugyanaz a data-initialized kapu védi,
            // mint a welcome bubble-t — nem duplikálódik újranyitáskor).
            bookingChoiceRow = document.createElement("div");
            bookingChoiceRow.className = "chat-msg-row assistant";
            bookingChoiceRow.dataset.chatBookingChoice = "true";
            chatBody.appendChild(bookingChoiceRow);
            renderBookingChoicePanel();
        }

        window.setTimeout(() => chatInput.focus(), 50);
    }

    function closeChat() {
        chatPanel.hidden = true;
        chatFab.hidden = false;
        document.removeEventListener("keydown", onPanelKeydown);
        chatFab.focus();
    }

    function onPanelKeydown(e) {
        if (e.key === "Escape") closeChat();
    }

    /* ==================== FOGLALÁSI MÓD-VÁLASZTÓ + MANUÁLIS ŰRLAP ====================
       Ugyanazt a Maison/Country Tanya foglalási infrastruktúrát használja,
       mint az AI chat: a manuális űrlap NEM ír közvetlenül adatbázisba és
       NEM dönt kapacitásról/nyitvatartásról — kizárólag egy pontosan
       strukturált, egyértelmű természetes nyelvi üzenetet állít össze a
       validált mezőkből, és ugyanazon a webhookon (CHAT_CONFIG.webhookUrl),
       ugyanazzal a session_id/history/restaurant_id kontextussal küldi el,
       mint egy begépelt chat-üzenetet (lásd submitToBackend). A backend
       (n8n) így AZONOS üzleti logikával (kapacitás-, nyitvatartás-ellenőrzés,
       foglalási kód generálás, visszaigazolás) dolgozza fel — a frontend
       sosem dönt ezekről, csak megjeleníti a kapott választ.
    */

    function renderBookingChoicePanel() {
        if (!bookingChoiceRow) return;

        // Az AI-foglalás az elsődleges, hangsúlyos CTA (nagyobb, kiemelt
        // háttér, primary gomb); az online/manuális lehetőség egy
        // visszafogott elválasztó ("Inkább hagyományosan foglalna?") alatt,
        // kisebb, másodlagos (ghost) gombként jelenik meg — de EGYIK sincs
        // elrejtve, mindkettő ugyanúgy kattintható marad.
        bookingChoiceRow.innerHTML = `
            <div class="chat-card booking-choice-card">
                <div class="chat-card-body booking-choice-body">
                    <div class="booking-choice-ai">
                        <p class="booking-choice-ai-eyebrow">${escapeHtml(t("bookingChoiceAiEyebrow"))}</p>
                        <p class="booking-choice-ai-subtitle">${escapeHtml(t("bookingChoiceAiSubtitle"))}</p>
                        <button type="button" class="btn btn-primary booking-choice-ai-btn" data-choice="ai">${escapeHtml(t("bookingChoiceAiBtn"))}</button>
                    </div>
                    <div class="booking-choice-divider"><span>${escapeHtml(t("bookingChoiceManualPrompt"))}</span></div>
                    <button type="button" class="btn btn-ghost booking-choice-manual-btn" data-choice="manual">${escapeHtml(t("bookingChoiceManualBtn"))}</button>
                </div>
            </div>
        `;

        bookingChoiceRow.querySelector('[data-choice="ai"]').addEventListener("click", () => {
            // A jelenlegi AI chat-alapú foglalást indítja — a panel eltűnik,
            // a felhasználó a MEGLÉVŐ, változatlan chat-beviteli mezőt
            // használja tovább (a meglévő AI foglalási logikát nem érinti).
            bookingChoiceRow.remove();
            bookingChoiceRow = null;
            chatInput.focus();
        });
        bookingChoiceRow.querySelector('[data-choice="manual"]').addEventListener("click", renderManualFormPanel);

        scrollToBottom();
    }

    function manualFormFieldConfig() {
        return [
            { name: "date", type: "date", labelKey: "manualFormDate" },
            { name: "time", type: "time", labelKey: "manualFormTime" },
            { name: "guests", type: "number", labelKey: "manualFormGuests", extra: 'min="1" max="20" inputmode="numeric"' },
            { name: "name", type: "text", labelKey: "manualFormName", extra: 'autocomplete="name"' },
            { name: "phone", type: "tel", labelKey: "manualFormPhone", extra: 'autocomplete="tel"' },
            { name: "email", type: "email", labelKey: "manualFormEmail", extra: 'autocomplete="email"' }
        ];
    }

    function renderManualFormPanel() {
        if (!bookingChoiceRow) return;

        const fields = manualFormFieldConfig();
        const fieldsHtml = fields.map(f => `
            <div class="mb-field">
                <label for="mb-${f.name}">${escapeHtml(t(f.labelKey))}</label>
                <input type="${f.type}" id="mb-${f.name}" name="${f.name}" ${f.extra || ""}>
                <span class="mb-error" data-error-for="${f.name}"></span>
            </div>
        `).join("");

        bookingChoiceRow.innerHTML = `
            <div class="chat-card manual-booking-card">
                <div class="chat-card-header">${escapeHtml(t("manualFormTitle"))}</div>
                <form class="manual-booking-form" id="manualBookingForm" novalidate>
                    ${fieldsHtml}
                    <div class="mb-field">
                        <label for="mb-notes">${escapeHtml(t("manualFormNotes"))}</label>
                        <textarea id="mb-notes" name="notes" rows="2"></textarea>
                    </div>
                    <div class="mb-actions">
                        <button type="button" class="btn btn-ghost" id="mbBackBtn">${escapeHtml(t("manualFormBack"))}</button>
                        <button type="submit" class="btn btn-primary" id="mbSubmitBtn">${escapeHtml(t("manualFormSubmit"))}</button>
                    </div>
                </form>
            </div>
        `;

        const form = bookingChoiceRow.querySelector("#manualBookingForm");

        // Korábban beírt értékek visszatöltése (nyelvváltás / "Vissza" után).
        form.querySelectorAll("input, textarea").forEach(el => {
            if (manualFormValues[el.name]) el.value = manualFormValues[el.name];
            el.addEventListener("input", () => {
                manualFormValues[el.name] = el.value;
            });
        });

        bookingChoiceRow.querySelector("#mbBackBtn").addEventListener("click", renderBookingChoicePanel);
        form.addEventListener("submit", onManualFormSubmit);

        scrollToBottom();
    }

    // Nyelvváltáskor a JELENLEG látható panelt (választó VAGY nyitott
    // űrlap) helyben újrarendereljük az új nyelven — az űrlap esetén a
    // manualFormValues megőrzi a beírt adatokat, így a felhasználó nem
    // veszít el semmit egy HU<->EN váltással.
    function refreshBookingChoiceLanguage() {
        if (!bookingChoiceRow) return;
        const hasForm = !!bookingChoiceRow.querySelector("#manualBookingForm");
        if (hasForm) {
            renderManualFormPanel();
        } else {
            renderBookingChoicePanel();
        }
    }

    function validateManualForm(values) {
        const errors = {};

        if (!values.date) {
            errors.date = t("errorRequired");
        } else {
            const parsed = new Date(values.date + "T00:00:00");
            if (isNaN(parsed.getTime())) {
                errors.date = t("errorDateInvalid");
            } else {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                if (parsed < today) errors.date = t("errorDatePast");
            }
        }

        if (!values.time) {
            errors.time = t("errorRequired");
        } else if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(values.time)) {
            errors.time = t("errorTimeInvalid");
        }

        if (!values.guests) {
            errors.guests = t("errorRequired");
        } else {
            const guestsNum = Number(values.guests);
            if (!Number.isInteger(guestsNum) || guestsNum < 1 || guestsNum > 20) {
                errors.guests = t("errorGuestsInvalid");
            }
        }

        if (!values.name || !values.name.trim()) {
            errors.name = t("errorRequired");
        }

        if (!values.phone || !values.phone.trim()) {
            errors.phone = t("errorRequired");
        } else if (!/^[+\d][\d\s\-()]{5,}$/.test(values.phone.trim())) {
            errors.phone = t("errorPhoneInvalid");
        }

        if (!values.email || !values.email.trim()) {
            errors.email = t("errorRequired");
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
            errors.email = t("errorEmailInvalid");
        }

        return errors;
    }

    function buildManualBookingMessage(v) {
        const lines = [
            t("manualBookingIntro"),
            `${t("manualFormDate")}: ${v.date}`,
            `${t("manualFormTime")}: ${v.time}`,
            `${t("manualFormGuests")}: ${v.guests}`,
            `${t("manualFormName")}: ${v.name.trim()}`,
            `${t("manualFormPhone")}: ${v.phone.trim()}`,
            `${t("manualFormEmail")}: ${v.email.trim()}`
        ];
        if (v.notes && v.notes.trim()) {
            lines.push(`${t("manualFormNotesShort")}: ${v.notes.trim()}`);
        }
        return lines.join("\n");
    }

    async function onManualFormSubmit(e) {
        e.preventDefault();
        if (isBusy) return;

        const form = e.target;
        const values = {};
        form.querySelectorAll("input, textarea").forEach(el => {
            values[el.name] = el.value;
        });
        manualFormValues = values;

        const errors = validateManualForm(values);

        form.querySelectorAll(".mb-error").forEach(el => { el.textContent = ""; });
        form.querySelectorAll(".has-error").forEach(el => { el.classList.remove("has-error"); });

        const errorFields = Object.keys(errors);
        if (errorFields.length) {
            errorFields.forEach(field => {
                const errEl = form.querySelector(`[data-error-for="${field}"]`);
                if (errEl) errEl.textContent = errors[field];
                const inputEl = form.querySelector(`[name="${field}"]`);
                if (inputEl) inputEl.classList.add("has-error");
            });
            form.querySelector(`[name="${errorFields[0]}"]`)?.focus();
            return;
        }

        const resultType = await submitManualBookingToBackend(values);

        // Csak SIKERES foglalás/módosítás/lemondás esetén tűnik el végleg a
        // panel — hiba vagy bizonytalan ("needs_info") válasz esetén az
        // űrlap a beírt adatokkal visszaáll, hogy a felhasználó javíthasson
        // és újraküldhesse, anélkül hogy mindent újra be kellene gépelnie.
        if (resultType === "success" || resultType === "modified" || resultType === "cancelled") {
            bookingChoiceRow?.remove();
            bookingChoiceRow = null;
        } else if (bookingChoiceRow) {
            renderManualFormPanel();
        }
    }

    /* ==================== RENDERING ==================== */

    function scrollToBottom() {
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function appendSystemBubble(text, role) {
        const row = document.createElement("div");
        row.className = `chat-msg-row ${role}`;
        const bubble = document.createElement("div");
        bubble.className = "bubble";
        bubble.textContent = text;
        row.appendChild(bubble);
        chatBody.appendChild(row);
        scrollToBottom();
        return row;
    }

    function appendUserMessage(text) {
        return appendSystemBubble(text, "user");
    }

    function appendAssistantMessage(text) {
        return appendSystemBubble(text, "assistant");
    }

    function appendErrorMessage(text) {
        const row = document.createElement("div");
        row.className = "chat-msg-row error";
        const bubble = document.createElement("div");
        bubble.className = "bubble";
        bubble.textContent = text;
        row.appendChild(bubble);
        chatBody.appendChild(row);
        scrollToBottom();
    }

    function showTypingIndicator() {
        const row = document.createElement("div");
        row.className = "chat-msg-row assistant";
        row.id = "typingRow";
        row.setAttribute("aria-label", t("typingLabel"));
        row.innerHTML = `
            <div class="typing-indicator"><span></span><span></span><span></span></div>
        `;
        chatBody.appendChild(row);
        scrollToBottom();
        return row;
    }

    function removeTypingIndicator() {
        document.getElementById("typingRow")?.remove();
    }

    function formatDate(dateStr) {
        if (!dateStr) return "";
        // ISO YYYY-MM-DD -> lokalizált megjelenítés
        const parts = String(dateStr).split("-");
        if (parts.length !== 3) return dateStr;
        return currentLanguage === "en"
            ? `${parts[0]}-${parts[1]}-${parts[2]}`
            : `${parts[0]}.${parts[1]}.${parts[2]}.`;
    }

    function formatTime(timeStr) {
        if (!timeStr) return "";
        return String(timeStr).slice(0, 5);
    }

    function appendSuccessCard(kind, data) {
        // kind: "book" | "modify" | "cancel"
        const titleKey = kind === "book" ? "successBookTitle"
            : kind === "modify" ? "successModifyTitle"
            : "successCancelTitle";

        const row = document.createElement("div");
        row.className = "chat-msg-row assistant";

        const card = document.createElement("div");
        card.className = "chat-card";

        const header = document.createElement("div");
        header.className = "chat-card-header";
        header.textContent = t(titleKey);
        card.appendChild(header);

        const body = document.createElement("div");
        body.className = "chat-card-body";

        if (data.booking_code) {
            const codeBox = document.createElement("div");
            codeBox.className = "booking-code-box";
            codeBox.innerHTML = `
                <div>
                    <div style="font-size:0.76rem;color:var(--color-text-soft);">${t("bookingCodeLabel")}</div>
                    <code>${escapeHtml(data.booking_code)}</code>
                </div>
                <button type="button" class="copy-btn" data-copy="${escapeHtml(data.booking_code)}">${t("copyButton")}</button>
            `;
            body.appendChild(codeBox);
        }

        if (data.date || data.time || data.guests) {
            const details = document.createElement("div");
            details.style.marginTop = "6px";
            const rows = [];
            if (data.date) rows.push(`<div class="chat-card-row"><span class="label">${currentLanguage === "en" ? "Date" : "Dátum"}</span><span class="value">${formatDate(data.date)}</span></div>`);
            if (data.time) rows.push(`<div class="chat-card-row"><span class="label">${currentLanguage === "en" ? "Time" : "Időpont"}</span><span class="value">${formatTime(data.time)}</span></div>`);
            if (data.guests) rows.push(`<div class="chat-card-row"><span class="label">${currentLanguage === "en" ? "Guests" : "Létszám"}</span><span class="value">${data.guests} ${t("guestsLabel")}</span></div>`);
            details.innerHTML = rows.join("");
            body.appendChild(details);
        }

        if (data.message) {
            const msg = document.createElement("div");
            msg.style.color = "var(--color-text-soft)";
            msg.style.marginTop = "4px";
            msg.textContent = data.message;
            body.appendChild(msg);
        }

        card.appendChild(body);
        row.appendChild(card);
        chatBody.appendChild(row);

        card.querySelector("[data-copy]")?.addEventListener("click", onCopyBookingCode);

        scrollToBottom();
    }

    function onCopyBookingCode(e) {
        const btn = e.currentTarget;
        const code = btn.dataset.copy;
        const done = () => {
            const original = t("copyButton");
            btn.textContent = t("copiedLabel");
            btn.classList.add("copied");
            window.setTimeout(() => {
                btn.textContent = original;
                btn.classList.remove("copied");
            }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).then(done).catch(done);
        } else {
            done();
        }
    }

    function escapeHtml(str) {
        const div = document.createElement("div");
        div.textContent = String(str);
        return div.innerHTML;
    }

    /* ==================== RESPONSE HANDLING ====================
       A backend válaszát (type mező) jelenítjük meg — a frontend
       nem dönt saját maga intent-ről, csak megjelenítési formátumot
       választ a kapott type alapján.
    */

    const ERROR_TYPES = new Set([
        "technical_error", "rate_limit", "invalid_origin", "invalid_input",
        "invalid", "invalid_restaurant", "security_block", "not_found",
        "full", "closed", "invalid_slot", "unauthorized"
    ]);

    function extractReply(data) {
        if (typeof data === "string" && data.trim()) return data.trim();
        if (Array.isArray(data) && data.length) return extractReply(data[0]);
        if (!data || typeof data !== "object") return "";
        const candidates = [data.reply, data.output, data.message, data.text, data.response, data.answer, data.content];
        for (const v of candidates) {
            if (typeof v === "string" && v.trim()) return v.trim();
        }
        if (data.data && typeof data.data === "object") return extractReply(data.data);
        if (data.body && typeof data.body === "object") return extractReply(data.body);
        return "";
    }

    function handleResponse(data) {
        const payload = Array.isArray(data) ? data[0] : data;
        const type = payload && typeof payload === "object" ? payload.type : undefined;
        const replyText = extractReply(data);

        if (type === "success" && payload.booking_code) {
            appendSuccessCard("book", payload);
            appendToHistory("assistant", replyText || t("successBookTitle"));
            return type;
        }
        if (type === "modified") {
            appendSuccessCard("modify", payload);
            appendToHistory("assistant", replyText || t("successModifyTitle"));
            return type;
        }
        if (type === "cancelled") {
            appendSuccessCard("cancel", payload);
            appendToHistory("assistant", replyText || t("successCancelTitle"));
            return type;
        }
        if (type && ERROR_TYPES.has(type)) {
            const msg = replyText || t("networkError");
            appendErrorMessage(msg);
            appendToHistory("assistant", msg);
            return type;
        }

        // needs_info / általános kérdés / ismeretlen type — sima assistant üzenet
        if (replyText) {
            appendAssistantMessage(replyText);
            appendToHistory("assistant", replyText);
        } else {
            const fallback = currentLanguage === "en"
                ? "I received your message, but no text response came back from the server."
                : "Megkaptam az üzenetet, de a szerver nem küldött vissza szöveges választ.";
            appendAssistantMessage(fallback);
        }
        return type || "needs_info";
    }

    /* ==================== SEND ==================== */

    function setBusy(busy) {
        isBusy = busy;
        chatSendBtn.disabled = busy;
        chatInput.disabled = busy;

        // A manuális foglalási űrlap "Foglalás véglegesítése" gombja is
        // letiltásra kerül küldés közben (dupla beküldés elleni védelem) —
        // ha éppen az az űrlap küldött be egy kérést.
        const mbSubmitBtn = document.getElementById("mbSubmitBtn");
        if (mbSubmitBtn) {
            mbSubmitBtn.disabled = busy;
            mbSubmitBtn.textContent = busy ? t("manualFormSubmitting") : t("manualFormSubmit");
        }
    }

    // Közös, alacsony szintű hálózati hívás — mind az AI chat (folyószöveg),
    // mind a manuális/online foglalás (strukturált JSON) ugyanezen az EGY
    // függvényen megy át, csak eltérő URL-t és body-t adnak neki. A válasz
    // feldolgozása (handleResponse) és a hibakezelés/typing-indikátor/
    // busy-állapot minden esetben AZONOS — a frontend sosem dönt saját maga
    // kapacitásról/foglalási logikáról, csak a backend válaszát jeleníti meg.
    // Visszaadja a válasz "type" mezőjét (pl. "success"/"modified"/
    // "cancelled"/hibatípus/"needs_info"), hogy a hívó eldönthesse, mi
    // történjen ezután (pl. a manuális űrlap eltűnjön-e vagy maradjon).
    async function performBackendRequest(url, body, displayText) {
        hasRealConversationStarted = true;
        appendUserMessage(displayText);
        appendToHistory("user", displayText);

        setBusy(true);
        showTypingIndicator();

        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), CHAT_CONFIG.requestTimeoutMs);

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json, text/plain"
                },
                body: JSON.stringify(body),
                signal: controller.signal
            });

            const contentType = response.headers.get("content-type") || "";
            let data = null;
            try {
                data = contentType.includes("application/json")
                    ? await response.json()
                    : await response.text();
            } catch (parseError) {
                data = null;
            }

            removeTypingIndicator();

            if (data === null && !response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            return handleResponse(data);

        } catch (error) {
            removeTypingIndicator();
            const isTimeout = error && error.name === "AbortError";
            const msg = isTimeout ? t("timeoutError") : t("networkError");
            appendErrorMessage(msg);
            return "network_error";
        } finally {
            window.clearTimeout(timeoutId);
            setBusy(false);
            chatInput.focus();
        }
    }

    // AI chat (folyószöveges) útvonal — VÁLTOZATLAN request-alak, a MEGLÉVŐ
    // AI webhookra megy (CHAT_CONFIG.webhookUrl).
    async function submitToBackend(text) {
        return performBackendRequest(CHAT_CONFIG.webhookUrl, {
            message: text,
            restaurant_id: CHAT_CONFIG.restaurantId,
            language: currentLanguage,
            session_id: getSessionId(),
            source: "website",
            page_url: window.location.href,
            timestamp: new Date().toISOString(),
            history: loadHistory()
        }, text);
    }

    // Manuális/online foglalás — determinisztikus, LLM-mentes útvonal:
    // STRUKTURÁLT JSON-t küld (nincs "message" mező!) a direct-booking
    // végpontra (CHAT_CONFIG.directBookingWebhookUrl — jelenleg TEST). A
    // chat-buborékban/history-ban megjelenő szöveg (buildManualBookingMessage)
    // KIZÁRÓLAG megjelenítési célú — a ténylegesen elküldött payload sosem
    // tartalmaz szabad szöveget, ezért a backend LLM-értelmezés nélkül,
    // determinisztikusan dolgozza fel.
    async function submitManualBookingToBackend(values) {
        const payload = {
            restaurant_id: CHAT_CONFIG.restaurantId,
            language: currentLanguage,
            session_id: getSessionId(),
            date: values.date,
            time: values.time,
            guests: Number(values.guests),
            name: values.name.trim(),
            phone: values.phone.trim(),
            email: values.email.trim(),
            notes: values.notes && values.notes.trim() ? values.notes.trim() : ""
        };
        const displayText = buildManualBookingMessage(values);
        return performBackendRequest(CHAT_CONFIG.directBookingWebhookUrl, payload, displayText);
    }

    async function sendMessage() {
        const text = chatInput.value.trim();
        if (!text || isBusy) return;

        chatInput.value = "";
        autoResizeInput();

        await submitToBackend(text);
    }

    /* ==================== INPUT UX ==================== */

    function autoResizeInput() {
        chatInput.style.height = "auto";
        chatInput.style.height = Math.min(chatInput.scrollHeight, 100) + "px";
    }

    function initInputHandlers() {
        chatInput.addEventListener("input", autoResizeInput);
        chatInput.addEventListener("keydown", e => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
        chatSendBtn.addEventListener("click", sendMessage);
    }

    /* ==================== INIT ==================== */

    document.addEventListener("DOMContentLoaded", () => {
        chatFab = document.getElementById("chatFab");
        chatPanel = document.getElementById("chatPanel");
        chatBody = document.getElementById("chatBody");
        chatInput = document.getElementById("chatInput");
        chatSendBtn = document.getElementById("chatSendBtn");
        chatCloseBtn = document.getElementById("chatCloseBtn");
        chatQuickActions = document.getElementById("chatQuickActions");
        chatPrivacyNotice = document.getElementById("chatPrivacyNotice");
        chatOnlineStatus = document.getElementById("chatOnlineStatus");
        chatFabLabel = document.getElementById("chatFabLabel");
        langButtons = document.querySelectorAll(".chat-lang-toggle button");

        document.querySelectorAll("[data-open-chat]").forEach(el => {
            el.addEventListener("click", openChat);
        });
        chatCloseBtn.addEventListener("click", closeChat);

        // A chat saját, meglévő HU/EN gombjai (ha a felhasználó közvetlenül
        // itt kattint) a KÖZÖS weboldal-nyelvi állapotot állítják be —
        // nem egy elkülönült chat-only állapotot. Ez biztosítja, hogy a
        // fejléc nyelvváltója és a chat saját váltója SOHA ne kerülhessen
        // egymástól független állapotba (lásd js/i18n.js: SiteLanguage).
        langButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                if (window.SiteLanguage) {
                    window.SiteLanguage.set(btn.dataset.lang);
                } else {
                    setLanguage(btn.dataset.lang);
                }
            });
        });

        // Ha a weboldal bármely más pontján (pl. a fejléc közös
        // nyelvváltóján) megváltozik a nyelv, a chat AZONNAL kövesse —
        // akkor is, ha a chat panel már nyitva van.
        if (window.SiteLanguage) {
            window.SiteLanguage.subscribe(lang => setLanguage(lang));
        }

        setLanguage(currentLanguage);
        initInputHandlers();
    });
})();
