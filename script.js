document.addEventListener("DOMContentLoaded", function () {

    // ❤️ FLOATING HEARTS
    function createHearts(amount) {
        for (let i = 0; i < amount; i++) {
            const heart = document.createElement("div");
            heart.innerHTML = ["❤️", "💗", "💕", "💖", "💘"][
                Math.floor(Math.random() * 5)
            ];

            heart.style.position = "fixed";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.bottom = "-30px";
            heart.style.fontSize = (18 + Math.random() * 22) + "px";
            heart.style.pointerEvents = "none";
            heart.style.zIndex = "9999";
            heart.style.transition = "transform 3s ease, opacity 3s ease";

            document.body.appendChild(heart);

            requestAnimationFrame(() => {
                heart.style.transform =
                    `translateY(-${window.innerHeight + 100}px) rotate(360deg)`;
                heart.style.opacity = "0";
            });

            setTimeout(() => heart.remove(), 3100);
        }
    }


    // 💖 SURPRISE BUTTON
    const surpriseButton = document.getElementById("surpriseButton");
    const surpriseMessage = document.getElementById("surpriseMessage");

    if (surpriseButton && surpriseMessage) {
        surpriseButton.addEventListener("click", function () {
            surpriseMessage.innerText =
                "Surpriseee! You are my favourite person, my happiness, and my forever No.1! 🥹❤️";

            createHearts(20);
        });
    }


    // 💗 100 UNIQUE REASONS
    const reasons = [
        "Your beautiful smile 😊",
        "Your adorable laugh 😂",
        "The way you make me happy 🥹",
        "Your kind heart ❤️",
        "Your cute little attitude 😜",
        "The way you care for me 🤗",
        "Your beautiful eyes 👀",
        "The way you say my name 💕",
        "Your silly jokes 🤣",
        "Because you are simply YOU 🌷",
        "Your lovely voice 🎶",
        "The way you make ordinary days special ✨",
        "Your random messages 💌",
        "Your sleepy face 😴",
        "Your sweet personality 🍬",
        "The way you make me smile 😊",
        "Your little surprises 🎁",
        "Your honesty 💎",
        "Your warm hugs 🫂",
        "The way you understand me 💗",
        "Your beautiful soul 🦋",
        "Your cute expressions 🥰",
        "The way you tease me 😝",
        "Your endless charm 🌹",
        "Your confidence 👑",
        "The way you brighten my day ☀️",
        "Your thoughtful words 💬",
        "Your patience with me 🫶",
        "Your lovely imagination 🌈",
        "The way you make me feel special 💞",
        "Your cute mood swings 😂",
        "Your beautiful dreams 🌙",
        "Your sweet good morning texts 🌻",
        "Your adorable goodnight messages 🌃",
        "The way you listen to me 👂",
        "Your playful nature 🎈",
        "Your caring hugs 🤍",
        "Your little habits 🧸",
        "Your magical smile ✨",
        "The way you make me laugh 🤭",
        "Your courage 🦁",
        "Your determination 💪",
        "Your creativity 🎨",
        "Your lovely kindness 🌸",
        "Your sweet compliments 💝",
        "Your unique style 👗",
        "The way you make time for me ⏰",
        "Your beautiful energy ⚡",
        "Your cute reactions 😍",
        "The way you make my heart race 💓",
        "Your loyalty 🤝",
        "Your gentle heart 🕊️",
        "Your funny side 🤪",
        "The way you never stop being adorable 🐻",
        "Your beautiful thoughts 💭",
        "Your little voice notes 🎧",
        "The way you make me feel loved 💘",
        "Your wonderful personality 🌺",
        "Your sweet nature 🍓",
        "The way you inspire me 🌟",
        "Your lovely presence 🦢",
        "Your beautiful dreams for the future 🌠",
        "The way you forgive me 🥺",
        "Your special way of showing love 💌",
        "Your cute stubbornness 😤",
        "Your warm heart 🔥",
        "The way you make distance feel smaller 🌍",
        "Your beautiful smile in my imagination 💗",
        "Your little achievements 🏆",
        "The way you make me proud 🎖️",
        "Your funny little stories 📖",
        "Your sweet way of caring 🌷",
        "The way you make life exciting 🎉",
        "Your adorable reactions to surprises 🎀",
        "Your beautiful laughter in my memories 🎵",
        "The way you make me feel safe 🏡",
        "Your lovely dreams and hopes 🌙",
        "Your special place in my heart ❤️",
        "Your cute way of getting angry 😡",
        "The way you make every moment count ⏳",
        "Your beautiful simplicity 🌼",
        "Your lovely little messages 📱",
        "The way you never stop being special 💎",
        "Your wonderful heart of gold 🥇",
        "The happiness you bring into my life 🌞",
        "Your adorable way of saying I love you 💕",
        "The way you make me believe in forever ♾️",
        "Your beautiful spirit 🦋",
        "Your sweet presence in my life 🌹",
        "The way you turn bad days into better ones 🌈",
        "Your amazing little personality 💫",
        "The way you make my world brighter 🌟",
        "Your precious smile that I never get tired of 😊",
        "Your love that means everything to me 💖",
        "The memories we are creating together 📸",
        "The future I dream of with you 🏡",
        "Because you are my favourite hello 👋",
        "Because you are my sweetest happiness 🍭",
        "Because my heart chooses you every day 💓",
        "Because you're MY NO.1 👑❤️"
    ];

    let currentReason = 0;

    const reasonNumber = document.getElementById("reasonNumber");
    const reasonText = document.getElementById("reasonText");
    const reasonButton = document.getElementById("reasonButton");

    if (reasonButton && reasonNumber && reasonText) {
        reasonButton.addEventListener("click", function () {
            if (currentReason < reasons.length) {
                reasonNumber.innerText = currentReason + 1;
                reasonText.innerText = reasons[currentReason];

                reasonText.classList.remove("active");
                void reasonText.offsetWidth;
                reasonText.classList.add("active");

                createHearts(12);

                currentReason++;

                reasonButton.innerText =
                    currentReason === reasons.length
                        ? "You've seen all 100 reasons! ❤️"
                        : "Show Me Another Reason 💗";
            } else {
                reasonText.innerText =
                    "And I could write a million more reasons. I LOVE YOU! ❤️";
                createHearts(20);
            }
        });
    }


    // 💌 LOVE LETTER
    const envelope = document.getElementById("envelope");
    const letterButton = document.getElementById("letterButton");
    const letterHint = document.getElementById("letterHint");

    if (envelope && letterButton) {
        letterButton.addEventListener("click", function () {
            envelope.classList.toggle("open");

            if (envelope.classList.contains("open")) {
                letterButton.innerText = "Close My Love Letter 💌";

                if (letterHint) {
                    letterHint.innerText = "Sending you a thousand kisses! 💋";
                }

                createHearts(15);
            } else {
                letterButton.innerText = "Open My Love Letter 💌";

                if (letterHint) {
                    letterHint.innerText = "A little letter, just for you ❤️";
                }
            }
        });
    }


    // 🌸 LOVE GARDEN
    const bloomButton = document.getElementById("bloomButton");
    const gardenMessage = document.getElementById("gardenMessage");

    const gardenMessages = [
        "Every flower here reminds me of you. ❤️",
        "If I could, I'd give you a garden full of happiness. 🌸",
        "You make my world bloom. 🦋",
        "My favourite flower will always be YOU. 🌹",
        "May your smile bloom forever. 🌷",
        "This little garden is as special as you. 🥹",
        "You are the prettiest part of my universe. 💗"
    ];

    let gardenIndex = 0;

    if (bloomButton && gardenMessage) {
        bloomButton.addEventListener("click", function () {
            gardenIndex = (gardenIndex + 1) % gardenMessages.length;

            gardenMessage.innerText = gardenMessages[gardenIndex];
            bloomButton.innerText = "Bloom Again, My Love 🌺";

            createHearts(20);
        });
    }


    // ⏳ LIVE LOVE COUNTER — 11 MARCH 2026
    const loveStartDate = new Date(2026, 2, 11, 0, 0, 0);

    function updateLoveCounter() {
        const daysElement = document.getElementById("days");
        const hoursElement = document.getElementById("hours");
        const minutesElement = document.getElementById("minutes");
        const secondsElement = document.getElementById("seconds");

        if (!daysElement || !hoursElement ||
            !minutesElement || !secondsElement) return;

        let difference = Math.max(0, new Date() - loveStartDate);
        const totalSeconds = Math.floor(difference / 1000);

        daysElement.innerText = Math.floor(totalSeconds / 86400);
        hoursElement.innerText = Math.floor((totalSeconds % 86400) / 3600);
        minutesElement.innerText = Math.floor((totalSeconds % 3600) / 60);
        secondsElement.innerText = totalSeconds % 60;
    }

    updateLoveCounter();
    setInterval(updateLoveCounter, 1000);


    // 💌 SECRET LOVE QUIZ
    const loveQuiz = [
        {
            question: "Who is the luckiest person in this universe? 🥹",
            answers: ["Me 😎", "You ❤️", "Both of us 💗"],
            correct: 2
        },
        {
            question: "What is my favourite thing about you? 😍",
            answers: ["Your smile 😊", "Your cute attitude 😜", "Everything about you ❤️"],
            correct: 2
        },
        {
            question: "What is our favourite destination? 🌍",
            answers: ["The moon 🌙", "Anywhere together 💑", "Paris 🗼"],
            correct: 1
        },
        {
            question: "How long am I planning to love you? 💍",
            answers: ["A few years", "Forever ♾️", "Until tomorrow 😂"],
            correct: 1
        },
        {
            question: "Who is MY NO.1? 👑",
            answers: ["A random person", "My favourite girl — YOU! ❤️", "Nobody"],
            correct: 1
        }
    ];

    let quizIndex = 0;
    let quizScore = 0;
    let quizStarted = false;
    let quizQuestionAnswered = false;

    const quizQuestion = document.getElementById("quizQuestion");
    const quizAnswers = document.getElementById("quizAnswers");
    const quizFeedback = document.getElementById("quizFeedback");
    const nextQuestionButton = document.getElementById("nextQuestionButton");
    const quizResult = document.getElementById("quizResult");

    function showQuizQuestion() {
        const current = loveQuiz[quizIndex];

        quizQuestion.style.display = "block";
        quizAnswers.style.display = "flex";
        quizFeedback.style.display = "block";
        quizResult.style.display = "none";

        quizQuestion.innerText = current.question;
        quizAnswers.innerHTML = "";
        quizFeedback.innerText = "";

        quizQuestionAnswered = false;

        nextQuestionButton.innerText = "Choose Your Answer 💌";

        current.answers.forEach((answer, index) => {
            const answerButton = document.createElement("button");

            answerButton.innerText = answer;

            answerButton.addEventListener("click", function () {
                if (quizQuestionAnswered) return;

                if (index === current.correct) {
                    quizQuestionAnswered = true;
                    quizScore++;

                    quizFeedback.innerText =
                        "YAYYYY! THAT'S MY GIRLLLL! 🥹❤️";

                    answerButton.classList.add("selected-answer");

                    Array.from(quizAnswers.children).forEach(button => {
                        button.disabled = true;
                    });

                    nextQuestionButton.innerText =
                        quizIndex === loveQuiz.length - 1
                            ? "See My Surprise 💗"
                            : "Next Question ❤️";

                } else {
                    quizFeedback.innerHTML = `
                        <div class="angry-emoji">😡</div>
                        <strong>HEY YOUUU! WRONG ANSWER! 😤</strong><br>
                        NOW SELECT THE RIGHT ONE! 😂❤️
                        <br><br>
                        <strong>THE CORRECT ANSWER IS:</strong><br>
                        ${current.answers[current.correct]}
                    `;

                    answerButton.classList.add("wrong-answer");

                    setTimeout(() => {
                        answerButton.classList.remove("wrong-answer");
                    }, 500);

                    createHearts(3);
                }
            });

            quizAnswers.appendChild(answerButton);
        });
    }


    if (nextQuestionButton && quizQuestion &&
        quizAnswers && quizFeedback && quizResult) {

        nextQuestionButton.addEventListener("click", function () {

            // Start the quiz
            if (!quizStarted) {
                quizStarted = true;
                quizIndex = 0;
                quizScore = 0;

                showQuizQuestion();
                return;
            }

            // Do not continue until the correct answer is selected
            if (!quizQuestionAnswered) return;

            // Move to the next question
            if (quizIndex < loveQuiz.length - 1) {
                quizIndex++;
                showQuizQuestion();
                return;
            }

            // Show final result
            quizQuestion.style.display = "none";
            quizAnswers.style.display = "none";
            quizFeedback.style.display = "none";
            nextQuestionButton.style.display = "none";
            quizResult.style.display = "block";

            quizResult.querySelector("p").innerText =
                `You got ${quizScore} out of ${loveQuiz.length} correct! But you'll always be my No.1. ❤️`;

            createHearts(30);
        });
    }

});
