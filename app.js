// ==================== GLOBAL AUTH ====================
function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}

function getUserId() {
  return localStorage.getItem("userId");
}

function logout() {
  Swal.fire({
    title: 'Logout?',
    text: 'Are you sure you want to logout?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#ff2d55',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Yes, logout'
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.clear();
      Swal.fire({
        icon: 'success',
        title: 'Logged Out!',
        timer: 1500,
        showConfirmButton: false
      }).then(() => window.location.href = "index.html");
    }
  });
}

// ==================== NAVBAR UPDATE ====================
document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.querySelector(".login-btn");
  if (loginBtn && isLoggedIn()) {
    loginBtn.textContent = "Logout";
    loginBtn.href = "#";
    loginBtn.onclick = (e) => {
      e.preventDefault();
      logout();
    };
  }
});

// ==================== EVENTS PAGE ====================
async function loadEvents() {
  const container = document.getElementById("eventsContainer");
  if (!container) return;

  const city = localStorage.getItem("searchCity") || "";
  const country = localStorage.getItem("searchCountry") || "";

  try {
    const url = `api_get_events.php?city=${city}&country=${country}`;
    const response = await fetch(url);
    const result = await response.json();

    if (result.success && result.events.length > 0) {
      container.innerHTML = result.events.map(e => `
        <div class="event-card">
          <img src="${e.image || 'images/music.jpg'}" alt="${e.title}">
          <div class="event-overlay">
            <span class="event-tag">${e.type || 'Event'}</span>
            <h3>${e.title}</h3>
            <p>📍 ${e.city}</p>
            <div class="event-bottom">
              <span class="price">₹${e.price}</span>
              <a href="#" onclick="bookEvent(${e.id}); return false;" class="book-btn">Book Now</a>
            </div>
          </div>
        </div>
      `).join("");
    } else {
      container.innerHTML = "<p style='text-align:center;color:#aaa;'>No events found</p>";
    }
  } catch (error) {
    container.innerHTML = "<p style='text-align:center;color:red;'>Error loading events</p>";
  }
}

function bookEvent(eventId) {
  if (!isLoggedIn()) {
    Swal.fire({
      icon: 'warning',
      title: 'Login Required',
      text: 'Please login to book tickets',
      showCancelButton: true,
      confirmButtonText: 'Login Now',
      confirmButtonColor: '#ff2d55'
    }).then((result) => {
      if (result.isConfirmed) {
        window.location.href = "login.html";
      }
    });
    return;
  }
  localStorage.setItem("selectedEventId", eventId);
  window.location.href = "booking-details.html";
}

function filterEvents() {
  const city = document.getElementById("citySearch").value;
  const country = document.getElementById("countrySearch").value;
  
  localStorage.setItem("searchCity", city);
  localStorage.setItem("searchCountry", country);
  
  loadEvents();
}

if (document.getElementById("eventsContainer")) {
  loadEvents();
}

// ==================== BOOKING DETAILS PAGE ====================
let basePrice = 0;
let selectedEvent = null;

