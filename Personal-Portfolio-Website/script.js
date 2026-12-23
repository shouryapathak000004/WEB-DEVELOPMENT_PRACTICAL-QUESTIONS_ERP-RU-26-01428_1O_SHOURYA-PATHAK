// Fill the portfolio from student.json.
// fetch() needs a web server (e.g. GitHub Pages). If the file is opened
// directly, the text already written in index.html is shown instead.
function fillList(id, items) {
  const list = document.getElementById(id);
  list.replaceChildren(...items.map(function (item) {
    const li = document.createElement("li");
    li.textContent = item;
    return li;
  }));
}

fetch("student.json")
  .then(function (response) {
    if (!response.ok) throw new Error("Could not load student.json");
    return response.json();
  })
  .then(function (student) {
    document.getElementById("name").textContent = student.name;
    document.getElementById("about-text").textContent = student.about;
    fillList("education-list", student.education);
    fillList("skills-list", student.skills);

    const email = document.getElementById("email");
    email.textContent = student.email;
    email.href = "mailto:" + student.email;

    const github = document.getElementById("github");
    github.textContent = "github.com/" + student.github;
    github.href = "https://github.com/" + student.github;
  })
  .catch(function (error) {
    console.warn(error.message);
  });
