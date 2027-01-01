let qrForm = document.getElementById("qrForm");
let qrInput = document.getElementById("qrInput");
let qrImage = document.getElementById("qrImage");
let qrResult = document.getElementById("qrResult");
let message = document.getElementById("message");
let generateBtn = document.getElementById("generateBtn");
let downloadBtn = document.getElementById("downloadBtn");

let downloadUrl = null;

qrForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  let text = qrInput.value.trim();

  if (text === "") {
    message.innerText = "Please enter some text or a link.";
    return;
  }

  generateBtn.disabled = true;
  message.innerText = "Generating QR code...";
  qrResult.hidden = true;

  try {
    let apiUrl =
      "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" +
      encodeURIComponent(text);

    let response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("QR code could not be generated.");
    }

    let imageBlob = await response.blob();

    if (downloadUrl !== null) {
      URL.revokeObjectURL(downloadUrl);
    }

    downloadUrl = URL.createObjectURL(imageBlob);

    qrImage.src = downloadUrl;
    downloadBtn.href = downloadUrl;

    qrResult.hidden = false;
    message.innerText = "QR code generated successfully!";
  } catch (error) {
    message.innerText =
      "Could not generate QR code. Check your internet and try again.";
  } finally {
    generateBtn.disabled = false;
  }
});
