/* DOM event: click the like button to increase the counter */
const likeBtn = document.getElementById("likeBtn");
const likeCountEl = document.getElementById("likeCount");
let likeCount = 0;

if (likeBtn && likeCountEl) {
  likeBtn.addEventListener("click", () => {
    likeCount++;
    likeCountEl.textContent = likeCount;
    likeBtn.textContent = "♡ Liked!";
  });
}

 document.getElementById("alertgotofuture").addEventListener("click", function () {
    let confirmed = confirm("If you choose to go to the future, you will miss a lot of the present! Are you sure you want to do that?");

    if (confirmed) {
      window.location.href = "New2.html";
    } else {
      alert("It's good that you thought it through!");
    }
  }) ;
  document.getElementById("gotopast").addEventListener("click", function () {
    let confirmed = confirm("Choosing to go back in time is just a temporary experience, so enjoy the memories!");
       if (confirmed) {
    window.location.href = "Past2.html";
    }
  });
  