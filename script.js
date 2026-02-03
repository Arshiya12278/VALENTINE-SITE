function yes() {
  document.getElementById("response").innerText =
    "YAY!!! I love you forever 💘🥰";
}

function moveNo() {
  const no = document.getElementById("no");
  no.style.position = "absolute";
  no.style.left = Math.random() * 80 + "%";
  no.style.top = Math.random() * 80 + "%";
}
