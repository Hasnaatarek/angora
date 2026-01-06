var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailAddressInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var isFavoriteInput = document.getElementById("isFavorite");
var isEmergencyInput = document.getElementById("isEmergency");
var rowData = document.getElementById("rowData");
var totalContacts = document.getElementById("totalContacts");
var FavoritesCount = document.getElementById("favoritesCount");
var emergencyCount = document.getElementById("emergencyCount");
var FavoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");
var saveContactBtn = document.getElementById("saveContactBtn");
var updateContactBtn = document.getElementById("updateContactBtn");
var searchInput = document.getElementById("searchInput");

var contacts = JSON.parse(localStorage.getItem("contactList")) || [];
displayContacts(contacts);

function AddContact() {
  var newContact = {
    fullName: fullNameInput.value,
    phoneNumber: phoneNumberInput.value,
    emailAddress: emailAddressInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    isFavorite: isFavoriteInput.checked,
    isEmergency: isEmergencyInput.checked,
  };
  if (
    validateInput(fullNameInput.id, fullNameInput.value) &&
    validateInput(phoneNumberInput.id, phoneNumberInput.value)
  ) {
    console.log(newContact);
    contacts.push(newContact);
    Swal.fire({
      title: "Add",
      text: "Your Add is successful!",
      icon: "success",
    });
    clearInputs();
    displayContacts(contacts);
    localStorage.setItem("contactList", JSON.stringify(contacts));
    console.log(contacts);

    var addContactModal = document.getElementById("addContactModal");
    var modal = bootstrap.Modal.getInstance(addContactModal);
    modal.hide();
  } else {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });
  }
}
function clearInputs() {
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailAddressInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  isFavoriteInput.checked = false;
  isEmergencyInput.checked = false;
}
displayContacts(contacts);

function getInitials(name) {
  name = name.trim();

  if (name.length === 0) return;

  var firstChar = name.charAt(0).toUpperCase();
  var spaceIndex = name.indexOf(" ");

  if (spaceIndex !== -1 && spaceIndex + 1 < name.length) {
    var secondChar = name.charAt(spaceIndex + 1).toUpperCase();
    return firstChar + secondChar;
  }

  return firstChar;
}

function displayContacts(array) {
  var favcount = 0;
  var emcount = 0;

  if (array.length == 0) {
    rowData.innerHTML = `  <div class="text-center">
                    <i class="fa-solid fa-address-book text-secondary"></i>
                    <p class="text-secondary">No contacts found</p>
                    <p class="text-secondary">Click"Add Contact"to get start</p>
                  </div>`;

    totalContacts.innerHTML = 0;
    document.getElementById("contactsCount").innerHTML = 0;
    FavoritesCount.innerHTML = 0;
    emergencyCount.innerHTML = 0;
    FavoritesList.innerHTML = `No favorites yet`;
    emergencyList.innerHTML = `No emergency contacts`;
    return;
  }

  var box = ``;
  var favobox = ``;
  var embox = ``;
  for (var i = 0; i < array.length; i++) {
    if (array[i].isFavorite == true) {
      favcount++;
      favobox += ` <div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: #3b82f6">
                          ${getInitials(
                            array[i].fullName
                          )}                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${array[i].fullName}</h5>
                    <p>${array[i].phoneNumber}</p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </button>
                </div>`;
    }
    if (array[i].isEmergency == true) {
      emcount++;
      embox += `<div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: #3b82f6">
                     ${getInitials(array[i].fullName)}
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${array[i].fullName}</h5>
                    <p>${array[i].phoneNumber}</p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </button>
                </div>`;
    }
    box += `
   <div class="col-md-6">
                    <div class="contact-card">
                      <div class="contact-header">
                        <div
                          class="contact-avatar bg-primary ${
                            array[i].isFavorite == true ? "favorite" : ""
                          } ${array[i].isEmergency == true ? "emergency" : ""}"
                        >
                          ${getInitials(array[i].fullName)}
                        </div>
                        <div class="contact-info">
                          <h4>${array[i].fullName}</h4>
                        </div>
                      </div>
                      <div class="contact-details">
                        <div class="contact-detail phone">
                          <i class="fas fa-phone"></i>
                          <span>${array[i].phoneNumber}</span>
                        </div>
                        <div class="contact-detail email">
                          <i class="fas fa-envelope"></i>
                          <span>${array[i].emailAddress}</span>
                        </div>
                        <div class="contact-detail address">
                          <i class="fas fa-map-marker-alt"></i>
                          <span>${array[i].address}</span>
                        </div>
                      </div>
                      <div class="contact-tags">
                        <span class="tag family">${array[i].group}</span>
                        ${
                          array[i].isEmergency
                            ? `<span class="tag emergency">
                          <i class="fas fa-heartbeat"></i> Emergency
                        </span>`
                            : ""
                        }
                        
                      </div>
                      <div class="contact-actions">
                        <button class="contact-action call" title="Call">
                          <i class="fas fa-phone"></i>
                        </button>
                        <button class="contact-action email" title="Email">
                          <i class="fas fa-envelope"></i>
                        </button>
                        <button
                          class="contact-action favorite ${
                            array[i].isFavorite == true ? "active" : ""
                          }"
                          title="Favorite"
                        >
                          <i class="fas fa-star"></i>
                        </button>
                       <button
                       class="contact-action emergency ${
                         array[i].isEmergency == true ? "active" : ""
                       }"title="Emergency">
                        <i class="fas fa-heartbeat"></i>
                          </button>
                        <button onclick='preContact(${i})' class="contact-action" title="Edit">
                          <i class="fas fa-edit"></i>
                        </button>
                        <button onclick='deleteContact(${i})' class="contact-action delete" title="Delete">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
  `;
  }
  rowData.innerHTML = box;
  totalContacts.innerHTML = contacts.length;
  document.getElementById("contactsCount").innerHTML = contacts.length;
  FavoritesCount.innerHTML = favcount;
  emergencyCount.innerHTML = emcount;
  FavoritesList.innerHTML = favobox;
  emergencyList.innerHTML = embox;
}
function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contacts.splice(index, 1);
      displayContacts(contacts);
      localStorage.setItem("contactList", JSON.stringify(contacts));
      Swal.fire({
        title: "Deleted!",
        text: "Your contact has been deleted.",
        icon: "success",
      });
    }
  });
}
var updateIndex;
function preContact(index) {
  fullNameInput.value = contacts[index].fullName;
  phoneNumberInput.value = contacts[index].phoneNumber;
  emailAddressInput.value = contacts[index].emailAddress;
  addressInput.value = contacts[index].address;
  groupInput.value = contacts[index].group;
  notesInput.value = contacts[index].notes;
  isFavoriteInput.checked = contacts[index].isFavorite;
  isEmergencyInput.checked = contacts[index].isEmergency;
  updateContactBtn.classList.remove("d-none");
  saveContactBtn.classList.add("d-none");
  updateIndex = index;
  var addContactModal = document.getElementById("addContactModal");
  var modal = bootstrap.Modal.getOrCreateInstance(addContactModal);
  modal.show();
}

