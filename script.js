// EX1 Theme
const body = document.getElementById("body");
const btn = document.getElementById("themeBtn");
const boxs = document.querySelectorAll(".box");
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("bg-gray-900", "text-white");
  boxs.forEach((box) => box.classList.add("bg-white", "text-gray-900"));
};

btn.addEventListener("click", () => {
  body.classList.toggle("bg-gray-900");
  body.classList.toggle("text-white");
  boxs.forEach((box) => {
      box.classList.toggle("bg-white");
      box.classList.toggle("text-gray-900");
    });
  localStorage.setItem(
    "theme",
    body.classList.contains("bg-gray-900") ? "dark" : "light",
  );
});

// EX2 Progress
let value = 0;
const progress = document.getElementById("progress");
const increaseBtn = document.getElementById("add");
const resetBtn = document.getElementById("reset");

increaseBtn.addEventListener("click", () => {
  value = Math.min(100, value + 10);
  progress.style.width = value + "%";
  progress.textContent = value + "%";
});

resetBtn.addEventListener("click", () => {
  value = 0;
  progress.style.width = "0%";
  progress.textContent = "0%";
});

// EX3 Filter
const search = document.getElementById("search");
const items = document.querySelectorAll("#list li");

search.addEventListener("input", () => {
  const val = search.value.toLowerCase();
  items.forEach((li) => {
    li.style.display = li.textContent.toLowerCase().includes(val) ? "" : "none";
  });
});

// EX4 Delegation
const ul = document.getElementById("ul");
let count = 0;
const addBtn = document.getElementById("addItem");

addBtn.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "Item " + ++count;
  li.className = "p-2 border cursor-pointer";
  ul.appendChild(li);
});

ul.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("bg-yellow-200");
  }
});

// EX5 Accordion
const faq = document.querySelectorAll("#faq div");

faq.forEach(div => {
  const btn = div.querySelector("button");
  const p = div.querySelector("p");

  btn.addEventListener("click", () => {
    faq.forEach(d => d.querySelector("p").classList.add("hidden"));
    p.classList.toggle("hidden");
  });
});

// EX6 Form
const form = document.getElementById("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const pass = document.getElementById("pass").value;
  const confirm = document.getElementById("confirm").value;

  document.getElementById("errName").textContent = name ? "" : "Required";
  document.getElementById("errEmail").textContent = email.includes("@") ? "" : "Invalid email";
  document.getElementById("errPass").textContent = pass.length >= 8 ? "" : "Min 8 chars";
  document.getElementById("errConfirm").textContent = pass === confirm ? "" : "Passwords differ";

  if(!name || !email.includes("@") || pass.length < 8 || pass !== confirm){
    valid = false;
  }

  if(valid){
    document.getElementById("success").textContent = "Success!";
    form.reset();
  }
});
