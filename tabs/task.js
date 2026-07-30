const tabNavigations = document.querySelectorAll('.tab__navigation');

tabNavigations.forEach(navigation => {
  const tabs = navigation.querySelectorAll('.tab');
  const contentsContainer = navigation.nextElementSibling;
  const contents = contentsContainer.querySelectorAll('.tab__content');
  
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', function(event) {
      tabs.forEach(t => t.classList.remove('tab_active'));
      
      this.classList.add('tab_active');
      
      contents.forEach(c => c.classList.remove('tab__content_active'));
      
      contents[index].classList.add('tab__content_active');
    });
  });
});