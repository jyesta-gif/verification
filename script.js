// --- CONFIGURATION --- //
const CONFIG = {
    FILE_ID: "1MyyNCleY9ct5sL4tQ_f_hUpDNDFNCT0F"
};

// --- AUTO-GENERATED URLS --- //
const PREVIEW_URL = `https://drive.google.com/file/d/${CONFIG.FILE_ID}/preview`;
const DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${CONFIG.FILE_ID}`;

// --- LOGIC --- //

// 1. Download Button
function downloadCertificate() {
    const link = document.createElement("a");
    link.href = DOWNLOAD_URL;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 2. PDF Viewer
window.addEventListener("DOMContentLoaded", () => {
    const iframe = document.getElementById("cert-preview");
    if (iframe) {
        iframe.src = PREVIEW_URL;
    }
});
