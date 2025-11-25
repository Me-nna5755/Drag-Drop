
let btn = document.getElementById('btn');
let input = document.getElementById('inp');
let boxs = document.querySelectorAll('.box');
let drag = null;

// إضافة العنصر
btn.onclick = function () {
  if (input.value.trim() !== "") {
    boxs[0].innerHTML += `
      <p class="item" draggable="true">${input.value}</p>
    `;
    input.value = "";
    setDragEvents(); // ربط أحداث السحب للعنصر الجديد
  }
};

// تفعيل السحب للعناصر الجديدة فقط
function setDragEvents() {
  let items = document.querySelectorAll('.item');

  items.forEach(item => {
    item.addEventListener('dragstart', function () {
      drag = item;
      item.style.opacity = '0.5';
    });

    item.addEventListener('dragend', function () {
      drag = null;
      item.style.opacity = '1';
    });
  });
}

// ربط أحداث الصناديق مرة واحدة فقط
boxs.forEach(box => {

  // لمنع السلوك الافتراضي للسماح بـ drop
  box.addEventListener('dragover', function (e) {
    e.preventDefault();
    this.style.background = 'rgba(169, 215, 169, 1)';
    this.style.color = '#fff';
  });

  box.addEventListener('dragleave', function () {
    this.style.background = '#f0f8ff';
    this.style.color = '#000';
  });

  box.addEventListener('drop', function () {
    this.append(drag);
    this.style.background = '#f0f8ff';
    this.style.color = '#000';
  });
});