const cl = console.log;
const tab1 = document.getElementById("tab1");
const tab2 = document.getElementById("tab2");
const tab3 = document.getElementById("tab3");
const content1 = document.getElementById("content1");
const content2 = document.getElementById("content2");
const content3 = document.getElementById("content3");

tab1.addEventListener("click", () => {
  content1.classList.add("is-active");
  content2.classList.remove("is-active");
  content3.classList.remove("is-active");
  tab1.classList.add("is-active");
  tab2.classList.remove("is-active");
  tab3.classList.remove("is-active");
});

tab2.addEventListener("click", () => {
  content1.classList.remove("is-active");
  content2.classList.add("is-active");
  content3.classList.remove("is-active");
  tab2.classList.add("is-active");
  tab1.classList.remove("is-active");
  tab3.classList.remove("is-active");
});

tab3.addEventListener("click", () => {
  content1.classList.remove("is-active");
  content2.classList.remove("is-active");
  content3.classList.add("is-active");
  tab3.classList.add("is-active");
  tab1.classList.remove("is-active");
  tab2.classList.remove("is-active");
});
