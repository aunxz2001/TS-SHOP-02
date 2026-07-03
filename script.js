// ==========================================
// 1. ระบบสร้างฝนดาวตก (Slow Shooting Stars)
// ==========================================
function createStars() {
    const container = document.getElementById('star-container');
    const numStars = 20; // จำนวนดาวตกในฉาก

    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.classList.add('shooting-star');

        // สุ่มตำแหน่งเริ่มต้นของดาวตก (แกน X จากขวาสุดไปซ้าย, แกน Y จากบนสุด)
        const startPosX = Math.random() * 200; // ให้เริ่มเลยขอบจอขวาไปบ้าง
        const startPosY = Math.random() * -50; // ให้เริ่มเลยขอบจอบนไปบ้าง

        // สุ่มเวลาดีเลย์ก่อนดาวตกจะวิ่ง (เพื่อให้ไม่วิ่งพร้อมกัน)
        const delay = Math.random() * 15; 
        
        // สุ่มความเร็ว (ยิ่งค่าเยอะ ยิ่งช้า 5 - 15 วินาที)
        const duration = 5 + (Math.random() * 10); 

        // นำค่าไปใส่ใน CSS
        star.style.left = `${startPosX}vw`;
        star.style.top = `${startPosY}vh`;
        star.style.animation = `shoot ${duration}s linear infinite`;
        star.style.animationDelay = `${delay}s`;

        container.appendChild(star);
    }
}

// เรียกใช้งานฟังก์ชันเมื่อโหลดหน้าเว็บ
document.addEventListener('DOMContentLoaded', createStars);


// ==========================================
// 2. ระบบเปิด/ปิด เมนูบนมือถือ
// ==========================================
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// ปิดเมนูอัตโนมัติเมื่อกดเลือกลิงก์ (บนมือถือ)
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if(navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
});


// ==========================================
// 3. ป้องกันเมนูค้าง และ จำลองปุ่มค้นหา
// ==========================================
document.addEventListener('click', (event) => {
    const isClickInsideNav = event.target.closest('.navbar');
    if (!isClickInsideNav && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
    }
});

const searchBtn = document.querySelector('.search-btn');
searchBtn.addEventListener('click', () => {
    alert('เตรียมพบกับระบบค้นหาสินค้าเร็วๆ นี้...');
});