document.addEventListener('DOMContentLoaded', function () {
    const langSelect = document.getElementById('lang-select');
    const extensionToggle = document.getElementById('extension-toggle');
    const novelSelect = document.getElementById('novel-select');
    const statusMsg = document.getElementById('status-msg');

    fetch('https://nev.smkpelitapesawaran.sch.id/api/novels-list') 
        .then(res => res.json())
        .then(response => {
            if (response.status === 'success') {
                novelSelect.innerHTML = '<option value="">-- Choose Novel --</option>';
                
                response.data.forEach(novel => {
                    let typeBadge = "📚";
                    if (novel.type === "MANHWA") typeBadge = "🇰🇷 ";
                    if (novel.type === "MANGA") typeBadge = "🇯🇵 ";
                    if (novel.type === "MANHUA") typeBadge = "🇨🇳 ";
                    if (novel.type === "OTHER") typeBadge = "📝 ";

                    novelSelect.innerHTML += `<option value="${novel.slug}">${typeBadge} ${novel.title}</option>`;
                });

                chrome.storage.local.get(['selectedNovelSlug'], function(result) {
                    if (result.selectedNovelSlug) {
                        novelSelect.value = result.selectedNovelSlug;
                    }
                });
            }
        })
        .catch(err => console.error("Gagal memuat daftar novel:", err));

    chrome.storage.local.get(['preferredLanguage', 'extensionActive'], function(result) {
        if (result.preferredLanguage) {
            langSelect.value = result.preferredLanguage;
        } else {
            langSelect.value = 'en';
        }

        if (result.extensionActive !== undefined) {
            extensionToggle.checked = result.extensionActive;
        } else {
            extensionToggle.checked = true;
        }
    });

    novelSelect.addEventListener('change', function() {
        chrome.storage.local.set({ selectedNovelSlug: novelSelect.value }, function() {
            tampilkanStatusSukses();
            
            chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
                if (tabs[0]?.id) {
                    chrome.tabs.reload(tabs[0].id);
                }
            });
        });
    });

    extensionToggle.addEventListener('change', function() {
        chrome.storage.local.set({ extensionActive: extensionToggle.checked }, function() {
            tampilkanStatusSukses();
        });
    });

    langSelect.addEventListener('change', function() {
        chrome.storage.local.set({ preferredLanguage: langSelect.value }, function() {
            tampilkanStatusSukses();
        });
    });

    function tampilkanStatusSukses() {
        statusMsg.style.display = 'block';
        setTimeout(function() {
            statusMsg.style.display = 'none';
        }, 2000);
    }
});