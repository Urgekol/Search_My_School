// a. Data: our list of schools
const schools = [
  { id: "SCH-1042", name: "Oakridge High School", district: "North Valley Unified", principal: "Dr. Elena Vance", enrollment: 1428, grades: "9–12", type: "Public", status: "Active" },
  { id: "SCH-1088", name: "Meadowbrook Elementary", district: "North Valley Unified", principal: "Marcus Holloway", enrollment: 514, grades: "K–5", type: "Public", status: "Active" },
  { id: "SCH-1129", name: "Harborview STEM Academy", district: "Bayshore District", principal: "David Kowalski", enrollment: 692, grades: "9–12", type: "Magnet", status: "Audit Pending" },
  { id: "SCH-1150", name: "Cedar Ridge Elementary School", district: "North Valley Unified", principal: "Priya Sharma", enrollment: 320, grades: "K–5", type: "Public", status: "Active" },
  { id: "SCH-1167", name: "Willow Creek Elementary School", district: "Bayshore District", principal: "James Bennett", enrollment: 457, grades: "K–5", type: "Public", status: "Active" },
  { id: "SCH-1184", name: "Maple Grove Elementary School", district: "Eastfield County", principal: "Sofia Ortiz", enrollment: 594, grades: "K–5", type: "Public", status: "Active" },
  { id: "SCH-1201", name: "Pine Hollow Elementary School", district: "Westlake Unified", principal: "Daniel Nguyen", enrollment: 731, grades: "K–5", type: "Public", status: "Active" },
  { id: "SCH-1218", name: "Riverside Elementary School", district: "North Valley Unified", principal: "Aisha Carter", enrollment: 868, grades: "K–5", type: "Public", status: "Active" },
  { id: "SCH-1235", name: "Summit View Elementary School", district: "Bayshore District", principal: "Robert Fischer", enrollment: 1005, grades: "K–5", type: "Public", status: "Audit Pending" },
  { id: "SCH-1252", name: "Lakewood Elementary School", district: "Eastfield County", principal: "Mei Brooks", enrollment: 1142, grades: "K–5", type: "Public", status: "Active" },
  { id: "SCH-1269", name: "Stonebridge Elementary School", district: "Westlake Unified", principal: "Carlos Sharma", enrollment: 1279, grades: "K–5", type: "Public", status: "Active" },
  { id: "SCH-1286", name: "Fairview Elementary School", district: "North Valley Unified", principal: "Hannah Bennett", enrollment: 1416, grades: "K–5", type: "Public", status: "Active" },
  { id: "SCH-1303", name: "Elmhurst Elementary School", district: "Bayshore District", principal: "Omar Ortiz", enrollment: 1553, grades: "K–5", type: "Public", status: "Active" },
  { id: "SCH-1320", name: "Brookfield Elementary School", district: "Eastfield County", principal: "Priya Nguyen", enrollment: 390, grades: "K–5", type: "Public", status: "Active" },
  { id: "SCH-1337", name: "Sunset Park Elementary School", district: "Westlake Unified", principal: "James Carter", enrollment: 527, grades: "K–5", type: "Public", status: "Audit Pending" },
  { id: "SCH-1354", name: "Cedar Ridge Middle School", district: "North Valley Unified", principal: "Sofia Fischer", enrollment: 664, grades: "6–8", type: "Public", status: "Active" },
  { id: "SCH-1371", name: "Willow Creek Middle School", district: "Bayshore District", principal: "Daniel Brooks", enrollment: 801, grades: "6–8", type: "Public", status: "Active" },
  { id: "SCH-1388", name: "Maple Grove Middle School", district: "Eastfield County", principal: "Aisha Sharma", enrollment: 938, grades: "6–8", type: "Public", status: "Active" },
  { id: "SCH-1405", name: "Pine Hollow Middle School", district: "Westlake Unified", principal: "Robert Bennett", enrollment: 1075, grades: "6–8", type: "Public", status: "Active" },
  { id: "SCH-1422", name: "Riverside Middle School", district: "North Valley Unified", principal: "Mei Ortiz", enrollment: 1212, grades: "6–8", type: "Public", status: "Active" },
  { id: "SCH-1439", name: "Summit View Middle School", district: "Bayshore District", principal: "Carlos Nguyen", enrollment: 1349, grades: "6–8", type: "Public", status: "Audit Pending" },
  { id: "SCH-1456", name: "Lakewood Middle School", district: "Eastfield County", principal: "Hannah Carter", enrollment: 1486, grades: "6–8", type: "Public", status: "Active" },
  { id: "SCH-1473", name: "Stonebridge Middle School", district: "Westlake Unified", principal: "Omar Fischer", enrollment: 323, grades: "6–8", type: "Public", status: "Active" },
  { id: "SCH-1490", name: "Fairview Middle School", district: "North Valley Unified", principal: "Priya Brooks", enrollment: 460, grades: "6–8", type: "Public", status: "Active" },
  { id: "SCH-1507", name: "Elmhurst Middle School", district: "Bayshore District", principal: "James Sharma", enrollment: 597, grades: "6–8", type: "Public", status: "Active" },
  { id: "SCH-1524", name: "Brookfield Middle School", district: "Eastfield County", principal: "Sofia Bennett", enrollment: 734, grades: "6–8", type: "Public", status: "Active" },
  { id: "SCH-1541", name: "Sunset Park Middle School", district: "Westlake Unified", principal: "Daniel Ortiz", enrollment: 871, grades: "6–8", type: "Public", status: "Audit Pending" },
  { id: "SCH-1558", name: "Cedar Ridge High School", district: "North Valley Unified", principal: "Aisha Nguyen", enrollment: 1008, grades: "9–12", type: "Public", status: "Active" },
  { id: "SCH-1575", name: "Willow Creek High School", district: "Bayshore District", principal: "Robert Carter", enrollment: 1145, grades: "9–12", type: "Public", status: "Active" },
  { id: "SCH-1592", name: "Maple Grove High School", district: "Eastfield County", principal: "Mei Fischer", enrollment: 1282, grades: "9–12", type: "Public", status: "Active" },
  { id: "SCH-1609", name: "Pine Hollow High School", district: "Westlake Unified", principal: "Carlos Brooks", enrollment: 1419, grades: "9–12", type: "Public", status: "Active" },
  { id: "SCH-1626", name: "Riverside High School", district: "North Valley Unified", principal: "Hannah Sharma", enrollment: 1556, grades: "9–12", type: "Public", status: "Active" },
  { id: "SCH-1643", name: "Summit View High School", district: "Bayshore District", principal: "Omar Bennett", enrollment: 393, grades: "9–12", type: "Public", status: "Audit Pending" },
  { id: "SCH-1660", name: "Lakewood High School", district: "Eastfield County", principal: "Priya Ortiz", enrollment: 530, grades: "9–12", type: "Public", status: "Active" },
  { id: "SCH-1677", name: "Stonebridge High School", district: "Westlake Unified", principal: "James Nguyen", enrollment: 667, grades: "9–12", type: "Public", status: "Active" },
  { id: "SCH-1694", name: "Fairview High School", district: "North Valley Unified", principal: "Sofia Carter", enrollment: 804, grades: "9–12", type: "Public", status: "Active" },
  { id: "SCH-1711", name: "Elmhurst High School", district: "Bayshore District", principal: "Daniel Fischer", enrollment: 941, grades: "9–12", type: "Public", status: "Active" },
  { id: "SCH-1728", name: "Brookfield High School", district: "Eastfield County", principal: "Aisha Brooks", enrollment: 1078, grades: "9–12", type: "Public", status: "Active" },
  { id: "SCH-1745", name: "Sunset Park High School", district: "Westlake Unified", principal: "Robert Sharma", enrollment: 1215, grades: "9–12", type: "Public", status: "Audit Pending" },
  { id: "SCH-1762", name: "Cedar Ridge Academy", district: "North Valley Unified", principal: "Mei Bennett", enrollment: 1352, grades: "K–8", type: "Charter", status: "Active" },
  { id: "SCH-1779", name: "Willow Creek Academy", district: "Bayshore District", principal: "Carlos Ortiz", enrollment: 1489, grades: "K–8", type: "Charter", status: "Active" },
  { id: "SCH-1796", name: "Maple Grove Academy", district: "Eastfield County", principal: "Hannah Nguyen", enrollment: 326, grades: "K–8", type: "Charter", status: "Active" },
  { id: "SCH-1813", name: "Pine Hollow Academy", district: "Westlake Unified", principal: "Omar Carter", enrollment: 463, grades: "K–8", type: "Charter", status: "Active" },
  { id: "SCH-1830", name: "Riverside Academy", district: "North Valley Unified", principal: "Priya Fischer", enrollment: 600, grades: "K–8", type: "Charter", status: "Active" },
  { id: "SCH-1847", name: "Summit View Academy", district: "Bayshore District", principal: "James Brooks", enrollment: 737, grades: "K–8", type: "Charter", status: "Audit Pending" },
  { id: "SCH-1864", name: "Lakewood Academy", district: "Eastfield County", principal: "Sofia Sharma", enrollment: 874, grades: "K–8", type: "Charter", status: "Active" },
  { id: "SCH-1881", name: "Stonebridge Academy", district: "Westlake Unified", principal: "Daniel Bennett", enrollment: 1011, grades: "K–8", type: "Charter", status: "Active" },
  { id: "SCH-1898", name: "Fairview Academy", district: "North Valley Unified", principal: "Aisha Ortiz", enrollment: 1148, grades: "K–8", type: "Charter", status: "Active" },
  { id: "SCH-1915", name: "Elmhurst Academy", district: "Bayshore District", principal: "Robert Nguyen", enrollment: 1285, grades: "K–8", type: "Charter", status: "Active" },
  { id: "SCH-1932", name: "Brookfield Academy", district: "Eastfield County", principal: "Mei Carter", enrollment: 1422, grades: "K–8", type: "Charter", status: "Active" },
];