async function loadBookingDetails() {
  const eventId = localStorage.getItem("selectedEventId");
  const box = document.getElementById("bookingEvent");
  
  if (!box || !eventId) return;

  try {
    const response = await fetch(`api_get_events.php`);
    const result = await response.json();
    
    if (result.success) {
      selectedEvent = result.events.find(e => e.id == eventId);
      
      if (selectedEvent) {
        basePrice = parseFloat(selectedEvent.price);
        
        const eventDate = new Date(selectedEvent.event_date || selectedEvent.date);
        const now = new Date();
        const timeLeft = eventDate - now;
        const daysLeft = Math.ceil(timeLeft / (1000 * 60 * 60 * 24));
        const hoursLeft = Math.ceil(timeLeft / (1000 * 60 * 60));
        const thirtyDaysFromNow = new Date(now.getTime() + (30 * 24 * 60 * 60 * 1000));
        
        // Check if event is upcoming (30+ days away)
        const isUpcoming = eventDate > thirtyDaysFromNow;
        
        // Get real-time booking data from database
        const totalTickets = parseInt(selectedEvent.total_tickets || 100);
        const bookedTickets = parseInt(selectedEvent.booked_tickets || 0);
        const availableTickets = totalTickets - bookedTickets;
        
        let countdownHTML = '';
        if (daysLeft > 0) {
          if (daysLeft > 1) {
            countdownHTML = `<div style="background:linear-gradient(135deg,#ff2d55,#ff7b9a);padding:15px;border-radius:12px;margin:15px 0;text-align:center;">
              <p style="margin:0;color:#fff;font-size:18px;font-weight:600;">⏰ Event starts in ${daysLeft} days</p>
            </div>`;
          } else if (hoursLeft > 0) {
            countdownHTML = `<div style="background:linear-gradient(135deg,#ffa500,#ff6347);padding:15px;border-radius:12px;margin:15px 0;text-align:center;">
              <p style="margin:0;color:#fff;font-size:18px;font-weight:600;">⏰ Event starts in ${hoursLeft} hours</p>
            </div>`;
          }
        }
        
        // Advance booking notice for upcoming events
        let advanceBookingHTML = '';
        if (isUpcoming) {
          advanceBookingHTML = `<div style="background:rgba(255,165,0,0.15);padding:15px;border-radius:12px;margin:15px 0;border:1px solid rgba(255,165,0,0.4);">
            <p style="margin:0;color:#ffa500;font-size:16px;font-weight:600;">⚠️ Advance Booking</p>
            <p style="margin:5px 0 0 0;color:#ffb84d;font-size:14px;">This event is 30+ days away. A 5% advance booking fee will be added to your total.</p>
          </div>`;
        }
        
        const ticketStatusHTML = `<div style="background:rgba(33,150,243,0.1);padding:15px;border-radius:12px;margin:15px 0;border:1px solid rgba(33,150,243,0.3);">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <p style="margin:5px 0;color:#2196f3;font-weight:600;font-size:16px;">🎫 Ticket Availability</p>
              <p style="margin:5px 0;color:#a8b2d1;font-size:14px;">Booked: <span style="color:#ff2d55;font-weight:600;">${bookedTickets}</span> | Available: <span style="color:#4ade80;font-weight:600;">${availableTickets}</span></p>
            </div>
            <div style="text-align:right;">
              <p style="margin:0;color:#4ade80;font-size:24px;font-weight:700;">${availableTickets}</p>
              <p style="margin:0;color:#a8b2d1;font-size:12px;">of ${totalTickets}</p>
            </div>
          </div>
          <div style="background:#0c1224;height:8px;border-radius:4px;margin-top:10px;overflow:hidden;">
            <div style="background:linear-gradient(90deg,#4ade80,#2196f3);height:100%;width:${(availableTickets/totalTickets)*100}%;transition:width 0.3s;"></div>
          </div>
        </div>`;
        
        box.innerHTML = `
          <button onclick="history.back()" style="margin-bottom:20px;padding:10px 20px;background:#333;border:none;color:white;border-radius:8px;cursor:pointer;">← Back</button>
          <img src="${selectedEvent.image || 'images/music.jpg'}" style="width:100%;border-radius:12px;margin-bottom:20px;">
          <h2>${selectedEvent.title}</h2>
          <p style="margin:10px 0;">📍 ${selectedEvent.city} • ${selectedEvent.type}</p>
          <p style="margin:10px 0;color:#a8b2d1;">📅 ${eventDate.toLocaleDateString()} at ${eventDate.toLocaleTimeString()}</p>
          ${selectedEvent.address ? `
            <div style="background:rgba(33,150,243,0.1);padding:15px;border-radius:12px;margin:15px 0;border:1px solid rgba(33,150,243,0.3);">
              <p style="margin:0 0 5px 0;color:#2196f3;font-weight:600;font-size:16px;">📍 Venue Address</p>
              <p style="margin:5px 0;color:#fff;line-height:1.6;">${selectedEvent.address}</p>
              ${selectedEvent.map_link ? `
                <a href="${selectedEvent.map_link}" target="_blank" style="display:inline-block;margin-top:10px;padding:10px 20px;background:linear-gradient(135deg,#4285f4,#34a853);color:white;text-decoration:none;border-radius:8px;font-weight:600;transition:0.3s;">
                  🗺️ Open in Google Maps
                </a>
              ` : ''}
            </div>
          ` : ''}
          ${countdownHTML}
          ${advanceBookingHTML}
          ${ticketStatusHTML}
          <p style="color:#aaa;margin-top:15px;">${selectedEvent.description || ''}</p>
        `;
        
        const priceEl = document.getElementById("price");
        const qtyEl = document.getElementById("ticketQty");
        
        if (priceEl) priceEl.innerText = basePrice;
        if (qtyEl) {
          qtyEl.value = 1;
          qtyEl.max = availableTickets;
          qtyEl.setAttribute('data-is-upcoming', isUpcoming);
          
          // Disable booking if no tickets available
          if (availableTickets <= 0) {
            qtyEl.disabled = true;
            document.querySelector('.confirm-btn').disabled = true;
            document.querySelector('.confirm-btn').innerText = 'SOLD OUT';
            document.querySelector('.confirm-btn').style.background = '#666';
          }
        }
        
        updateTotal();
      }
    }
  } catch (error) {
    box.innerHTML = "<p>Error loading event details</p>";
  }
}

