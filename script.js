const questions = document.querySelectorAll(".faq-item h3");

questions.forEach(function(question) {

  question.addEventListener("click", function() {

    const answer = question.nextElementSibling;

    answer.classList.toggle("show");

  });

});

const info = document.getElementById("serviceInfo");

info.textContent = "JavaScript is working!";

const moreInfo = document.getElementById("moreInfo");

const moreBtn = document.getElementById("moreBtn");

moreBtn.addEventListener("click", function() {

  if (moreInfo.style.display === "none") {

    moreInfo.style.display = "block";

  } else {

    moreInfo.style.display = "none";

  }

});
