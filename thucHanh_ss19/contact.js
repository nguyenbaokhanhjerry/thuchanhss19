let form = document.getElementById("contact-form");
let inputName = document.getElementById("contact-name");
let inputPhone = document.getElementById("contact-phone");
let inputEmail = document.getElementById("contact-email");
let btnSubmit = document.querySelector(".btn-add");

let editingRow = null;

let tableBody = document.getElementById("contact-tbody");

function bindEvents() {
  let editButtons = document.querySelectorAll(".btn-edit");
  let deleteButtons = document.querySelectorAll(".btn-delete");

  for (let i = 0; i < editButtons.length; i++) {
    editButtons[i].onclick = function () {
      let row = this.closest("tr");

      let name = row.children[1].innerText;
      let phone = row.children[2].innerText;
      let email = row.children[3].innerText;

      inputName.value = name;
      inputPhone.value = phone;
      inputEmail.value = email;

      editingRow = row;

      btnSubmit.innerText = "Cập nhật";
    };

    deleteButtons[i].onclick = function () {
      if (confirm("Bạn có chắc chắn muốn xóa liên hệ này?")) {
        let row = this.closest("tr");
        row.remove();

        alert("Xóa liên hệ thành công!");

        updateSTT();
      }
    };
  }
}

function updateSTT() {
  let rows = tableBody.querySelectorAll("tr");

  for (let i = 0; i < rows.length; i++) {
    rows[i].children[0].innerText = i + 1;
  }
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = inputName.value.trim();
  let phone = inputPhone.value.trim();
  let email = inputEmail.value.trim();

  if (editingRow !== null) {
    editingRow.children[1].innerText = name;
    editingRow.children[2].innerText = phone;
    editingRow.children[3].innerText = email;

    editingRow = null;

    btnSubmit.innerText = "Thêm";

    alert("Cập nhật liên hệ thành công!");
  }

  form.reset();
});

bindEvents();
