
    const gradePoints = {
      "U": {60:0, 90:0, 120:0},
      "Pass": {60:6, 90:9, 120:12},
      "Merit": {60:10, 90:15, 120:20},
      "Distinction": {60:16, 90:24, 120:32}
    };

    const gradeBoundaries = [
      {min:0, max:107, grade:"U"},
      {min:108, max:123, grade:"PPP"},
      {min:124, max:139, grade:"MPP"},
      {min:140, max:155, grade:"MMP"},
      {min:156, max:175, grade:"MMM"},
      {min:176, max:195, grade:"DMM"},
      {min:196, max:215, grade:"DDM"},
      {min:216, max:233, grade:"DDD"},
      {min:234, max:251, grade:"D*DD"},
      {min:252, max:269, grade:"D*D*D"},
      {min:270, max:9999, grade:"D*D*D*"}
    ];

    const units = [
      {no:1, title:"Information Technology Systems – Strategy, Management and Infrastructure", glh:120},
      {no:6, title:"Website Development", glh:60},
      {no:11, title:"Cyber Security and Incident Management", glh:120},
      {no:2, title:"Creating Systems to Manage Information", glh:90},
      {no:3, title:"Using Social Media in Business", glh:90},
      {no:4, title:"Programming", glh:90},
      {no:5, title:"Data Modelling", glh:60},
      {no:7, title:"Mobile Apps Development", glh:60},
      {no:9, title:"IT Project Management", glh:90},
      {no:10, title:"Big Data and Business Analytics", glh:60},
      {no:13, title:"Software Testing", glh:60},
      {no:15, title:"Cloud Storage and Collaboration Tools", glh:60},
      {no:18, title:"The Internet of Things", glh:60},
      {no:20, title:"Business Process Modelling Tools", glh:60}
    ];

    const tableBody = document.getElementById("unitTable");

    // Build table rows
    units.forEach(unit => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${unit.no}</td>
        <td>${unit.title}</td>
        <td>${unit.glh}</td>
        <td>
          <select class="form-select grade-select" data-glh="${unit.glh}">
            <option value="U">Unclassified</option>
            <option value="Pass">Pass</option>
            <option value="Merit">Merit</option>
            <option value="Distinction">Distinction</option>
          </select>
        </td>
        <td class="points">0</td>
      `;
      tableBody.appendChild(row);
    });

    // Update points when grade is selected
    document.querySelectorAll('.grade-select').forEach(select => {
      select.addEventListener('change', (e) => {
        const glh = parseInt(e.target.dataset.glh);
        const grade = e.target.value;
        const pointsCell = e.target.closest('tr').querySelector('.points');
        pointsCell.textContent = gradePoints[grade][glh] || 0;
      });
    });

    // Calculate total and overall grade
    function calculateOverall() {
  let totalPoints = 0;
  let unclassifiedCore = false;

  document.querySelectorAll('tbody tr').forEach(row => {
    const unitNo = parseInt(row.children[0].textContent);
    const grade = row.querySelector('.grade-select').value;
    const points = parseInt(row.querySelector('.points').textContent);
    totalPoints += points;

    // Check if a core unit is unclassified
    if ((unitNo === 1 || unitNo === 6 || unitNo === 11) && grade === "U") {
      unclassifiedCore = true;
    }
  });

  let gradeText = "U"; // default
  if (!unclassifiedCore) {
    const overall = gradeBoundaries.find(g => totalPoints >= g.min && totalPoints <= g.max);
    gradeText = overall ? overall.grade : "U";
  }

  document.getElementById("result").innerHTML =
    `<div class="alert alert-info">
      <p>Total Points: <strong>${totalPoints}</strong></p>
      <p>Overall Qualification Grade: <strong>${gradeText}</strong></p>
      ${unclassifiedCore ? "<p style='color:red'><strong>Note:</strong> One or more core units (1, 6, 11) are Unclassified — overall grade is U.</p>" : ""}
    </div>`;
}