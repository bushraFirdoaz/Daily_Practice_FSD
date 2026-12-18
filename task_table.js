let employees = [
  { id: 1, name: "Aarav Sharma", department: "Engineering", role: "Frontend Developer", city: "Hyderabad", experience: 3, salary: 650000 },
  { id: 2, name: "Priya Reddy", department: "Engineering", role: "Backend Developer", city: "Bengaluru", experience: 5, salary: 920000 },
  { id: 3, name: "Rohan Mehta", department: "Design", role: "UI/UX Designer", city: "Mumbai", experience: 2, salary: 480000 },
  { id: 4, name: "Sana Khan", department: "Data", role: "Data Analyst", city: "Hyderabad", experience: 4, salary: 720000 },
  { id: 5, name: "Vikram Singh", department: "Engineering", role: "DevOps Engineer", city: "Pune", experience: 6, salary: 1050000 },
  { id: 6, name: "Ananya Iyer", department: "HR", role: "HR Executive", city: "Chennai", experience: 1, salary: 360000 },
  { id: 7, name: "Imran Ali", department: "Data", role: "ML Engineer", city: "Hyderabad", experience: 3, salary: 880000 },
  { id: 8, name: "Neha Gupta", department: "Marketing", role: "Content Strategist", city: "Delhi", experience: 2, salary: 420000 },
  { id: 9, name: "Karthik Rao", department: "Engineering", role: "Full Stack Developer", city: "Bengaluru", experience: 4, salary: 800000 },
  { id: 10, name: "Fatima Noor", department: "Sales", role: "Sales Manager", city: "Mumbai", experience: 7, salary: 950000 }
];

let tableBox = document.querySelector(".table-box")
let table = document.createElement("table")
let thead = document.createElement("thead")
let tbody = document.createElement("tbody")

thead.innerHTML = `
    <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Department</th>
        <th>Role</th>
        <th>City</th>
        <th>Experience</th>
        <th>Salary</th>
        <th>Level</th>
    </tr>
`
employees.forEach((emp, index) => {
    let row = document.createElement("tr")

    row.innerHTML = `
        <td>${emp.id}</td>
        <td>${emp.name}</td>
        <td>${emp.department}</td>
        <td>${emp.role}</td>
        <td>${emp.city}</td>
        <td>${emp.experience} yrs</td>
        <td style="color: green; font-weight: bold">₹${emp.salary}</td>
        <td>${emp.experience >= 4 ? "Senior" : "Junior"}</td>
    `

    tbody.append(row)
})

table.append(thead, tbody)
tableBox.append(table)
table.setAttribute("border", "1")