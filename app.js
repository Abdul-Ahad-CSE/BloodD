const storageKey = 'lifelinkNotifications';

const donors = [
  {
    name: 'Ava Khan',
    bloodGroup: 'O+',
    location: 'Dhaka',
    age: 27,
    times: 8,
    phone: '+8801712345678',
    lastDonation: new Date(Date.now() - 1000 * 60 * 60 * 24 * 40)
  },
  {
    name: 'Rahim Sarker',
    bloodGroup: 'A-',
    location: 'Chittagong',
    age: 31,
    times: 4,
    phone: '+8801812345678',
    lastDonation: new Date(Date.now() - 1000 * 60 * 60 * 24 * 130)
  },
  {
    name: 'Sadia Noor',
    bloodGroup: 'B+',
    location: 'Sylhet',
    age: 24,
    times: 5,
    phone: '+8801912345678',
    lastDonation: new Date(Date.now() - 1000 * 60 * 60 * 24 * 80)
  }
];

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.remove('hidden');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.add('hidden'), 1800);
}

function getNotifications() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || '[]');
  } catch (error) {
    return [];
  }
}

function saveNotifications(notifications) {
  localStorage.setItem(storageKey, JSON.stringify(notifications));
}

function renderDonors() {
  const donorList = document.getElementById('donorList');
  if (!donorList) return;

  const searchInput = document.getElementById('searchInput');
  const query = searchInput?.value.trim().toLowerCase() || '';
  const filtered = donors.filter((donor) => {
    const text = `${donor.name} ${donor.bloodGroup} ${donor.location}`.toLowerCase();
    return text.includes(query);
  });

  if (!filtered.length) {
    donorList.innerHTML = '<p class="text-slate-500">No matching donor found.</p>';
    return;
  }

  donorList.innerHTML = filtered
    .map((donor) => {
      const now = new Date();
      const nextEligible = donor.lastDonation
        ? new Date(donor.lastDonation.getTime() + 120 * 24 * 60 * 60 * 1000)
        : now;
      const diff = nextEligible - now;
      const isAvailable = diff <= 0;
      let timerText = isAvailable ? 'Available now' : 'Not available yet';

      if (!isAvailable) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        timerText = `${days}d ${hours}h remaining`;
      }

      return `
        <div class="rounded-2xl border border-rose-100 bg-rose-50/50 p-4">
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-lg font-semibold text-slate-900">${donor.name}</h3>
            <span class="rounded-full px-2.5 py-1 text-xs font-semibold ${isAvailable ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">${isAvailable ? 'Available' : 'Busy'}</span>
          </div>
          <p class="mt-2 text-sm text-slate-600"><strong>Blood Group:</strong> ${donor.bloodGroup}</p>
          <p class="text-sm text-slate-600"><strong>Location:</strong> ${donor.location}</p>
          <p class="text-sm text-slate-600"><strong>Age:</strong> ${donor.age}</p>
          <p class="text-sm text-slate-600"><strong>Donations:</strong> ${donor.times}</p>
          <p class="text-sm text-slate-600"><strong>Phone:</strong> ${donor.phone}</p>
          <p class="mt-2 text-sm font-semibold ${isAvailable ? 'text-emerald-700' : 'text-amber-700'}">${timerText}</p>
          <div class="mt-4 flex flex-wrap gap-2">
            <button class="rounded-full border border-rose-200 bg-white px-3 py-2 text-sm font-semibold text-primary" type="button" data-action="request" data-name="${donor.name}">Request Blood</button>
            <button class="rounded-full bg-primary px-3 py-2 text-sm font-semibold text-white" type="button" data-action="book" data-name="${donor.name}">Book</button>
          </div>
        </div>
      `;
    })
    .join('');
}

function initDonorPage() {
  const donorForm = document.getElementById('donorForm');
  if (!donorForm) return;

  donorForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const donor = {
      name: document.getElementById('donorName').value.trim(),
      bloodGroup: document.getElementById('donorBloodGroup').value,
      location: document.getElementById('donorLocation').value.trim(),
      age: Number(document.getElementById('donorAge').value),
      times: Number(document.getElementById('donorTimes').value),
      phone: document.getElementById('donorPhone').value.trim(),
      father: document.getElementById('donorFather').value.trim(),
      mother: document.getElementById('donorMother').value.trim(),
      lastDonation: new Date(Date.now() - 1000 * 60 * 60 * 24 * 120)
    };

    donors.unshift(donor);
    renderDonors();
    showToast('Donor registered successfully.');
    donorForm.reset();
  });
}

function initLoginPage() {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;

  loginForm.addEventListener('submit', function (event) {
    event.preventDefault();
    showToast('Logged in successfully. Welcome back!');
  });
}

function initContactPage() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    showToast('Message sent. Our team will contact you soon.');
    contactForm.reset();
  });
}

function initNeedBloodPage() {
  const needBloodForm = document.getElementById('needBloodForm');
  if (!needBloodForm) return;

  needBloodForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const newRequest = {
      id: Date.now(),
      name: document.getElementById('requestName').value.trim(),
      phone: document.getElementById('requestPhone').value.trim(),
      bloodGroup: document.getElementById('requestBloodGroup').value,
      bags: document.getElementById('requestBags').value,
      hospital: document.getElementById('requestHospital').value.trim(),
      requestedAt: `${document.getElementById('requestDate').value} ${document.getElementById('requestTime').value}`,
      status: 'pending'
    };

    const notifications = getNotifications();
    notifications.unshift(newRequest);
    saveNotifications(notifications);

    showToast('Need blood request submitted and saved.');
    needBloodForm.reset();
  });
}