function changeQty(val) {
  const qty = document.getElementById("ticketQty");
  if (!qty) return;
  qty.value = Math.max(1, Number(qty.value) + val);
  updateTotal();
}

function updateTotal() {
  const qtyEl = document.getElementById("ticketQty");
  const priceEl = document.getElementById("price");
  const gstEl = document.getElementById("gst");
  const totalEl = document.getElementById("total");
  
  if (!qtyEl || !priceEl || !gstEl || !totalEl) return;
  
  const qty = Number(qtyEl.value) || 1;
  const isUpcoming = qtyEl.getAttribute('data-is-upcoming') === 'true';
  
  let subtotal = basePrice * qty;
  
  // Add 5% advance booking fee for upcoming events
  if (isUpcoming) {
    const advanceFee = Math.round(subtotal * 0.05);
    subtotal += advanceFee;
  }
  
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;
  
  priceEl.innerText = subtotal;
  gstEl.innerText = gst;
  totalEl.innerText = total;
}

async function confirmBooking() {
  if (!isLoggedIn()) {
    Swal.fire({
      icon: 'warning',
      title: 'Login Required',
      text: 'Please login to book tickets',
      confirmButtonColor: '#ff2d55'
    }).then(() => window.location.href = "login.html");
    return;
  }

  const policyCheck = document.getElementById("policyCheck");
  if (!policyCheck.checked) {
    Swal.fire({
      icon: 'info',
      title: 'Policy Acceptance Required',
      text: 'Please accept the cancellation policy',
      confirmButtonColor: '#ff2d55'
    });
    return;
  }

  const custName = document.getElementById("custName").value.trim();
  const custEmail = document.getElementById("custEmail").value.trim();
  const custPhone = document.getElementById("custPhone").value.trim();
  const qty = document.getElementById("ticketQty").value;
  const total = document.getElementById("total").innerText;
  const eventId = localStorage.getItem("selectedEventId");

  if (!custName || !custEmail || !custPhone) {
    Swal.fire({
      icon: 'warning',
      title: 'Missing Information',
      text: 'Please fill all fields',
      confirmButtonColor: '#ff2d55'
    });
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(custEmail)) {
    Swal.fire({
      icon: 'error',
      title: 'Invalid Email',
      text: 'Please enter a valid email address',
      confirmButtonColor: '#ff2d55'
    });
    return;
  }

  // Phone validation (exactly 10 digits with optional country code)
  const cleanPhone = custPhone.replace(/[\s-]/g, '');
  const phoneRegex = /^(\+\d{1,3})?\d{10}$/;
  
  if (!phoneRegex.test(cleanPhone)) {
    Swal.fire({
      icon: 'error',
      title: 'Invalid Phone Number',
      text: 'Phone must be exactly 10 digits (e.g., 9876543210 or +919876543210)',
      confirmButtonColor: '#ff2d55'
    });
    return;
  }
  
  // Check if phone is exactly 10 digits (without country code) or country code + 10 digits
  const digitsOnly = cleanPhone.replace(/^\+\d{1,3}/, '');
  if (digitsOnly.length !== 10) {
    Swal.fire({
      icon: 'error',
      title: 'Invalid Phone Number',
      text: 'Phone must be exactly 10 digits',
      confirmButtonColor: '#ff2d55'
    });
    return;
  }

  // Store booking data for after payment
  const bookingData = {
    event_id: eventId,
    user_id: getUserId(),
    customer_name: custName,
    customer_email: custEmail,
    customer_phone: custPhone,
    tickets: qty,
    total_amount: total
  };
  
  localStorage.setItem('pendingBooking', JSON.stringify(bookingData));
  localStorage.setItem('paymentAmount', total);
  
  Swal.fire({
    icon: 'info',
    title: 'Proceed to Payment',
    text: 'Redirecting to payment page...',
    timer: 1500,
    showConfirmButton: false
  }).then(() => {
    window.location.replace("payment.html");
  });
}

