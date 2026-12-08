
const API = '/api/v1/patients';

const $ = id => document.getElementById(id);

let current = [];
let allPatients = [];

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

// Display message
function message(text, type = 'success') {
    $('message').innerHTML =
        `<div class="alert alert-${type} py-2">${escapeHtml(text)}</div>`;

    setTimeout(() => {
        $('message').innerHTML = '';
    }, 4500);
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

// Sidebar navigation
document.querySelectorAll('.sidebar button[data-section]')
    .forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.page-section')
                .forEach(section => section.classList.remove('active'));

            $(button.dataset.section).classList.add('active');

            document.querySelectorAll('.sidebar button')
                .forEach(btn => btn.classList.remove('active'));

            button.classList.add('active');

            if (button.dataset.section === 'recordsSection' ||
                button.dataset.section === 'reportsSection') {
                loadPatients();
            }
        });
    });

// Patient name validation using eventListener
$('patientName').addEventListener('input', function () {
    this.value = this.value
        .replace(/[^A-Za-z ]/g, '')
        .replace(/ {2,}/g, ' ')
        .trimStart();
});

$('patientName').addEventListener('blur', function () {
    this.value = this.value.trim();
});

// Get selected gender
function getSelectedGender() {
    return document.querySelector(
        'input[name="gender"]:checked'
    )?.value || '';
}

// Load all patients
async function loadPatients() {
    try {
        const result = await api(API);

        allPatients = Array.isArray(result) ? result : [];
        current = [...allPatients];

        render(current);
        updatePatientDropdown();

    } catch (e) {
        console.error('Load error:', e);
        $('reportMessage').textContent = e.message;
    }
}

