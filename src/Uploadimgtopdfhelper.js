import jsPDF from "jspdf";

const MB = 5 * 1024 * 1024;
function loadImage(url) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = async () => {
            try {
                if (img.decode) await img.decode();
                resolve(img);
            } catch (err) {
                reject(err);
            }
        };
        img.onerror = reject;
        console.log(url);
        img.src = url;
    });
}
function imageToCompressedJpeg(img, maxDim, quality) {
    const scale = Math.min(
        1,
        maxDim / Math.max(img.naturalWidth, img.naturalHeight),
    );
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.height = height;
    canvas.width = width;
    const ctx = canvas.getContext("2d");
    ctx.filter = "grayscale(100%)";
    ctx.drawImage(img, 0, 0, width, height);
    return {
        dataUrl: canvas.toDataURL("image/jpeg", quality),
        width,
        height,
    };
}
async function buildPdfFromBlobUrls(blobUrls, maxDim = 1600, quality = 0.72) {
    const doc = new jsPDF({ unit: "pt", format: "a4", compress: true });
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const margin = 18;

    for (let i = 0; i < blobUrls.length; i++) {
        if (i > 0) doc.addPage();
        const img = await loadImage(blobUrls[i]);
        const { dataUrl, width, height } = imageToCompressedJpeg(
            img,
            maxDim,
            quality,
        );
        const ratio = Math.min(
            (pageW - margin * 2) / width,
            (pageH - margin * 2) / height,
        );
        const drawW = width * ratio;
        const drawH = height * ratio;
        const x = (pageW - drawW) / 2;
        const y = (pageH - drawH) / 2;
        doc.addImage(dataUrl, "JPEG", x, y, drawW, drawH, undefined, "FAST");
    }
    return doc.output("blob");
}
export default async function imagesToCappedPdf(blobUrls) {
    const passes = [
        [2000, 0.9],
        [1700, 0.58],
        [1000, 0.45],
    ];
    let pdfBlob = null;
    for (const [i, y] of passes) {
        pdfBlob = await buildPdfFromBlobUrls(blobUrls, i, y);
        console.log(pdfBlob.size);
        if (pdfBlob.size <= MB) break;
    }
    if (!pdfBlob || pdfBlob.size > MB) {
        throw new Error(
            "PDF still exceeds 5MB after compression; please remove few pages",
        );
    }
    const pdfUrl = URL.createObjectURL(pdfBlob);

    // window.open(pdfUrl, "_blank", "noopener,noreferrer");
    return pdfBlob;
}
