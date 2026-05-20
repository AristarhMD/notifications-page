const markAsReadBtn = document.querySelector(".mark-as-read");
const unreadCount = document.querySelector(".unread-count");
const unreadContainerEl = document.querySelector(".unread-container");

markAsReadBtn.addEventListener("click", () => {
  const unreadedCardEls = document.querySelectorAll(".unreadCard");
  unreadContainerEl.classList.remove("unread-container");
  unreadContainerEl.classList.add("readed-container");

  unreadCount.textContent = "0";
  unreadedCardEls.forEach((card) => {
    card.classList.remove("unreadCard");
    card.classList.add("readedCard");
  });
});