function updateContact() {
  var newContact = {
    fullName: fullNameInput.value,
    phoneNumber: phoneNumberInput.value,
    emailAddress: emailAddressInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    isFavorite: isFavoriteInput.checked,
    isEmergency: isEmergencyInput.checked,
  };
  contacts.splice(updateIndex, 1, newContact);
  displayContacts(contacts);

  var addContactModal = document.getElementById("addContactModal");
  var modal = bootstrap.Modal.getInstance(addContactModal);
  modal.hide();
  localStorage.setItem("contactList", JSON.stringify(contacts));
  clearInputs();
  updateContactBtn.classList.add("d-none");
  saveContactBtn.classList.remove("d-none");
}

function search() {
  var searchArrayy = [];

  for (var i = 0; i < contacts.length; i++) {
    if (
      contacts[i].fullName
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      contacts[i].phoneNumber
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      contacts[i].emailAddress
        .toLowerCase()
        .includes(searchInput.value.toLowerCase())
    ) {
      searchArrayy.push(contacts[i]);
    }
  }

  displayContacts(searchArrayy);
}

var selectedInputs = document.querySelectorAll(".selectInput");
console.log(selectedInputs);

for (var i = 0; i < selectedInputs.length; i++) {
  selectedInputs[i].addEventListener("input", function (e) {
    console.log(e.target);
    var inputId = e.target.id;
    var inputVal = e.target.value;
    validateInput(inputId, inputVal);
  });
}
function validateInput(id, value) {
  var regex = {
    fullName: /^[A-Za-z\s]{3,40}$/,
    phoneNumber: /^01[0125][0-9]{8}$/,
  };

  var ele = document.getElementById(id);

  if (regex[id] && regex[id].test(value) === true) {
    ele.classList.add("is-valid");
    ele.classList.remove("is-invalid");
    if (ele.nextElementSibling) {
      ele.nextElementSibling.classList.add("d-none");
      ele.nextElementSibling.classList.remove("d-block");
    }
    return true;
  } else {
    ele.classList.add("is-invalid");
    ele.classList.remove("is-valid");
    if (ele.nextElementSibling) {
      ele.nextElementSibling.classList.add("d-block");
      ele.nextElementSibling.classList.remove("d-none");
    }
    return false;
  }
}
