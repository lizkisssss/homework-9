const STORAGE_KEY = 'contacts'; 

const contactForm = document.getElementById('contact-form');
const contactListBody = document.querySelector('#contact-list tbody');
const contactIdInput = document.getElementById('contact-id');
const firstNameInput = document.getElementById('first-name');
const lastNameInput = document.getElementById('last-name');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const clearBtn = document.getElementById('clear-btn');


/**
 * localStorage
 * @returns {Array}
 */
function getContacts() {
    const contactsJson = localStorage.getItem(STORAGE_KEY);
    return contactsJson ? JSON.parse(contactsJson) : [];
}

/** масив localStorage
 * @param {Array} contacts
 */
function saveContacts(contacts) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}


function saveContact() {
    const id = contactIdInput.value;
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();

    if (!firstName || !lastName || !phone) {
        alert("Будь ласка, заповніть усі обов'язкові поля (Ім'я, Прізвище, Телефон).");
        return;
    }

    let contacts = getContacts();

    if (id) {
        const contactIndex = contacts.findIndex(c => c.id === id);
        if (contactIndex !== -1) {
            contacts[contactIndex] = { id, firstName, lastName, phone, email };
        }
    } else {
        const newContact = {
            id: Date.now().toString(), 
            firstName,
            lastName,
            phone,
            email
        };
        contacts.push(newContact);
    }

    saveContacts(contacts);
    renderContacts();
    clearForm();
}

/**
 *дані 
 * @param {string} id
 */
function editContact(id) {
    const contacts = getContacts();
    const contact = contacts.find(c => c.id === id);

    if (contact) {
        contactIdInput.value = contact.id;
        firstNameInput.value = contact.firstName;
        lastNameInput.value = contact.lastName;
        phoneInput.value = contact.phone;
        emailInput.value = contact.email;
        clearBtn.style.display = 'inline-block';
        document.querySelector('#contact-form button:first-of-type').textContent = 'Оновити контакт';
    }
}

/**
 * 
 * @param {string} id
 */
function deleteContact(id) {
    if (confirm("Ви впевнені, що хочете видалити цей контакт?")) {
        let contacts = getContacts();
        contacts = contacts.filter(c => c.id !== id);
        saveContacts(contacts);
        renderContacts();
    }
}


function clearForm() {
    contactIdInput.value = '';
    firstNameInput.value = '';
    lastNameInput.value = '';
    phoneInput.value = '';
    emailInput.value = '';
    clearBtn.style.display = 'none';
    document.querySelector('#contact-form button:first-of-type').textContent = 'Зберегти контакт';
}

function renderContacts() {
    const contacts = getContacts();
    contactListBody.innerHTML = '';

    contacts.forEach(contact => {
        const row = contactListBody.insertRow();

        row.insertCell().textContent = contact.firstName;
        row.insertCell().textContent = contact.lastName;
        row.insertCell().textContent = contact.phone;
        row.insertCell().textContent = contact.email;

        const actionsCell = row.insertCell();
        
        const editButton = document.createElement('button');
        editButton.textContent = 'Редагувати';
        editButton.onclick = () => editContact(contact.id);
        actionsCell.appendChild(editButton);

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Видалити';
        deleteButton.onclick = () => deleteContact(contact.id);
        actionsCell.appendChild(deleteButton);
    });
}

document.addEventListener('DOMContentLoaded', renderContacts);