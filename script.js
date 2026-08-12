// 1. إعداد المشهد والكاميرا في Three.js
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 400;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// 2. استخراج النقاط من مسار SVG
const path = document.querySelector("#heart-path");
const length = path.getTotalLength();
const vertices = [];

// الجدول الزمني لـ GSAP
const tl = gsap.timeline({
    repeat: -1,
    yoyo: true
});

// 3. تحويل النقاط إلى Vector3 وتطبيق حركة GSAP
for (let i = 0; i < length; i += 0.5) {
    const point = path.getPointAtLength(i);
    
    // إنشاء متجه لكل نقطة مع إضافة عشوائية بسيطة لمظهر الحبيبات
    const vector = new THREE.Vector3(
        point.x - 300 + (Math.random() - 0.5) * 20, // تمركز المحور X
        -point.y + 276 + (Math.random() - 0.5) * 20, // تمركز المحور Y وعكس الاتجاه
        (Math.random() - 0.5) * 50 // عمق عشوائي Z
    );
    
    vertices.push(vector);

    // تحريك الجسيمات بواسطة GSAP
    tl.from(vector, {
        x: 0,
        y: 0,
        z: 0,
        ease: "power2.inOut",
        duration: gsap.utils.random(2, 5),
        delay: i * 0.002
    }, 0);
}

// 4. إنشاء النقاط والمادة (Geometry & Material)
const geometry = new THREE.BufferGeometry().setFromPoints(vertices);
const material = new THREE.PointsMaterial({color: 0xff3388,
    size: 2,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
});

const particles = new THREE.Points(geometry, material);
scene.add(particles);

// 5. حلقة التحديث والرندر (Render Loop)
function animate() {
    requestAnimationFrame(animate);
    
    // تحديث مواضع النقاط في الهندسة لتظهر التغييرات التي يعالجها GSAP
    geometry.setFromPoints(vertices);
    geometry.attributes.position.needsUpdate = true;

    particles.rotation.y += 0.002; // دوران خفيف لإعطاء تأثير 3D
    renderer.render(scene, camera);
}

animate();

// إعادة ضبط الحجم عند تغيير حجم الشاشة
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
