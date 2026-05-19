// ==========================================
// 1. إعداد كلمة السر والتحكم بها
// ==========================================
const CORRECT_PASSWORD = "iloveyou"; // هنا غيري الباسورد لأي كلمة حاباها

function checkPassword() {
    const input = document.getElementById('passwordInput').value;
    if (input === CORRECT_PASSWORD) {
        nextSlide();
    } else {
        const err = document.getElementById('passwordError');
        err.style.display = 'block';
    }
}

// ==========================================
// 2. مصفوفة بيانات الكويز (4 أسئلة)
// ==========================================
const quizData = [
    {
        question:"لو خيروك بين اربعة من هو حبك الحقيقي؟",
        options: ["بيتزا", " انا طبعا", "محشي عنب", "الشغل"],
        correct: 1 // الترتيب هنا بيبدأ من 0 (يعني مكرونة بشاميل هي الإجابة رقم 1)
    },
    {
        question: "  هل انا شريرة",
        options: ["ايوة", "لا طبعا", "طبعا", "بالتاكيد"],
        correct: 1
    },
    {
        question: " شنو اكتر اسم بحب اقولو ليك؟",
        options: ["محمد", "باشا", "كتكوتي", "حبي"],
        correct: 2
    },
    {
        question: " اكتر حاجة بحبها فيك؟",
        options: ["حنيتك ", "لطافتك ", "كل تفاصيلك ", "مزاجك "],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');

// تحميل السؤال الحالي وعرض خياراته
function loadQuestion() {
    const currentQuiz = quizData[currentQuestionIndex];
    document.getElementById('quiz-title').innerText = `🧩 سؤال تحدي الحب (${currentQuestionIndex + 1} من 4)`;
    document.getElementById('questionText').innerText = currentQuiz.question;
    
    const optionsGrid = document.getElementById('optionsGrid');
    optionsGrid.innerHTML = ''; // تنظيف الأزرار القديمة
    
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.innerText = option;
        button.onclick = () => handleAnswer(index);
        optionsGrid.appendChild(button);
    });
}

// التعامل مع الإجابة (صح / خطأ)
function handleAnswer(selectedIndex) {
    const currentQuiz = quizData[currentQuestionIndex];
    
    if (selectedIndex === currentQuiz.correct) {
        // إجابة صحيحة -> إطلاق الشرائط الملونة (Confetti)
        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 }
        });
        
        // الانتقال بعد ثانية ونصف عشان يستمتع بالاحتفال والشرائط
        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < quizData.length) {
                loadQuestion();
            } else {
                nextSlide(); // لو خلصت الأسئلة يمشي لرسالة الحب
            }
        }, 1500);
        
    } else {
        // إجابة خاطئة -> ظهور مربع "حبك اتغير" لمدة ثانيتين
        const popup = document.getElementById('wrongPopup');
        popup.style.display = 'block';
        setTimeout(() => {
            popup.style.display = 'none';
        }, 2000);
    }
}

// ==========================================
// 3. نظام التنقل بين السلايدات والمؤشر
// ==========================================
function nextSlide() {
    slides[currentSlideIndex].classList.remove('active');
    currentSlideIndex++;
    
    if (currentSlideIndex < slides.length) {
        slides[currentSlideIndex].classList.add('active');
        
        // لو وصلنا لسلايد الكويز نقوم بتحميل أول سؤال
        if (slides[currentSlideIndex].id === 'slide-quiz') {
            loadQuestion();
        }
        
        // لو وصلنا لسلايد مؤشر السعادة نشغل الـ Animation
        if (slides[currentSlideIndex].id === 'slide-happiness') {
            setTimeout(animateHappinessBar, 500);
        }
    }
}

// حركة مؤشر السعادة التصاعدية من 0 لـ 100%
function animateHappinessBar() {
    const bar = document.getElementById('happinessBar');
    const text = document.getElementById('happinessText');
    bar.style.width = '100%';
    
    let count = 0;
    const interval = setInterval(() => {
        count++;
        text.innerText = count + '%';
        if (count >= 100) {
            clearInterval(interval);
            text.innerText = '1000000% ♾️'; // حركة حب فخمة ومفاجئة في النهاية
        }
    }, 20);
}

// إيقاف الفيديو عند الانتقال للسلايد الأخير عشان الصوت ما يجاوط
function stopVideoAndNext() {
    const video = document.getElementById('myVideo');
    if (video) { video.pause(); }
    nextSlide();
}