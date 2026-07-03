let currentUser = null;

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById(section + '-section').classList.remove('hidden');
}

function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-modal').classList.add('flex');
}

function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function login() {
    currentUser = "YangoUser";
    document.getElementById('login-btn').innerHTML = `👋 ${currentUser}`;
    closeLoginModal();
    alert("✅ Logged in successfully!");
}

function bookRide() {
    if (!currentUser) {
        alert("Please login first");
        showLoginModal();
        return;
    }
    const pickup = document.getElementById('pickup').value || "Your Location";
    const dropoff = document.getElementById('dropoff').value || "Destination";
    alert(`🚖 Ride booked from ${pickup} to ${dropoff}!\n\nDriver arriving soon. (Demo)`);
}

function sendParcel() {
    if (!currentUser) {
        alert("Please login first");
        showLoginModal();
        return;
    }
    alert("📦 Parcel request submitted! Rider assigned. (Demo)");
}

function showPostJob() {
    alert("Post a Job feature coming soon (Demo)");
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showSection('home');
});