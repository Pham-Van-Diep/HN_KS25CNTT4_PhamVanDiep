const patients = JSON.parse(localStorage.getItem("patient-data")) || [];

const listPatient = document.querySelector("#listPatient");
const patientName = document.querySelector("#patientName");
const patientPhone = document.querySelector("#patientPhone");
const bloodPressure = document.querySelector("#blood-pressure");
const btnRegister = document.querySelector("#btnRegister");

const saveAndRender = () => {
  localStorage.setItem("patient-data", JSON.stringify(patients));
  render();
};

const resetForm = () => {
  patientName.value = "";
  patientPhone.value = "";
  bloodPressure.value = "";
};

const add = () => {
  const name = patientName.value.trim();
  if (!name) {
    alert(`Tên bệnh nhân không được để trống`);
    return;
  }
  const phone = patientPhone.value.trim();
  if (!phone) {
    alert(`Số điện thoại không được để trống`);
    return;
  }
  const blood = bloodPressure.value.trim();
  if (blood < 0) {
    alert(`Huyết áp phải lớn hơn 0`);
    return;
  }

  const newPatient = {
    id: patients.length + 1,
    name,
    phone,
    blood,
    evaluate:
      blood >= 140
        ? "Huyết áp Cao"
        : blood >= 90
          ? "Huyết áp Ổn định"
          : "Huyết áp Thấp",
  };
  patients.push(newPatient);
  saveAndRender();
  resetForm();
};

btnRegister.addEventListener("click", add);

const render = () => {
  listPatient.innerHTML = "";
  patients.forEach((patient) => {
    const newList = `
            <tr>
              <td>${patient.id}</td>
              <td>${patient.name}</td>
              <td>${patient.phone}</td>
              <td>${patient.blood}</td>
              <td>${patient.evaluate}</td>
            </tr>
    `;
    listPatient.innerHTML += newList;
  });
};

render();
