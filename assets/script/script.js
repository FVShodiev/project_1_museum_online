//валидация данных формы регистрации и входа
(() => {
    'use strict'
    const forms = document.querySelectorAll('.needs-validation')
  
    Array.from(forms).forEach(form => {
      form.addEventListener('submit', event => {
        if (!form.checkValidity()) {
          event.preventDefault()
          event.stopPropagation()
        }
  
        form.classList.add('was-validated')
      }, false)
    })
})()


//анимация появления 
document.addEventListener("DOMContentLoaded",() => {
  const observer = new IntersectionObserver((entries) =>{
    entries.forEach((entry)=>{
      if(entry.isIntersecting){
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.15});
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});
