const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
  const dropdownValue = dropdown.querySelector('.dropdown__value');
  const dropdownList = dropdown.querySelector('.dropdown__list');
  
  dropdownValue.addEventListener('click', function(event) {
    event.stopPropagation();
    
    document.querySelectorAll('.dropdown__list_active').forEach(list => {
      if (list !== dropdownList) {
        list.classList.remove('dropdown__list_active');
      }
    });
    
    dropdownList.classList.toggle('dropdown__list_active');
  });
  
  const items = dropdownList.querySelectorAll('.dropdown__item');
  
  items.forEach(item => {
    const link = item.querySelector('.dropdown__link');
    
    link.addEventListener('click', function(event) {
      event.preventDefault();
      
      dropdownValue.textContent = link.textContent;
      
      dropdownList.classList.remove('dropdown__list_active');
    });
  });
});

document.addEventListener('click', function(event) {
  if (!event.target.closest('.dropdown')) {
    document.querySelectorAll('.dropdown__list_active').forEach(list => {
      list.classList.remove('dropdown__list_active');
    });
  }
});