let addBtn = document.querySelector("#addBtn");
let studentInfo = document.querySelector("#studentInfo");
let sortBtn = document.querySelector("#sortBtn");
let averageBtn = document.querySelector("#averageBtn");
let topperBtn = document.querySelector("#topperBtn");
let passedBtn = document.querySelector("#passedBtn");
let pop = document.querySelector("#pop");
let output = document.querySelector("#output");

let students = [
  { name: "Nayeam Seikh", marks: "90" },
  { name: "Rakia Khatun", marks: "70" },
  { name: "Tasfia Tabassum", marks: "60" },
  { name: "Golam Murshid", marks: "20" },
  { name: "Nasrib Begum", marks: "50" },
  { name: "Juel Rana", marks: "10" },
];

function ShowStudent() {
  studentInfo.innerHTML = "";
  students.forEach((s) => {
    let li = document.createElement("li");
    li.innerText = `${s.name} - ${s.marks}`;
    studentInfo.appendChild(li);
  });
}
ShowStudent();

addBtn.addEventListener("click", () => {
  let name = document.querySelector("#inputName").value;
  let marks = document.querySelector("#inputMarks").value;

  if (!name || !marks) {
    alert("Fill fill all options");
    return;
  }
  if (marks <= 100) {
    students.push({ name, marks });
    ShowStudent();
  }
});

sortBtn.addEventListener("click", () => {
  students.sort((a, b) => b.marks - a.marks);
  ShowStudent();
  output.innerText = `Your Student Result Management is Sorted`;
});

averageBtn.addEventListener("click", () => {
  let average = students.reduce((sum, s) => sum + s.marks, 0) / students.length;
  output.innerText = `The Average Number is: ${average.toFixed(2)}`;
  ShowStudent();
});

topperBtn.addEventListener("click", () => {
  let topper = students.reduce((max, s) => (max.marks < s.marks ? s : max));
  output.innerText = `Topper On This Listed is: ${topper.name} -- ${topper.marks}`;
});

passedBtn.addEventListener("click", () => {
  let isPassed = students.filter((s) => s.marks >= 60);
  output.innerText = isPassed.map((s) => s.name).join(", ");
  ShowStudent();
});

pop.addEventListener("click", () => {
  students.pop();
  ShowStudent();
});