// Display patient records
function render(list) {
    $('count').textContent = allPatients.length;

    $('rows').innerHTML = list.map(p => `
        <tr>
            <td>${escapeHtml(p.patientID)}</td>
            <td>${escapeHtml(p.patientName)}</td>
            <td>${escapeHtml(p.age)}</td>
            <td>${escapeHtml(p.gender)}</td>
            <td>${escapeHtml(p.admissionDate)}</td>
            <td>${escapeHtml(p.ailment)}</td>
            <td>${escapeHtml(p.assignedDoctor)}</td>
            <td>
                <button type="button"
                    class="btn btn-sm btn-outline-primary action-btn"
                    onclick="edit(${Number(p.patientID)})">
                    Edit
                </button>

                <button type="button"
                    class="btn btn-sm btn-outline-danger action-btn"
                    onclick="removePatient(${Number(p.patientID)})">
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

// Update individual patient dropdown
function updatePatientDropdown() {
    const dropdown = $('patientReportID');
    const selected = dropdown.value;

    dropdown.innerHTML =
        '<option value="">Select Patient ID - Name</option>';

    allPatients.forEach(p => {
        const option = document.createElement('option');

        option.value = p.patientID;
        option.textContent =
            `${p.patientID} - ${p.patientName}`;

        dropdown.appendChild(option);
    });

    if (allPatients.some(p =>
        String(p.patientID) === selected
    )) {
        dropdown.value = selected;
    }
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
            'Invalid patient name! Enter letters and single spaces only.',
            'danger'
        );

        $('patientName').focus();
        return;
    }

    // Validate required fields and age
    if (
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
        await loadPatients();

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

        document.querySelectorAll('input[name="gender"]')
            .forEach(radio => {
                radio.checked = radio.value === p.gender;
            });

        $('admissionDate').value = p.admissionDate;
        $('ailment').value = p.ailment;
        $('assignedDoctor').value = p.assignedDoctor;

        $('formTitle').textContent = 'Update Patient';
        $('saveBtn').textContent = 'Update Patient';

        $('cancelEdit').classList.remove('d-none');

        document.querySelectorAll('.page-section')
            .forEach(section => section.classList.remove('active'));

        $('addSection').classList.add('active');

        document.querySelectorAll('.sidebar button')
            .forEach(btn => {
                btn.classList.toggle(
                    'active',
                    btn.dataset.section === 'addSection'
                );
            });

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

        $('individualReportResult').innerHTML = '';
        $('printIndividualReport').classList.add('d-none');

        await loadPatients();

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

$('refresh').onclick = loadPatients;

// Display report table
function displayReport(list, title) {
    if (!Array.isArray(list)) {
        list = list ? [list] : [];
    }

    if (list.length === 0) {
        $('reportMessage').innerHTML =
            '<div class="alert alert-warning">No patient records found.</div>';
        return;
    }

    const rows = list.map(p => `
        <tr>
            <td>${escapeHtml(p.patientID)}</td>
            <td>${escapeHtml(p.patientName)}</td>
            <td>${escapeHtml(p.age)}</td>
            <td>${escapeHtml(p.gender)}</td>
            <td>${escapeHtml(p.admissionDate)}</td>
            <td>${escapeHtml(p.ailment)}</td>
            <td>${escapeHtml(p.assignedDoctor)}</td>
        </tr>
    `).join('');

    $('reportMessage').innerHTML = `
        <div class="card mt-3">
            <div class="card-header fw-bold">
                ${escapeHtml(title)}
            </div>

            <div class="card-body">
                <p>Total Records: ${list.length}</p>

                <div class="table-responsive">
                    <table class="table table-bordered table-striped">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Age</th>
                                <th>Gender</th>
                                <th>Date</th>
                                <th>Ailment</th>
                                <th>Doctor</th>
                            </tr>
                        </thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>

                <button class="btn btn-outline-dark no-print"
                    onclick="window.print()">
                    Print Report
                </button>
            </div>
        </div>
    `;
}

// Show all patients report
$('allReport').onclick = async () => {
    try {
        const list = await api(API);
        displayReport(list, 'All Patients Report');
    } catch (e) {
        $('reportMessage').textContent = e.message;
    }
};

// Date report
$('dateReport').onclick = async () => {
    const start = $('start').value;
    const end = $('end').value;

    if (!start || !end) {
        $('reportMessage').textContent = 'Choose both dates.';
        return;
    }

    if (start > end) {
        $('reportMessage').textContent =
            'Start date cannot be after end date.';
        return;
    }

    try {
        const params = new URLSearchParams({ start, end });

        const list = await api(
            `${API}/reports/admissions?${params}`
        );

        displayReport(list, 'Admission Date Report');

    } catch (e) {
        $('reportMessage').textContent = e.message;
    }
};

// Ailment report
$('ailmentReport').onclick = async () => {
    const q = $('ailmentFilter').value;

    if (!q) {
        $('reportMessage').textContent = 'Select an ailment.';
        return;
    }

    try {
        const params = new URLSearchParams({ ailment: q });

        const list = await api(
            `${API}/reports/ailment?${params}`
        );

        displayReport(list, `Ailment Report - ${q}`);

    } catch (e) {
        $('reportMessage').textContent = e.message;
    }
};

// Doctor report
$('doctorReport').onclick = async () => {
    const q = $('doctorFilter').value;

    if (!q) {
        $('reportMessage').textContent = 'Select a doctor.';
        return;
    }

    try {
        const params = new URLSearchParams({ doctor: q });

        const list = await api(
            `${API}/reports/doctor?${params}`
        );

        displayReport(list, `Doctor Report - ${q}`);

    } catch (e) {
        $('reportMessage').textContent = e.message;
    }
};

// Individual patient report
$('individualReportBtn').onclick = async () => {
    const id = $('patientReportID').value;

    if (!id) {
        $('reportMessage').textContent =
            'Please select a patient.';
        return;
    }

    try {
        const p = await api(`${API}/${id}`);

        $('individualReportResult').innerHTML = `
            <div class="report-detail">
                <div class="text-center mb-4">
                    <h3>CarePoint Hospital</h3>
                    <h5>Individual Patient Report</h5>
                    <hr>
                </div>

                <table class="table table-bordered">
                    <tr>
                        <th>Patient ID</th>
                        <td>${escapeHtml(p.patientID)}</td>
                    </tr>
                    <tr>
                        <th>Patient Name</th>
                        <td>${escapeHtml(p.patientName)}</td>
                    </tr>
                    <tr>
                        <th>Age</th>
                        <td>${escapeHtml(p.age)}</td>
                    </tr>
                    <tr>
                        <th>Gender</th>
                        <td>${escapeHtml(p.gender)}</td>
                    </tr>
                    <tr>
                        <th>Admission Date</th>
                        <td>${escapeHtml(p.admissionDate)}</td>
                    </tr>
                    <tr>
                        <th>Ailment</th>
                        <td>${escapeHtml(p.ailment)}</td>
                    </tr>
                    <tr>
                        <th>Assigned Doctor</th>
                        <td>${escapeHtml(p.assignedDoctor)}</td>
                    </tr>
                </table>

                <p class="text-muted text-end">
                    Generated by CarePoint Hospital
                </p>
            </div>
        `;

        $('printIndividualReport').classList.remove('d-none');
        $('reportMessage').textContent = '';

    } catch (e) {
        $('individualReportResult').innerHTML = '';
        $('printIndividualReport').classList.add('d-none');
        $('reportMessage').textContent = e.message;
    }
};

// Print individual patient report
$('printIndividualReport').onclick = () => {
    window.print();
};

// Initial loading
loadPatients();