function renderNotifications() {
  const notificationsList = document.getElementById('notificationsList');
  const notificationCount = document.getElementById('notificationCount');
  if (!notificationsList) return;

  const notifications = getNotifications();
  const pendingNotifications = notifications.filter((item) => item.status === 'pending');

  if (notificationCount) {
    notificationCount.textContent = String(pendingNotifications.length);
  }

  if (!notifications.length) {
    notificationsList.innerHTML = '<div class="rounded-2xl border border-dashed border-rose-200 bg-rose-50 p-4 text-sm text-slate-600">No notifications yet.</div>';
    return;
  }

  notificationsList.innerHTML = notifications
    .map((item) => {
      const statusBadge = item.status === 'accepted'
        ? '<span class="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">Accepted</span>'
        : item.status === 'declined'
          ? '<span class="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">Declined</span>'
          : '<span class="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700">Pending</span>';

      return `
        <div class="rounded-2xl border border-rose-100 bg-rose-50/70 p-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p class="font-semibold text-slate-900">${item.name} needs ${item.bloodGroup} blood</p>
              <p class="mt-1 text-sm text-slate-600">${item.hospital} • ${item.bags} bag(s) • ${item.requestedAt}</p>
            </div>
            ${statusBadge}
          </div>
          <div class="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <span>Phone: ${item.phone}</span>
            <span>Status: ${item.status}</span>
          </div>
          ${item.status === 'pending' ? `
            <div class="mt-4 flex flex-wrap gap-2">
              <button data-action="accept" data-id="${item.id}" class="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">Accept</button>
              <button data-action="decline" data-id="${item.id}" class="rounded-full border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-primary">Decline</button>
            </div>
          ` : ''}
        </div>
      `;
    })
    .join('');
}

function initProfilePage() {
  const profileElement = document.getElementById('profileName');
  const notificationsList = document.getElementById('notificationsList');
  if (!profileElement || !notificationsList) return;

  const profile = {
    name: 'Ayesha Rahman',
    email: 'ayesha@lifelink.org',
    times: 6,
    bloodGroup: 'O+',
    lastDonation: new Date(Date.now() - 1000 * 60 * 60 * 24 * 35)
  };

  const profileEmail = document.getElementById('profileEmail');
  const profileTimes = document.getElementById('profileTimes');
  const donationTimer = document.getElementById('donationTimer');
  const certName = document.getElementById('certName');
  const certBlood = document.getElementById('certBlood');
  const certificateBox = document.getElementById('certificateBox');
  const certificateBtn = document.getElementById('certificateBtn');
  const recordDonationBtn = document.getElementById('recordDonationBtn');

  function updateProfile() {
    profileElement.textContent = profile.name;
    profileEmail.textContent = profile.email;
    profileTimes.textContent = String(profile.times);
    certName.textContent = profile.name;
    certBlood.textContent = profile.bloodGroup;
  }

  function updateTimer() {
    const nextEligible = new Date(profile.lastDonation.getTime() + 90 * 24 * 60 * 60 * 1000);
    const now = new Date();
    const diff = nextEligible - now;

    if (diff <= 0) {
      donationTimer.textContent = 'Eligible now';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    donationTimer.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }

  notificationsList.addEventListener('click', function (event) {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const notifications = getNotifications();
    const notification = notifications.find((item) => item.id === Number(button.dataset.id));
    if (!notification) return;

    notification.status = button.dataset.action === 'accept' ? 'accepted' : 'declined';
    saveNotifications(notifications);
    renderNotifications();
    showToast(`Request ${notification.status}.`);
  });

  recordDonationBtn?.addEventListener('click', function () {
    profile.lastDonation = new Date();
    profile.times += 1;
    profileTimes.textContent = String(profile.times);
    updateTimer();
    showToast('Donation recorded. Thank you for saving lives.');
  });

  certificateBtn?.addEventListener('click', function () {
    certificateBox?.classList.remove('hidden');
    showToast('Certificate generated successfully.');
  });

  updateProfile();
  updateTimer();
  renderNotifications();
  window.setInterval(updateTimer, 1000);
}

function initPage() {
  initDonorPage();
  initLoginPage();
  initSearchPage();
  initNeedBloodPage();
  initContactPage();
  initProfilePage();
}

function initSearchPage() {
  const donorList = document.getElementById('donorList');
  if (!donorList) return;

  const filterBtn = document.getElementById('filterBtn');
  const searchInput = document.getElementById('searchInput');

  renderDonors();
  filterBtn?.addEventListener('click', renderDonors);
  searchInput?.addEventListener('keyup', renderDonors);

  donorList.addEventListener('click', function (event) {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const { action, name } = button.dataset;
    if (action === 'request') showToast(`Blood request sent to ${name}.`);
    if (action === 'book') showToast(`${name} has been booked for a donation appointment.`);
  });
}

window.addEventListener('DOMContentLoaded', initPage);
