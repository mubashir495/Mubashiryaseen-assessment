// alert("my name is mubashir yaseen")
const togglebtn = document.querySelector('.menubtn1')
const dropdownnav = document.querySelector('.dropdownnav')

togglebtn.addEventListener('click', function () {
  if (dropdownnav.style.display === 'block') {
    dropdownnav.style.display = 'none';
  } else {
    dropdownnav.style.display = 'block';
  }
})