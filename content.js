console.log("Auto-Scanner Novel Entity Visualizer Aktif!");

let novelDictionary = [];
let userLocale = "en"; 

chrome.storage.local.get(['preferredLanguage', 'extensionActive', 'selectedNovelSlug'], function(result) {
    
    const isExtensionActive = result.extensionActive !== undefined ? result.extensionActive : true;
    if (!isExtensionActive) return;

    const novelSlug = result.selectedNovelSlug;
    if (!novelSlug) {
        console.log("Standby Extension: The user has not selected an active novel in the pop-up menu.");
        return; 
    }

    userLocale = result.preferredLanguage;
    if (!userLocale) {
        userLocale = (navigator.language || navigator.userLanguage).substring(0, 2);
    }

    console.log(`Running a universal scanner for novels: ${novelSlug} [Locale: ${userLocale}]`);

    const apiUrl = `https://nev.smkpelitapesawaran.sch.id/api/novel-keywords?novel_slug=${novelSlug}&locale=${userLocale}`;

    fetch(apiUrl, { cache: "no-store" })
        .then(response => response.ok ? response.json() : null)
        .then(result => {
            if (result && result.status === "success") {
                novelDictionary = result.data;
                if (novelDictionary.length > 0) {
                    startAutoScan();
                }
            }
        })
        .catch(err => console.log("Gagal memuat kamus entitas:", err));
});

function startAutoScan() {
    const keywords = novelDictionary.map(item => escapeRegExp(item.keyword));
    const searchRegex = new RegExp(`\\b(${keywords.join('|')})\\b`, 'gi');
    scanNode(document.body, searchRegex);
    setupHoverListeners();
}

function scanNode(node, regex) {
    if (['SCRIPT', 'STYLE', 'INPUT', 'TEXTAREA', 'NOSCRIPT'].includes(node.nodeName) || 
        node.classList?.contains('novel-entity-popup')) {
        return;
    }

    if (node.nodeType === Node.TEXT_NODE) {
        const text = node.nodeValue;
        if (regex.test(text)) {
            const tempDiv = document.createElement('div');
            
            tempDiv.innerHTML = text.replace(regex, (matched) => {
                const entityData = novelDictionary.find(item => item.keyword.toLowerCase() === matched.toLowerCase());
                if (entityData) {
                    return `<span class="novel-highlight-word" 
                                  data-main-name="${entityData.main_name}"
                                  data-type="${entityData.type}"
                                  data-gender="${entityData.gender || ''}"
                                  data-desc="${entityData.description}"
                                  data-image="${entityData.image_url}"
                                  data-locale="${userLocale}"
                                  data-aliases="${entityData.display_aliases}">${matched}</span>`;
                }
                return matched;
            });

            const fragment = document.createDocumentFragment();
            while (tempDiv.firstChild) {
                fragment.appendChild(tempDiv.firstChild);
            }
            node.parentNode.replaceChild(fragment, node);
        }
    } else {
        for (let i = 0; i < node.childNodes.length; i++) {
            scanNode(node.childNodes[i], regex);
        }
    }
}

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function setupHoverListeners() {
    document.addEventListener("mouseover", function (event) {
        if (event.target.classList.contains("novel-highlight-word")) {
            const el = event.target;
            removeExistingPopup();

            const data = {
                main_name: el.getAttribute("data-main-name"),
                type: el.getAttribute("data-type"),
                gender: el.getAttribute("data-gender"), // Ambil data gender
                description: el.getAttribute("data-desc"),
                image_url: el.getAttribute("data-image"),
                locale: el.getAttribute("data-locale"),
                aliases: el.getAttribute("data-aliases")
            };

            const rect = el.getBoundingClientRect();
            showVisualPopup(data, rect.left + window.scrollX, rect.bottom + window.scrollY);
        }
    });

    document.addEventListener("click", removeExistingPopup);
}

function showVisualPopup(data, posX, posY) {
    const popup = document.createElement("div");
    popup.className = "novel-entity-popup";
    popup.id = "novel-visual-popup";
    popup.style.left = `${posX}px`;
    popup.style.top = `${posY + 5}px`;

    const currentLocale = data.locale || "en"; 

    let defaultImage = chrome.runtime.getURL("avatar-default.png");
    
    if (data.gender === "male") {
        defaultImage = chrome.runtime.getURL("avatar-male.png");
    } else if (data.gender === "female") {
        defaultImage = chrome.runtime.getURL("avatar-female.png");
    }

    let genderBadge = "";
    if (data.gender === "male") {
        const textMale = (currentLocale === "id") ? "Laki-laki" : "Male";
        genderBadge = `<span class="gender-badge male">♂ ${textMale}</span>`;
    } else if (data.gender === "female") {
        const textFemale = (currentLocale === "id") ? "Perempuan" : "Female";
        genderBadge = `<span class="gender-badge female">♀ ${textFemale}</span>`;
    }

    popup.innerHTML = `
        <img src="${data.image_url}" 
             class="novel-entity-image-large" 
             alt="${data.main_name}"
             onerror="this.onerror=null; this.src='${defaultImage}';">
        
        <div class="novel-entity-body">
            <div class="novel-entity-meta-block">
                <h4 class="novel-entity-title">${data.main_name}</h4>
                <div class="novel-badges-wrapper">
                    ${genderBadge}
                    <span class="novel-entity-badge">${data.type}</span>
                </div>
            </div>
            <div class="novel-entity-desc">"${data.description}"</div>
            <div class="novel-entity-aliases">
                <strong>Alias:</strong> ${data.aliases}
            </div>
        </div>
    `;

    document.body.appendChild(popup);
}

function removeExistingPopup() {
    const oldPopup = document.getElementById("novel-visual-popup");
    if (oldPopup) oldPopup.remove();
}