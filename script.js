// เลือกปุ่มและข้อความจากหน้า HTML
const button = document.getElementById('clickBtn');
const message = document.getElementById('message');

// ตั้งค่าว่าเมื่อมีการ "คลิก" ปุ่ม ให้ทำตามคำสั่งด้านล่าง
button.addEventListener('click', function() {
    // สั่งให้แสดงข้อความทักทายออกมา
    message.classList.toggle('hidden');
});