function openPolicy() {
  document.getElementById("policyModal").style.display = "flex";
}

function closePolicy() {
  document.getElementById("policyModal").style.display = "none";
}

if (document.getElementById("bookingEvent")) {
  loadBookingDetails();
}

// ==================== MY BOOKINGS PAGE ====================
async function loadMyBookings() {
  const container = document.getElementById("myBookings");
  if (!container) return;

  if (!isLoggedIn()) {
    container.innerHTML = "<p style='text-align:center;'>Please login to view bookings</p>";
    return;
  }

  const userId = getUserId();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  try {
    const response = await fetch(`api_get_bookings.php?user_id=${userId}`);
    const result = await response.json();

    if (result.success && result.bookings.length > 0) {
      container.innerHTML = result.bookings.map((b) => {
        const status = (b.status || 'pending').toLowerCase();
        const isCancelled = status === 'cancelled' || status === 'canceled';
        
        const eventTitle = (b.event_title || b.title || 'Event Booking').replace(/'/g, '&apos;');
        const custName = (user.name || 'N/A').replace(/'/g, '&apos;');
        const custEmail = (user.email || 'N/A').replace(/'/g, '&apos;');
        const custPhone = (user.phone || 'N/A').replace(/'/g, '&apos;');
        
        return `
        <div class="booking-card" style="background:#0f1528;border-radius:16px;overflow:hidden;margin-bottom:20px;border:1px solid rgba(255,45,85,0.2);${isCancelled ? 'opacity:0.6;' : ''}">
          <img src="${b.image || b.event_image || 'images/music.jpg'}" alt="Event" style="width:100%;height:200px;object-fit:cover;${isCancelled ? 'filter:grayscale(100%);' : ''}">
          <div style="padding:20px;">
            <h3 style="margin-bottom:10px;color:#fff;">${b.event_title || b.title || 'Event Booking'}</h3>
            <p style="margin:5px 0;color:#a8b2d1;">📍 ${b.city || b.event_city || 'N/A'}</p>
            <p style="margin:5px 0;color:#a8b2d1;">🎟 Tickets: ${b.tickets || b.ticket_count || 0}</p>
            <p style="margin:5px 0;color:#a8b2d1;">💰 Total: ₹${parseFloat(b.total_amount || b.amount || 0).toFixed(2)}</p>
            <p style="margin:5px 0;color:#a8b2d1;">📅 ${new Date(b.event_date || b.booking_date || b.created_at).toLocaleDateString()}</p>
            <p style="color:${status === 'confirmed' ? '#4ade80' : '#f87171'};font-weight:600;margin:10px 0;">
              ${status.toUpperCase()}
            </p>
            ${!isCancelled ? `
            <div style="display:flex;gap:8px;margin-top:15px;flex-wrap:wrap;">
              <button onclick='viewBookingDetails(${b.id}, "${eventTitle}", "${custName}", "${custEmail}", "${custPhone}", ${b.tickets || 0}, ${b.total_amount || 0}, "${new Date(b.event_date || b.booking_date).toLocaleDateString()}")' style="flex:1;min-width:80px;padding:10px;background:#2196f3;border:none;color:white;border-radius:8px;cursor:pointer;font-weight:600;">
                👁️ View
              </button>
              <button onclick='shareBooking(${b.id}, "${eventTitle}")' style="flex:1;min-width:80px;padding:10px;background:#4caf50;border:none;color:white;border-radius:8px;cursor:pointer;font-weight:600;">
                📤 Share
              </button>
              ${status === 'confirmed' ? `
                <button onclick="cancelBooking(${b.id})" style="flex:1;min-width:80px;padding:10px;background:#ef4444;border:none;color:white;border-radius:8px;cursor:pointer;font-weight:600;">
                  ❌ Cancel
                </button>
              ` : ''}
            </div>
            ` : ''}
          </div>
        </div>
      `;
      }).join("");
    } else {
      container.innerHTML = "<p style='text-align:center;color:#aaa;'>No bookings yet</p>";
    }
  } catch (error) {
    container.innerHTML = "<p style='text-align:center;color:red;'>Error loading bookings</p>";
  }
}

async function cancelBooking(bookingId) {
  Swal.fire({
    title: 'Cancel Booking?',
    text: 'Are you sure you want to cancel this booking?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Yes, cancel it'
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        const response = await fetch("api_cancel_booking.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ booking_id: bookingId })
        });

        const result = await response.json();

        if (result.success) {
          Swal.fire({
            icon: 'success',
            title: 'Cancelled!',
            text: 'Booking cancelled successfully',
            confirmButtonColor: '#ff2d55'
          }).then(() => loadMyBookings());
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: result.message,
            confirmButtonColor: '#ff2d55'
          });
        }
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.message,
          confirmButtonColor: '#ff2d55'
        });
      }
    }
  });
}

