let selectedCar = "";
let selectedImage = "";

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
}

function bookCar(carName) {
  selectedCar = carName;

  const images = {
    "Lamborghini": "https://images.unsplash.com/photo-1511919884226-fd3cad34687c",
    "Ferrari": "https://images.unsplash.com/photo-1542362567-b07e54358753",
    "Toyota Corolla": "https://images.unsplash.com/photo-1549924231-f129b911e442",
    "Honda Civic": "https://images.unsplash.com/photo-1493238792000-8113da705763"
  };

  selectedImage = images[carName];
  document.getElementById("selectedCarImage").src = selectedImage;

  showPage("form");
}

// Convert image to base64
function toBase64(url) {
  return fetch(url)
    .then(res => res.blob())
    .then(blob => new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    }));
}

// Handle Form Submit
document.getElementById("bookingForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const nic = document.getElementById("nic").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;
  const nicFile = document.getElementById("nicPic").files[0];

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Title
  doc.setFontSize(18);
  doc.text("SULANZA CARS - BOOKING FORM", 20, 15);

  doc.setFontSize(12);

  // Draw Form Box
  doc.rect(10, 20, 190, 80);

  // Labels + Values
  doc.text(`Name: ${name}`, 15, 30);
  doc.text(`NIC: ${nic}`, 15, 40);
  doc.text(`Phone: ${phone}`, 15, 50);
  doc.text(`Address: ${address}`, 15, 60);
  doc.text(`Car: ${selectedCar}`, 15, 70);

  // Add Car Image
  try {
    const carBase64 = await toBase64(selectedImage);
    doc.text("Selected Car:", 10, 105);
    doc.addImage(carBase64, "JPEG", 10, 110, 80, 50);
  } catch (err) {
    console.log("Car image failed");
  }

  // Add NIC Image
  if (nicFile) {
    const reader = new FileReader();
    reader.onload = function(event) {
      doc.text("NIC Image:", 110, 105);
      doc.addImage(event.target.result, "JPEG", 110, 110, 80, 50);

      // Save PDF AFTER image loads
      doc.save("booking.pdf");

      sendWhatsApp(name, phone);
    };
    reader.readAsDataURL(nicFile);
  } else {
    doc.save("booking.pdf");
    sendWhatsApp(name, phone);
  }
});

// WhatsApp function
function sendWhatsApp(name, phone) {
  let message = `New Booking:
Name: ${name}
Car: ${selectedCar}
Phone: ${phone}`;

  let whatsapp = `https://wa.me/923069499361?text=${encodeURIComponent(message)}`;
  window.open(whatsapp, "_blank");
}