const tabsContent = document.querySelectorAll(".tab_content_block");
const tabs = document.querySelectorAll(".tab_content_item");
const tabsParent = document.querySelector(".tab_content_items");
let currentTab = 0;

const hideTabContent = () => {
  tabsContent.forEach((item) => {
    item.style.display = "none";
  });
  tabs.forEach((item) => {
    item.classList.remove("tab_content_item_active");
  });
};

const showTabContent = (i = 0) => {
  tabsContent[i].style.display = "block";
  tabs[i].classList.add("tab_content_item_active");
};

hideTabContent();
showTabContent();

const autoSlider = setInterval(() => {
  currentTab++;
  if (currentTab >= tabsContent.length) {
    currentTab = 0;
  }
  hideTabContent();
  showTabContent(currentTab);
}, 3000);

tabsParent.addEventListener("click", (event) => {
  if (event.target.classList.contains("tab_content_item")) {
    tabs.forEach((item, i) => {
      if (event.target === item) {
        hideTabContent();
        currentTab = i;
        showTabContent(i);
      }
    });
  }
});

const openModalOnScroll = () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 1) {
    openModal();
    window.removeEventListener("scroll", openModalOnScroll);
  }
};

window.addEventListener("scroll", openModalOnScroll);

setTimeout(() => {
  openModal();
}, 10000);