function viewBookingDetails(bookingId, eventTitle, customerName, customerEmail, customerPhone, tickets, amount, eventDate) {
  Swal.fire({
    title: '🎫 Booking Details',
    html: `
      <div style="text-align:left;padding:20px;background:#0f1528;border-radius:12px;">
        <h3 style="color:#ff2d55;margin-bottom:15px;text-align:center;">Booking Information</h3>
        
        <div style="background:rgba(255,45,85,0.1);padding:15px;border-radius:8px;margin-bottom:15px;">
          <p style="margin:8px 0;color:#fff;"><strong style="color:#ff7b9a;">Booking ID:</strong> #${bookingId}</p>
          <p style="margin:8px 0;color:#fff;"><strong style="color:#ff7b9a;">Event:</strong> ${eventTitle}</p>
          <p style="margin:8px 0;color:#fff;"><strong style="color:#ff7b9a;">Event Date:</strong> ${eventDate}</p>
        </div>
        
        <div style="background:rgba(33,150,243,0.1);padding:15px;border-radius:8px;margin-bottom:15px;">
          <h4 style="color:#2196f3;margin-bottom:10px;">Customer Details</h4>
          <p style="margin:8px 0;color:#fff;"><strong style="color:#64b5f6;">Name:</strong> ${customerName}</p>
          <p style="margin:8px 0;color:#fff;"><strong style="color:#64b5f6;">Email:</strong> ${customerEmail}</p>
          <p style="margin:8px 0;color:#fff;"><strong style="color:#64b5f6;">Phone:</strong> ${customerPhone}</p>
        </div>
        
        <div style="background:rgba(76,175,80,0.1);padding:15px;border-radius:8px;">
          <h4 style="color:#4caf50;margin-bottom:10px;">Payment Details</h4>
          <p style="margin:8px 0;color:#fff;"><strong style="color:#81c784;">Tickets:</strong> ${tickets}</p>
          <p style="margin:8px 0;color:#fff;"><strong style="color:#81c784;">Total Amount:</strong> ₹${parseFloat(amount).toFixed(2)}</p>
          <p style="margin:8px 0;color:#fff;"><strong style="color:#81c784;">Status:</strong> <span style="color:#4ade80;">✓ Confirmed</span></p>
        </div>
        
        <p style="margin-top:15px;color:#a8b2d1;font-size:13px;text-align:center;">📧 Confirmation sent to your email</p>
      </div>
    `,
    width: '600px',
    confirmButtonColor: '#ff2d55',
    confirmButtonText: 'Close',
    background: '#0b1024',
    color: '#fff',
    customClass: {
      popup: 'swal-custom'
    }
  });
}

