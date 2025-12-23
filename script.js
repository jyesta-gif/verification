// --- CONFIGURATION --- //
const CONFIG = {
    FILE_ID: "15o6l-tPtThkvzUrSWQui_eeArhQelaP6"
};

// --- AUTO-GENERATED URLS --- //
const PREVIEW_URL = `https://drive.google.com/file/d/${CONFIG.FILE_ID}/preview`;
const DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${CONFIG.FILE_ID}`;

// --- LOGIC --- //

// Download Button
function downloadCertificate() {
    const link = document.createElement("a");
    link.href = DOWNLOAD_URL;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// PDF Viewer
window.addEventListener("DOMContentLoaded", () => {
    const iframe = document.getElementById("cert-preview");
    if (iframe) {
        iframe.src = PREVIEW_URL;
    }
});
