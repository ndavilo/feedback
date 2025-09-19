let deleteItem = null; // store feedback we want to delete

// Open modal
function openDeleteModal(feedbackId, date) {
    deleteItem = { feedbackId, date };
    document.getElementById('deleteModal').style.display = 'flex';
}

// Close modal (Cancel)
document.getElementById('cancelDelete').onclick = function() {
    document.getElementById('deleteModal').style.display = 'none';
    deleteItem = null;
};

// Confirm Delete
document.getElementById('confirmDelete').onclick = async function() {
    if (!deleteItem) return;

    const res = await fetch('/api/feedbacks/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(deleteItem)
    });

    const data = await res.json();
    document.getElementById('deleteModal').style.display = 'none';
    deleteItem = null;

    if (data.success) {
        loadFeedbacks();
    } else {
        alert('Error: ' + data.error);
    }
};

// Load feedbacks into table
async function loadFeedbacks() {
    const res = await fetch('/api/feedbacks');
    const feedbacks = await res.json();

    const tbody = document.querySelector('#feedbackTable tbody');
    tbody.innerHTML = '';

    feedbacks.forEach((fb, i) => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${i + 1}</td>
            <td>${fb.name}</td>
            <td>${fb.email}</td>
            <td>${fb.message}</td>
            <td>${new Date(fb.date).toLocaleString()}</td>
            <td>${fb.isRead ? '✅ Read' : '❌ Unread'}</td>
            <td>
                ${fb.isRead 
                    ? `<button class="delete-btn" onclick="openDeleteModal('${fb.feedbackId}', '${fb.date}')">Delete</button>` 
                    : `<button onclick="markRead('${fb.feedbackId}', '${fb.date}')">Mark as Read</button>`}
            </td>
        `;

        tbody.appendChild(row);
    });
}

// Mark feedback as read
async function markRead(feedbackId, date) {
    const res = await fetch('/api/feedbacks/read', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedbackId, date, isRead: true })
    });

    const data = await res.json();
    if (data.success) {
        loadFeedbacks();
    } else {
        alert('Error: ' + data.error);
    }
}

// Load on page load
window.onload = loadFeedbacks;