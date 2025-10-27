const qrText = document.querySelector("#qr-text");
const sizes = document.querySelector("#sizes");
const generateBtn = document.querySelector("#generateBtn");
const downloadBtn = document.querySelector("#downloadBtn");
const qrBody = document.querySelector(".qr-body");

let size = sizes.value;

generateBtn.addEventListener('click', (e) => {
  e.preventDefault();
  isEmptyInput();
});

sizes.addEventListener('change', (e) => {
  size = e.target.value;
  isEmptyInput();
});

function isEmptyInput() {
  if (qrText.value.trim().length > 0) {
    generateQrCode();
  } else {
    alert("Enter the URL or text to generate your QR Code");
  }
}

function generateQrCode() {
  qrBody.innerHTML = "";
  new QRCode(qrBody, {
    text: qrText.value,
    height: size,
    width: size,
    colorLight: '#ffffff',
    colorDark: '#0f172a',
  });
}

downloadBtn.addEventListener('click', () => {
  let img = document.querySelector('.qr-body img');
  if (img !== null) {
    let imgSrc = img.getAttribute('src');
    downloadBtn.setAttribute("href", imgSrc);
  } else {
    downloadBtn.setAttribute('href', `${document.querySelector('canvas').toDataURL()}`);
  }
});