<<<<<<< HEAD
// b. Get the HTML elements 
=======
// b. Get the HTML elements
>>>>>>> dd37a00 (Updated Search My School project)
const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const message = document.getElementById("message");
const tableBody = document.getElementById("tableBody");
<<<<<<< HEAD


// c. Show schools in the table 
function showSchools(list) 
{
  let rows = "";

  for (const school of list) 
=======
const recordBadge = document.getElementById("recordBadge");
const showingText = document.getElementById("showingText");


// c. Show schools in the table
function showSchools(list)
{
  let rows = "";

  for (const school of list)
>>>>>>> dd37a00 (Updated Search My School project)
  {
    // Picking the color of the status label
    const color = school.status === "Active" ? "active" : "pending";

    rows = rows + `
      <tr>
<<<<<<< HEAD
        <td>${school.id}</td>
        <td>${school.name}</td>
        <td>${school.district}</td>
        <td>${school.principal}</td>
        <td>${school.enrollment}</td>
=======
        <td class="school-id">${school.id}</td>
        <td>
          <b>${school.name}</b>
          <small>Grades ${school.grades} · ${school.type}</small>
        </td>
        <td class="district">${school.district}</td>
        <td>${school.principal}</td>
        <td class="right">${school.enrollment.toLocaleString("en-US")}</td>
>>>>>>> dd37a00 (Updated Search My School project)
        <td><span class="${color}">${school.status}</span></td>
      </tr>`;
  }

<<<<<<< HEAD
  tableBody.innerHTML = rows;
}


// d. Search 
function searchSchools() 
{
  const text = input.value.trim().toLowerCase();

  if (text === "") 
  {
    message.textContent = "Please enter a school name, ID, district, or principal.";
=======
  if (list.length === 0)
  {
    rows = `<tr><td colspan="6" class="empty">No schools match your search.</td></tr>`;
  }

  tableBody.innerHTML = rows;
  recordBadge.textContent = list.length + " Records";
  showingText.textContent = list.length === schools.length
    ? "Showing all schools"
    : "Showing " + list.length + " of " + schools.length;
}


// d. Fill the three cards from the data
function showCounts()
{
  const active = schools.filter(school => school.status === "Active").length;

  document.getElementById("totalCount").textContent = schools.length;
  document.getElementById("activeCount").textContent = active;
  document.getElementById("pendingCount").textContent = schools.length - active;
}


// e. Search
function searchSchools()
{
  const text = input.value.trim().toLowerCase();

  if (text === "")
  {
    message.textContent = "Please enter a school name, ID, district, or principal.";
    showSchools(schools);
>>>>>>> dd37a00 (Updated Search My School project)

    return;
  }

<<<<<<< HEAD
  const results = schools.filter(function (school) 
  {
    const details = school.id + " " + school.name + " " + 
                    school.district + " " + school.principal;
    
=======
  message.textContent = "";

  const results = schools.filter(function (school) {

    const details = school.id + " " + school.name + " " +
                    school.district + " " + school.principal;

>>>>>>> dd37a00 (Updated Search My School project)
    return details.toLowerCase().includes(text);
  });

  showSchools(results);
<<<<<<< HEAD

  message.textContent = results.length + " school(s) found";
}


// e. Events

// Runs on Enter and on the Search button
form.addEventListener("submit", function (event) 
{
  event.preventDefault(); // stop the page from reloading
  
=======
}


// f. Events

// Runs on Enter and on the Search button
form.addEventListener("submit", function (event)
{
  event.preventDefault(); // stop the page from reloading

>>>>>>> dd37a00 (Updated Search My School project)
  searchSchools();
});

// When the box is emptied, show all schools again
input.addEventListener("input", function () {
<<<<<<< HEAD
  if (input.value === "") 
=======
  if (input.value === "")
>>>>>>> dd37a00 (Updated Search My School project)
  {
    message.textContent = "";

    showSchools(schools);
  }
});


<<<<<<< HEAD
// f. Show all schools when the page opens 
=======
// g. Show everything when the page opens
showCounts();
>>>>>>> dd37a00 (Updated Search My School project)
showSchools(schools);