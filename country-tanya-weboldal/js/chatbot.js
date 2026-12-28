document.addEventListener("DOMContentLoaded", () => {
    const panel = document.createElement("dialog");
    panel.id = "chatPanel";
    panel.setAttribute("aria-labelledby", "chatHeaderTitle");
    panel.innerHTML = `
        <div class="desk-head">
            <button id="deskBack">←</button>
            <div><strong id="chatHeaderTitle"></strong><small></small></div>
            <div class="desk-lang"><button>HU</button><button>EN</button></div>
            <button id="chatCloseBtn">×</button>
        </div>
        <div id="chatBody" tabindex="-1"></div>
        <form class="desk-compose">
            <input id="chatInput" autocomplete="off" maxlength="500">
            <button id="chatSendBtn">↑</button>
        </form>
        <div class="desk-privacy"></div>`;
    document.body.append(panel);
    const get = selector => panel.querySelector(selector);
    const body = get("#chatBody"), input = get("input"), form = get("form");
    const back = get("#deskBack"), close = get("#chatCloseBtn");
    const fab = document.getElementById("chatFab");
    const t = (hu, en) => SiteLanguage.get() === "en" ? en : hu;
    const steps = ["date", "time", "guests", "name", "email", "notes", "review", "done"];
    const paths = {
        phone: "M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 2-3 2C10 20 4 14 3 6q0-3 2-3Z",
        online: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5",
        date: "M10 4Q11 12 18 13Q11 14 10 22Q9 14 2 13Q9 12 10 4ZM19 2v6m-3-3h6"
    };
    let view, step, answers, error, record, editing, lookup;

    function add(parent, tag, text = "", cls = "") {
        const el = document.createElement(tag);
        el.className = cls;
        el.textContent = text;
        parent.append(el);
        return el;
    }
    function button(parent, text, action, cls) {
        const el = add(parent, "button", text, cls);
        el.type = "button";
        el.onclick = action;
        return el;
    }
    function icon(parent, key) {
        add(parent, "span", "", "desk-icon").innerHTML =
            `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
    }
    function hours() {
        const h = RESTAURANT_CONFIG.openingHours;
        return t("Hétfő–szombat ", "Monday–Saturday ") + h[0].hours + t("\nVasárnap ", "\nSunday ") + h[6].hours;
    }
    function navigate(route) {
        panel.querySelector(".desk-outgoing")?.remove();
        const reverse = route === "choose";
        const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (motion && view === "choose" && !reverse && body.childElementCount) {
            const outgoing = add(panel, "div", "", "desk-outgoing");
            outgoing.inert = true;
            outgoing.style.top = body.offsetTop + "px";
            outgoing.style.height = body.offsetHeight + "px";
            outgoing.append(...body.children);
            outgoing.animate([{opacity: 1}, {opacity: 0, transform: "translateX(-36px)"}],
                {duration: 150, easing: "ease-in"}).onfinish = () => outgoing.remove();
        }
        view = route === "date" ? "ai" : route;
        step = 0;
        answers = {};
        input.value = "";
        error = record = null;
        editing = false;
        lookup = {code: "", email: ""};
        render();
        if (motion) {
            body.animate([{opacity: 0, transform: "translateX(" + (reverse ? -32 : 32) + "px)"},
                {opacity: 1, transform: "none"}], {duration: 240, easing: "ease-out", delay: reverse ? 0 : 80, fill: "backwards"});
        }
    }
    function choose(titles) {
        const intro = add(body, "div", "", "desk-intro");
        const logo = add(intro, "img");
        logo.alt = "";
        logo.src = "favicon.svg";
        add(intro, "h2", titles.choose);
        add(intro, "p", t("Hogyan szeretne foglalni?", "How would you like to book?"));
        const list = add(body, "div", "", "desk-list");
        for (const [key, title, detail] of [
            ["phone", t("Telefonon", "By phone"), t("Telefonos foglalás kipróbálása", "Try the phone booking demo")],
            ["online", t("Online űrlap", "Online form"), t("Gyors foglalás pár kattintással", "Book in just a few clicks")],
            ["date", titles.ai, t("Foglaljon beszélgetve, lépésről lépésre", "Chat with us, step by step")]
        ]) {
            const card = key === "online" ? add(list, "a") : button(list, "", () => navigate(key));
            if (key === "online") card.href = "foglalas.html?lang=" + SiteLanguage.get() + "#reservation";
            icon(card, key);
            const copy = add(card, "span");
            add(copy, "strong", title);
            add(copy, "span", detail);
            add(card, "span", "›", "desk-arrow").ariaHidden = "true";
        }
        const links = add(body, "div", "", "desk-links");
        for (const key of ["modify", "cancel", "hours"]) {
            if (links.children.length) links.append(" · ");
            button(links, titles[key], () => navigate(key));
        }
    }
    function phone() {
        const box = add(body, "div", "", "desk-sheet");
        const number = t("[telefonszám]", "[phone number]");
        icon(box, "phone");
        const line = add(box, "strong", number);
        add(box, "p", hours());
        button(box, t("Hívás", "Call"), () => {
            answers.callShown = true;
            showDemo();
            next.scrollIntoView({block: "nearest"});
        }, "desk-primary");
        const copy = button(box, t("Szám másolása", "Copy number"), async () => {
            try {
                await navigator.clipboard.writeText(number);
            } catch {
                getSelection().selectAllChildren(line);
                if (!document.execCommand("copy")) {
                    copy.textContent = t("Másolja a kijelölt szöveget", "Copy the selected text");
                    return;
                }
                getSelection().removeAllRanges();
            }
            copy.textContent = t("Másolva ✓", "Copied ✓");
        });
        copy.setAttribute("aria-live", "polite");
        const notice = add(box, "small");
        notice.setAttribute("role", "status");
        const next = button(box, t("Próbafoglalás folytatása a chatben", "Continue demo booking in chat"), () => navigate("date"));
        next.hidden = true;
        function showDemo() {
            notice.textContent = t("Demó oldal – a telefonos foglalás itt csak bemutató, valódi hívás nem indul.", "Demo site – phone booking is for demonstration only, no real call is made.");
            next.hidden = false;
        }
        if (answers.callShown) showDemo();
    }
    const noMatch = ["Nem találtunk foglalást ezzel a kóddal és e-mail címmel.", "No booking found with this code and email address."];
    const locked = ["Ez a foglalás már nem módosítható.", "This booking can no longer be changed."];
    function manage() {
        const box = add(body, "div", "", "desk-sheet");
        if (view === "hours") return add(box, "p", hours());
        if (!record) {
            const search = add(box, "form", "", "booking-search");
            search.noValidate = true;
            search.autocomplete = "off";
            for (const [field, title] of [["code", t("Foglalási kód", "Booking code")], ["email", t("E-mail-cím", "Email address")]]) {
                const label = add(search, "label", title);
                const el = add(label, "input");
                el.type = field === "email" ? "email" : "text";
                el.value = lookup[field];
                el.ariaLabel = title;
                el.oninput = () => { lookup[field] = el.value; };
            }
            add(search, "button", t("Foglalás keresése", "Find booking"), "desk-primary").type = "submit";
            add(box, "small", t("Minták", "Examples") + " · " + demoBooking.samples.join(" / ") + " · demo@example.com");
            search.onsubmit = event => {
                event.preventDefault();
                try {
                    record = demoBooking.find(lookup.code, lookup.email);
                    error = record ? null : noMatch;
                } catch { error = "storage"; }
                render();
            };
        } else {
            const cancelled = record.status === "cancelled";
            add(box, "b", cancelled ? t("Foglalás lemondva", "Booking cancelled") : record.code);
            const details = add(box, "dl", "", "booking-details");
            for (const [label, value] of [
                [t("Dátum", "Date"), record.date], [t("Időpont", "Time"), record.time],
                [t("Létszám", "Guests"), record.guests], [t("Név", "Name"), record.name],
                [t("Állapot", "Status"), cancelled ? t("Lemondva", "Cancelled") : t("Aktív", "Active")]
            ]) {
                add(details, "dt", label);
                add(details, "dd", value);
            }
            if (demoBooking.canChange(record)) {
                button(box, t("Módosítás", "Edit"), () => {
                    editing = true;
                    error = null;
                    view = "ai";
                    answers = {...record};
                    input.value = answers.date;
                    render();
                }, "desk-primary");
                button(box, t("Lemondás", "Cancel booking"), () => {
                    if (!confirm(t("Biztosan lemondja a foglalást?", "Are you sure you want to cancel this booking?"))) return;
                    try {
                        record = demoBooking.cancel(record);
                        error = record ? null : locked;
                    } catch { error = "storage"; }
                    render();
                });
            } else if (!cancelled) add(box, "small", t(...locked));
        }
        showError();
    }
    function showError() {
        if (error) add(body, "div", error === "storage" ? demoBooking.storageError() : t(...error), "desk-error").setAttribute("role", "alert");
    }
    const today = () => demoBooking.clock.format(new Date()).split(" ")[0];
    const slots = () => demoBooking.availableTimes(answers.date);
    function submit(value) {
        const key = steps[step];
        value = value.trim();
        if (!value.includes("@")) {
            if (/(?:^|\s)(?:lemond\p{L}*|cancel)(?=$|[\s.!?])/iu.test(value)) return navigate("cancel");
            if (/(?:^|\s)(?:m[oó]dos[ií]t\p{L}*|modify|edit|change)(?=$|[\s.!?])/iu.test(value)) return navigate("modify");
        }
        error = null;
        if (key === "date") {
            if (/^(ma|today)$/i.test(value)) value = today();
            if (/^(holnap|tomorrow)$/i.test(value)) {
                const d = new Date(today() + "T12:00Z");
                d.setUTCDate(d.getUTCDate() + 1);
                value = d.toISOString().slice(0, 10);
            }
            const day = new Date(value + "T12:00Z");
            if (!/^\d{4}-\d\d-\d\d$/.test(value) || value < today() || isNaN(day) || day.toISOString().slice(0,10) !== value)
                error = ["Adjon meg mai vagy későbbi dátumot (ÉÉÉÉ-HH-NN).", "Enter today or a later date (YYYY-MM-DD)."];
            else if (!demoBooking.availableTimes(value).length)
                error = ["Nincs több időpont. Válasszon másik napot.", "No slots left. Choose another day."];
        }
        if (key === "time" && !slots().includes(value)) error = ["Válasszon elérhető időpontot.", "Choose an available time."];
        if (key === "guests" && !/^([1-9]|1\d|20)$/.test(value)) error = ["Írjon egész számot 1 és 20 között.", "Enter a whole number from 1 to 20."];
        if (key === "name" && !/\p{L}.*\p{L}/u.test(value)) error = ["Adjon meg egy fiktív nevet.", "Enter a fictional name."];
        if (key === "email" && !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value)) error = ["Adjon meg érvényes e-mail-címet.", "Enter a valid email address."];
        if (!error) {
            answers[key] = value;
            step = editing && key === "guests" ? steps.indexOf("notes") : step + 1;
            input.value = answers[steps[step]] || "";
        }
        render();
        if (!form.hidden && (error || step >= 3)) input.focus();
    }
    function conversation() {
        const prompts = [
            t("Szívesen segítek asztalt foglalni! Melyik napra szeretne jönni?", "I'd be happy to help you book a table! Which day would you like to visit?"),
            t("Mikor érkeznének?", "What time will you arrive?"),
            t("Hány főre foglalna?", "How many guests?"),
            t("Milyen névre foglalna? Kérjük, fiktív nevet írjon.", "What name should I use? Please enter a fictional name."),
            t("Mi az e-mail-címe? Kérjük, fiktív címet írjon.", "Please enter a fictional email address."),
            t("Van külön kérése?", "Any special requests?")
        ];
        if (editing) prompts[0] = t("Melyik napra módosítaná a foglalást?", "Which date would you like for your booking?");
        const key = steps[step];
        const guestCount = answers.guests + t(" fő", answers.guests === "1" ? " guest" : " guests");
        if (key === "done") {
            const box = add(body, "div", "", "desk-sheet");
            add(box, "b", editing ? t("Foglalás módosítva", "Booking updated") : t("Sikeres próbafoglalás", "Demo booking complete"));
            demoBooking.showCode(add(box, "div"), answers.code);
            add(box, "p", answers.date + " · " + answers.time + " · " + guestCount);
            return;
        }
        for (let i = 0; i <= step && i < prompts.length; i++) {
            if (editing && ["name", "email"].includes(steps[i])) continue;
            add(body, "div", prompts[i], "desk-bubble");
            if (i < step) add(body, "div", answers[steps[i]] || t("Kihagyás", "Skip"), "desk-bubble guest");
        }
        const chips = add(body, "div", "", "desk-chips");
        const chip = label => button(chips, label, () => submit(label));
        if (key === "date") {
            chip(t("Ma", "Today"));
            chip(t("Holnap", "Tomorrow"));
            button(chips, t("Másik nap", "Another day"), () => {
                date.hidden = false;
                date.focus();
                date.showPicker?.();
            });
            const date = add(chips, "input");
            date.type = "date";
            date.hidden = true;
            date.min = today();
            date.ariaLabel = t("Dátum", "Date");
            date.onchange = () => { if (date.value) submit(date.value); };
        }
        if (key === "time") slots().forEach(chip);
        if (key === "guests") {
            for (let n = 1; n <= 6; n++) chip(String(n));
            button(chips, t("Több", "More"), () => input.focus());
        }
        if (key === "notes") button(chips, t("Kihagyás", "Skip"), () => submit(""));
        if (key === "review") {
            const box = add(body, "div", "", "desk-sheet");
            add(box, "b", t("Foglalás összegzése", "Booking summary"));
            add(box, "p", [answers.date + " · " + answers.time + " · " + guestCount, answers.name, answers.email, answers.notes].filter(Boolean).join("\n"));
            button(box, t("Megerősítem", "Confirm"), () => {
                if (!slots().includes(answers.time)) {
                    step = 0;
                    error = ["Az időpont lejárt. Válasszon új napot.", "Time expired. Choose a new day."];
                } else {
                    try {
                        const saved = editing ? demoBooking.update(answers) : demoBooking.create(answers);
                        if (!saved) {
                            error = locked;
                            return render();
                        }
                        answers = {...saved};
                    } catch {
                        error = "storage";
                        return render();
                    }
                    error = null;
                    step++;
                    delete answers.name;
                    delete answers.email;
                    delete answers.notes;

                }
                render();
            }, "desk-primary");
            button(box, t("Módosítok", "Edit"), () => {
                step = 0;
                input.value = answers.date;
                render();
            });
        }
        showError();
        input.inputMode = key === "guests" ? "numeric" : key === "email" ? "email" : "text";
        input.placeholder = key === "guests" ? t("Létszám (1–20)", "Guests (1–20)") : t("Írja meg válaszát…", "Type your reply…");
        input.ariaLabel = prompts[step] || t("Üzenet", "Message");
    }
    function render() {
        const titles = {
            choose: t("Asztalfoglalás", "Table booking"), phone: t("Telefonos foglalás", "Book by phone"),
            ai: t("AI asszisztens", "AI assistant"), modify: t("Foglalás módosítása", "Change booking"),
            cancel: t("Lemondás", "Cancel booking"), hours: t("Nyitvatartás", "Opening hours")
        };
        panel.dataset.view = view;
        get("#chatHeaderTitle").textContent = editing ? titles.modify : titles[view];
        get(".desk-head small").textContent = t("DEMÓ", "DEMO");
        back.hidden = view === "choose";
        back.ariaLabel = t("Vissza", "Back");
        close.ariaLabel = t("Bezárás", "Close");
        get("#chatSendBtn").ariaLabel = t("Küldés", "Send");
        for (const btn of panel.querySelectorAll(".desk-lang button")) {
            btn.setAttribute("aria-pressed", String(btn.textContent.toLowerCase() === SiteLanguage.get()));
        }
        const footer = get(".desk-privacy");
        footer.textContent = t("Demó – a foglalások csak ebben a böngészőben tárolódnak, valódi foglalás nem jön létre. ", "Demo – bookings are stored only in this browser. No real reservation is made. ");
        add(footer, "a", t("Adatkezelés", "Privacy")).href = "privacy.html?lang=" + SiteLanguage.get();
        form.hidden = view !== "ai" || step >= 6;
        body.replaceChildren();
        if (view === "choose") choose(titles);
        else if (view === "phone") phone();
        else if (view === "ai") conversation();
        else manage();
        if (!panel.contains(document.activeElement) || document.activeElement === back && back.hidden) body.focus();
        body.scrollTop = view === "ai" ? body.scrollHeight : 0;
    }
    function open(event) {
        event.preventDefault();
        panel.showModal();
        navigate(event.currentTarget.dataset.route || "choose");
        body.focus();
    }
    for (const link of document.querySelectorAll('a[href="foglalas.html"], [data-route], #chatFab')) {
        link.setAttribute("aria-haspopup", "dialog");
        link.setAttribute("aria-controls", "chatPanel");
        link.addEventListener("click", open);
    }
    document.querySelector(".booking-options")?.removeAttribute("hidden");
    back.onclick = () => {
        if (view === "ai" && steps[step] !== "done" && !confirm(t("Biztosan kilép a foglalásból?", "Are you sure you want to leave the booking?"))) return;
        navigate("choose");
    };
    close.onclick = () => panel.close();
    panel.onclose = () => {
        answers = lookup = record = null;
        input.value = "";
        body.replaceChildren();
        panel.querySelector(".desk-outgoing")?.remove();
        if (document.activeElement === document.body) document.getElementById("hamburgerBtn")?.focus();
    };
    form.onsubmit = event => {
        event.preventDefault();
        submit(input.value);
    };
    for (const btn of panel.querySelectorAll(".desk-lang button")) btn.onclick = () => SiteLanguage.set(btn.textContent.toLowerCase());
    function localize() {
        if (fab) {
            fab.ariaLabel = t("Chat megnyitása", "Open chat");
            if (fab.classList.contains("manage-chat")) document.getElementById("chatFabLabel").textContent = fab.ariaLabel;
        }
        if (panel.open) render();
    }
    SiteLanguage.subscribe(localize);
    localize();
});
