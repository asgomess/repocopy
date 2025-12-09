const API_URL = "http://localhost:8080/javabank5/api/customer";

addEventListener("DOMContentLoaded", function () {
  fetch(API_URL)
    .then((response) => response.json())
    .then((customers) => {
      populateTable(customers);
    });
});

function populateTable(customers) {
  console.log(customers);
  const table = document.getElementById("customer-table");

  customers.forEach((customer) => {
    const row = `<tr class="customer-data">
        <td hidden>${customer.id}</td>
        <td>${customer.firstName}</td>
        <td>${customer.lastName}</td>
        <td>${customer.email}</td>
        <td>${customer.phone}</td>
    </tr>
        `;

    table.innerHTML += row;
  });
}
