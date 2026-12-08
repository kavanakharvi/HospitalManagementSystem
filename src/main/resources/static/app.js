
const API = '/api/v1/patients';

const $ = id => document.getElementById(id);

let current = [];

// Display message
function message(text, type = 'success') {
    $('message').innerHTML =
        `<div class="alert alert-${type} py-2">${escapeHtml(text)}</div>`;

    setTimeout(() => {
        $('message').innerHTML = '';
    }, 4500);
}

// Escape HTML
function escapeHtml(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
}

// API request
async function api(url, opts = {}) {
    const r = await fetch(url, {
        headers: {
            'Content-Type': 'application/json'
        },
        ...opts
    });

    if (r.status === 204) return null;

    let data;

    try {
        data = await r.json();
    } catch {
        data = null;
    }

    if (!r.ok) {
        throw new Error(
            data?.message || `Request failed (${r.status})`
        );
    }

    return data;
}

// Load patients
async function load(url = API) {
    try {
        const result = await api(url);

        current = Array.isArray(result) ? result : [];

        render(current);

        $('reportMessage').textContent =
            `${current.length} record(s) displayed.`;

    } catch (e) {
        $('reportMessage').textContent = e.message;
        console.error('Load error:', e);
    }
}

// Display patient records
function render(list) {
    $('count').textContent = list.length;

    $('rows').innerHTML = list.map(p => `
        <tr>
            <td>${p.patientID}</td>
            <td>${escapeHtml(p.patientName)}</td>
            <td>${p.age}</td>
            <td>${escapeHtml(p.gender)}</td>
            <td>${escapeHtml(p.admissionDate)}</td>
            <td>${escapeHtml(p.ailment)}</td>
            <td>${escapeHtml(p.assignedDoctor)}</td>
            <td>
                <button
                    type="button"
                    class="btn btn-sm btn-outline-primary action-btn"
                    onclick="edit(${p.patientID})">
                    Edit
                </button>

                <button
                    type="button"
                    class="btn btn-sm btn-outline-danger action-btn"
                    onclick="removePatient(${p.patientID})">
                    Delete
                </button>
            </td>
        </tr>
    `).join('') || `
        <tr>
            <td colspan="8" class="text-center text-muted">
                No patient records
            </td>
        </tr>
    `;
}

// Patient name validation using eventListener
$('patientName').addEventListener('input', function () {
    this.value = this.value.replace(/[^A-Za-z ]/g, '');
    this.value = this.value.replace(/\s{2,}/g, ' ').trimStart();
});

// Get selected gender
function getSelectedGender() {
    return document.querySelector(
        'input[name="gender"]:checked'
    )?.value || '';
}

// Patient form submission
$('patientForm').addEventListener('submit', async e => {

    e.preventDefault();

    const id = $('patientID').value;

    const data = {
        patientName: $('patientName').value.trim(),
        age: Number($('age').value),
        gender: getSelectedGender(),
        admissionDate: $('admissionDate').value,
        ailment: $('ailment').value,
        assignedDoctor: $('assignedDoctor').value
    };

    // Validate patient name
    if (!/^[A-Za-z]+(?: [A-Za-z]+)*$/.test(data.patientName)) {

        message(
            'Invalid patient name! Enter letters and spaces only.',
            'danger'
        );

        $('patientName').focus();
        return;
    }

    // Validate required fields and age
    if (
        !data.patientName ||
        !data.gender ||
        !data.admissionDate ||
        !data.ailment ||
        !data.assignedDoctor ||
        $('age').value === '' ||
        !Number.isInteger(data.age) ||
        data.age < 0 ||
        data.age > 120
    ) {

        message(
            'Check all required fields and age range (0–120).',
            'danger'
        );

        return;
    }

    try {

        // Check duplicate patient names
        const allPatients = await api(API);

        const duplicate = allPatients.some(p =>
            p.patientName.trim().toLowerCase() ===
                data.patientName.toLowerCase() &&
            String(p.patientID) !== String(id)
        );

        if (duplicate) {

            message(
                'Patient name already exists! Enter a different name.',
                'danger'
            );

            $('patientName').focus();
            return;
        }

        // Save or update patient
        await api(id ? `${API}/${id}` : API, {
            method: id ? 'PUT' : 'POST',
            body: JSON.stringify(data)
        });

        message(
            id
                ? 'Patient updated successfully.'
                : 'Patient registered successfully.'
        );

        resetForm();

        await load();

    } catch (err) {
        console.error('Save error:', err);
        message(err.message, 'danger');
    }
});

// Edit patient
async function edit(id) {

    try {

        const p = await api(`${API}/${id}`);

        $('patientID').value = p.patientID;
        $('patientName').value = p.patientName;
        $('age').value = p.age;

        // Select the correct gender radio button
        document.querySelectorAll('input[name="gender"]').forEach(radio => {
            radio.checked = radio.value === p.gender;
        });

        $('admissionDate').value = p.admissionDate;
        $('ailment').value = p.ailment;

        // Select the assigned doctor
        $('assignedDoctor').value = p.assignedDoctor;

        $('formTitle').textContent = 'Update Patient';
        $('saveBtn').textContent = 'Update Patient';

        $('cancelEdit').classList.remove('d-none');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    } catch (e) {
        console.error('Edit error:', e);
        message(e.message, 'danger');
    }
}

// Delete patient
async function removePatient(id) {

    if (!confirm(`Delete patient #${id}?`)) return;

    try {

        await api(`${API}/${id}`, {
            method: 'DELETE'
        });

        message('Patient deleted successfully.');

        await load();

    } catch (e) {
        console.error('Delete error:', e);
        message(e.message, 'danger');
    }
}

// Reset form
function resetForm() {

    $('patientForm').reset();

    $('patientID').value = '';

    $('formTitle').textContent = 'Register Patient';
    $('saveBtn').textContent = 'Save Patient';

    $('cancelEdit').classList.add('d-none');
}

// Button events
$('cancelEdit').onclick = resetForm;

$('refresh').onclick = () => load();

$('allReport').onclick = () => load();

// Date report
$('dateReport').onclick = () => {

    if (!$('start').value || !$('end').value) {
        $('reportMessage').textContent = 'Choose both dates.';
        return;
    }

    if ($('start').value > $('end').value) {
        $('reportMessage').textContent =
            'Start date cannot be after end date.';
        return;
    }

    load(
        `${API}/reports/admissions?start=${encodeURIComponent($('start').value)}&end=${encodeURIComponent($('end').value)}`
    );
};

// Ailment report
$('ailmentReport').onclick = () => {

    const q = $('ailmentFilter').value.trim();

    if (!q) {
        $('reportMessage').textContent = 'Enter an ailment.';
        return;
    }

    load(
        `${API}/reports/ailment?ailment=${encodeURIComponent(q)}`
    );
};

// Doctor report
$('doctorReport').onclick = () => {

    const q = $('doctorFilter').value.trim();

    if (!q) {
        $('reportMessage').textContent = 'Enter a doctor name.';
        return;
    }

    load(
        `${API}/reports/doctor?doctor=${encodeURIComponent(q)}`
    );
};

// Initial loading
load();
