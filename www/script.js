// أسماء ملفات صور الحروف (إنجليزي عشان اللينكات تشتغل على الويب وفي التطبيق)
const LETTER_IMAGES = {
    "أ": "alif.jpg",
    "ب": "ba.jpg",
    "ت": "ta.jpg",
    "ث": "tha.jpg",
    "ج": "jeem.jpg",
    "ح": "hah.jpg",
    "خ": "kha.jpg",
    "د": "dal.jpg",
    "ذ": "dhal.jpg",
    "ر": "ra.jpg",
    "ز": "zay.jpg",
    "س": "seen.jpg",
    "ش": "sheen.jpg",
    "ص": "sad.jpg",
    "ض": "dad.jpg",
    "ط": "tah.jpg",
    "ظ": "zah.jpg",
    "ع": "ain.jpg",
    "غ": "ghain.jpg",
    "ف": "fa.jpg",
    "ق": "qaf.jpg",
    "ك": "kaf.jpg",
    "ل": "lam.jpg",
    "م": "meem.jpg",
    "ن": "noon.jpg",
    "هـ": "ha.jpg",
    "و": "waw.jpg",
    "ي": "ya.jpg"
};

function showLetter(letter) {
    const result = document.getElementById("letter-result");
    const file = LETTER_IMAGES[letter] || "";

    result.innerHTML =
        "<h3>الحرف: " + letter + "</h3>" +
        "<div class='sign-image'>" +
        "<img src='images/" + file + "' alt='إشارة الحرف " + letter + "'>" +
        "</div>";
}
// تشغيل الاختبار
const questions = [
    {
        question: "ما أهمية لغة الإشارة؟",
        options: [
            "وسيلة للتواصل",
            "نوع من الرياضة",
            "وسيلة للرسم"
        ],
        answer: 0
    },
    {
        question: "لمن تساعد لغة الإشارة؟",
        options: [
            "للأشخاص الذين يستخدمونها للتواصل",
            "للطهاة فقط",
            "للاعبي كرة القدم فقط"
        ],
        answer: 0
    },
    {
        question: "أي سلوك يساعد على التواصل الجيد؟",
        options: [
            "عدم الانتباه",
            "التركيز واحترام الطرف الآخر",
            "مقاطعة المتحدث"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const checkButton = document.getElementById("check-answer");
const nextButton = document.getElementById("next-question");
const feedbackElement = document.getElementById("feedback");
const scoreElement = document.getElementById("score");

function showQuestion() {
    if (!questionElement) return;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextButton.hidden = true;
    checkButton.hidden = false;

    q.options.forEach(function(option, index) {
        optionsElement.innerHTML +=
            '<label><input type="radio" name="answer" value="' +
            index + '"> ' + option + '</label>';
    });
}

if (questionElement) {
    checkButton.addEventListener("click", function() {
        const selected = document.querySelector(
            'input[name="answer"]:checked'
        );

        if (!selected) {
            feedbackElement.textContent = "اختاري إجابة الأول.";
            return;
        }

        if (Number(selected.value) === questions[currentQuestion].answer) {
            feedbackElement.textContent = "إجابة صحيحة! أحسنتِ.";
            score++;
        } else {
            feedbackElement.textContent = "إجابة غير صحيحة، حاولي مرة أخرى في السؤال القادم.";
        }

        checkButton.hidden = true;
        nextButton.hidden = false;
        scoreElement.textContent = "درجتك الحالية: " + score;
    });

    nextButton.addEventListener("click", function() {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            questionElement.textContent = "انتهى الاختبار!";
            optionsElement.innerHTML = "";
            feedbackElement.textContent =
                "أحسنتِ! نتيجتك النهائية: " + score + " من " + questions.length;
            nextButton.hidden = true;
            checkButton.hidden = true;
        }
    });

    showQuestion();
}
function showWord(word) {
    const result = document.getElementById("word-result");

    const images = {
        "مرحبا": "marhaba.jpg",
        "شكرا": "shukran.jpg",
        "من فضلك": "min-fadlik.jpg",
        "صباح الخير": "sabah-alkhair.jpg",
        "كيف حالك": "kayf-halak.jpg",
        "احبك": "uhibbuk.jpg"
    };

    result.innerHTML =
        "<h3>إشارة: " + word + "</h3>" +
        "<div class='sign-image'>" +
        "<img src='word-images/" + images[word] + "' alt='إشارة " + word + "'>" +
        "</div>";
}
function searchWords() {
    const searchValue = document.getElementById("wordSearch").value.trim();
    const cards = document.querySelectorAll(".word-card");

    cards.forEach(function(card) {
        const word = card.querySelector("h3").textContent;
        
        if (word.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}