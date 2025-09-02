 document.querySelectorAll('.dropdown-menu .dropdown-item').forEach(item => {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      const newFlag = this.getAttribute('data-flag');
      const flagBtn = document.querySelector('#flagBtn img');
      flagBtn.src = newFlag;
    });
  });
  