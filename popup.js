const note = document.getElementById("note");
const saveBtn = document.getElementById("saveBtn");

chrome.storage.local.get(["myNote"], (result) => {
  if (result.myNote) {
    note.value = result.myNote;
  }
});

saveBtn.addEventListener("click", () => {
  chrome.storage.local.set({
    myNote: note.value,
  });
});