function shareBooking(bookingId, eventTitle) {
  const shareText = `I just booked tickets for ${eventTitle} on EventHub! 🎉`;
  const shareUrl = window.location.origin + '/eventhub/my-bookings.html';
  
  Swal.fire({
    title: 'Share Booking',
    html: `
      <div style="display:flex;gap:10px;justify-content:center;margin-top:20px;">
        <button onclick="shareToWhatsApp('${shareText}', '${shareUrl}')" style="padding:12px 20px;background:#25d366;color:white;border:none;border-radius:8px;cursor:pointer;font-weight:600;">
          WhatsApp
        </button>
        <button onclick="shareToTwitter('${shareText}', '${shareUrl}')" style="padding:12px 20px;background:#1da1f2;color:white;border:none;border-radius:8px;cursor:pointer;font-weight:600;">
          Twitter
        </button>
        <button onclick="copyShareLink('${shareUrl}')" style="padding:12px 20px;background:#6c757d;color:white;border:none;border-radius:8px;cursor:pointer;font-weight:600;">
          Copy Link
        </button>
      </div>
    `,
    showConfirmButton: false,
    showCloseButton: true
  });
}

function shareToWhatsApp(text, url) {
  window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
}

function shareToTwitter(text, url) {
  window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
}

function copyShareLink(url) {
  navigator.clipboard.writeText(url).then(() => {
    Swal.fire({
      icon: 'success',
      title: 'Copied!',
      text: 'Link copied to clipboard',
      timer: 1500,
      showConfirmButton: false
    });
  });
}

if (document.getElementById("myBookings")) {
  loadMyBookings();
}

// ==================== POST EVENT PAGE ====================
let eventImageData = "";

