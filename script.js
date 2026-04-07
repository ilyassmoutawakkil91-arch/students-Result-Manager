let names = [];
let totals = [];
let Percentages = [];
let grades = [];
let statuses = [];

function calculateTotal(a, b, c) {
  return a + b + c;
}

function averageMarks(total) {
  return total / 3;
}
function getGrade(Percentage) {
  if (Percentage >= 80) {
    return "A";
  } else if (Percentage >= 60) {
    return "B";
  } else if (Percentage >= 40) {
    return "C";
  } else {
    return "Failed";
  }
}
function addStudent() {
  let studentName = document.getElementById("studentName").value;
  let maths = Number(document.getElementById("sub1").value);
  let physics = Number(document.getElementById("sub2").value);
  let english = Number(document.getElementById("sub3").value);

  let total = calculateTotal(maths, physics, english);

  let calculatePercentage = averageMarks(total);

  let grade = getGrade(calculatePercentage);
  let status;
  switch (grade) {
    case "A":
    case "B":
    case "C":
      status = "Pass";
      break;
    default:
      status = "Failed";
  }
  names.push(studentName);
  totals.push(total);
  Percentages.push(calculatePercentage);
  grades.push(grade);
  statuses.push(status);

  alert("Student Added");
}

function ShowAllStudents() {
  let output = "";

  for (let i = 0; i < names.length; i++) {
    output +=
      "name " +
      names[i] +
      "\n" +
      "total " +
      totals[i] +
      "\n" +
      "percentages " +
      Percentages[i] +
      "% \n" +
      "grade :" +
      grades[i] +
      "\n" +
      "status :" +
      statuses[i] +
      "\n" +
      "    \n";
  }
  document.getElementById("Result").innerText = output;
}
