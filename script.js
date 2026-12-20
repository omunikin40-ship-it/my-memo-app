let memos = JSON.parse(localStorage.getItem("memos")) || [];

function saveMemos() {
  localStorage.setItem("memos", JSON.stringify(memos));
}

function displayMemos(focusIndex = -1) {
  const memoList = document.getElementById("memoList");
  memoList.innerHTML = "";

  memos.forEach((memo, index) => {
    const li = document.createElement("li");

    const input = document.createElement("input");
    input.type = "text";
    input.value = memo;
    input.className = "memo-edit";

    input.oninput = function() {
      memos[index] = input.value;
      saveMemos();
    };

    input.onkeydown = function(event) {
      const inputs = document.querySelectorAll(".memo-edit");

      if (event.key === "ArrowUp") {
        event.preventDefault();
        if (index > 0) inputs[index - 1].focus();
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (index < memos.length - 1) inputs[index + 1].focus();
      }

      if (event.key === "Enter") {
        event.preventDefault();

        if (index < memos.length - 1) {
          inputs[index + 1].focus();
        } else {
          memos.push("");
          saveMemos();
          displayMemos(memos.length - 1);
        }
      }
    };

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";

    deleteButton.onclick = function() {
      memos.splice(index, 1);
      saveMemos();
      displayMemos();
    };

    li.appendChild(input);
    li.appendChild(deleteButton);
    memoList.appendChild(li);
  });

  if (focusIndex >= 0) {
    const inputs = document.querySelectorAll(".memo-edit");
    if (inputs[focusIndex]) inputs[focusIndex].focus();
  }
}

function addMemo() {
  const input = document.getElementById("memoInput");
  const text = input.value.trim();

  if (text === "") return;

  memos.push(text);
  saveMemos();

  input.value = "";
  displayMemos();
}

displayMemos();