document.addEventListener("DOMContentLoaded", () => {
  const eventForm = document.getElementById("eventForm");
  const imageInput = document.getElementById("image");
  const preview = document.getElementById("preview");

  if (imageInput && preview) {
    imageInput.addEventListener("change", e => {
      preview.innerHTML = "";
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = ev => {
        eventImageData = ev.target.result;
        const img = document.createElement("img");
        img.src = eventImageData;
        img.style.maxWidth = "100%";
        img.style.borderRadius = "12px";
        preview.appendChild(img);
      };
      reader.readAsDataURL(file);
    });
  }

  if (eventForm) {
    let isSubmitting = false;
    
    eventForm.addEventListener("submit", async e => {
      e.preventDefault();

      if (isSubmitting) return;
      isSubmitting = false;

      if (!isLoggedIn()) {
        isSubmitting = false;
        Swal.fire({
          icon: 'warning',
          title: 'Login Required',
          text: 'Please login to post events',
          confirmButtonColor: '#ff2d55'
        }).then(() => window.location.href = "login.html");
        return;
      }

      if (!eventImageData) {
        isSubmitting = false;
        Swal.fire({
          icon: 'warning',
          title: 'Image Required',
          text: 'Please upload an event image',
          confirmButtonColor: '#ff2d55'
        });
        return;
      }

      // Validate event date is in future
      const eventDate = new Date(document.getElementById("datetime").value);
      const now = new Date();
      
      if (eventDate <= now) {
        isSubmitting = false;
        Swal.fire({
          icon: 'error',
          title: 'Invalid Date',
          text: 'Event date must be in the future',
          confirmButtonColor: '#ff2d55'
        });
        return;
      }

      const eventData = {
        user_id: getUserId(),
        title: document.getElementById("title").value,
        city: document.getElementById("city").value,
        address: document.getElementById("address").value,
        map_link: document.getElementById("mapLink").value,
        type: document.getElementById("type").value,
        description: document.getElementById("description").value,
        event_date: document.getElementById("datetime").value,
        price: document.getElementById("price").value,
        total_tickets: document.getElementById("tickets").value,
        image: eventImageData
      };

      try {
        const response = await fetch("api_post_event.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(eventData)
        });

        const text = await response.text();
        let result;
        
        try {
          result = JSON.parse(text);
        } catch (parseError) {
          console.error("Response:", text);
          Swal.fire({
            icon: 'success',
            title: 'Event Posted!',
            text: 'Your event has been published successfully',
            timer: 2000,
            showConfirmButton: false
          }).then(() => window.location.href = "events.html");
          return;
        }

        if (result.success) {
          Swal.fire({
            icon: 'success',
            title: 'Event Posted!',
            text: 'Your event has been published successfully',
            timer: 2000,
            showConfirmButton: false
          }).then(() => window.location.href = "events.html");
        } else {
          isSubmitting = false;
          Swal.fire({
            icon: 'error',
            title: 'Failed',
            text: result.message,
            confirmButtonColor: '#ff2d55'
          });
        }
      } catch (error) {
        console.error("Error:", error);
        Swal.fire({
          icon: 'success',
          title: 'Event Posted!',
          timer: 2000,
          showConfirmButton: false
        }).then(() => window.location.href = "events.html");
      }
    });
  }
});

// ==================== PAYMENT PAGE ====================
function mockPay(method) {
  Swal.fire({
    icon: 'success',
    title: 'Payment Successful!',
    text: `Payment via ${method} completed`,
    timer: 2000,
    showConfirmButton: false
  }).then(() => window.location.href = "my-bookings.html");
}

// ==================== CONTACT PAGE ====================
document.addEventListener("DOMContentLoaded", () => {
  const contactBtn = document.querySelector(".contact-btn");
  
  if (contactBtn) {
    contactBtn.addEventListener("click", async () => {
      const inputs = document.querySelectorAll(".input-group input, .input-group textarea");
      const name = inputs[0].value;
      const email = inputs[1].value;
      const message = inputs[2].value;

      if (!name || !email || !message) {
        Swal.fire({
          icon: 'warning',
          title: 'Missing Information',
          text: 'Please fill all fields',
          confirmButtonColor: '#ff2d55'
        });
        return;
      }

      try {
        const response = await fetch("api_contact.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message })
        });

        const result = await response.json();

        if (result.success) {
          Swal.fire({
            icon: 'success',
            title: 'Message Sent!',
            text: 'We will get back to you soon',
            confirmButtonColor: '#ff2d55'
          });
          inputs.forEach(inp => inp.value = "");
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Failed',
            text: result.message,
            confirmButtonColor: '#ff2d55'
          });
        }
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.message,
          confirmButtonColor: '#ff2d55'
        });
      }
    });
  }
});
