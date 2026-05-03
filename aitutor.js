const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// ==========================================
// BACKEND: Mock Database (Simulating AI Knowledge)
// ==========================================
const aiKnowledgeBase = {
    "Mathematics": [
        { question: "What is 10 + 5?", options: ["12", "15", "20"], correctAnswer: "15" },
        { question: "Which shape has 3 sides?", options: ["Square", "Circle", "Triangle"], correctAnswer: "Triangle" },
        { question: "If you have 8 apples and eat 2, how many are left?", options: ["6", "5", "4"], correctAnswer: "6" },
        { question: "What is 2 x 3?", options: ["5", "6", "8"], correctAnswer: "6" },
        { question: "Which number is the biggest?", options: ["45", "72", "68"], correctAnswer: "72" }
    ],
    "English": [
        { question: "Choose the correct spelling:", options: ["Beter", "Better", "Betar"], correctAnswer: "Better" },
        { question: "What is the opposite of 'Hot'?", options: ["Warm", "Cold", "Sun"], correctAnswer: "Cold" },
        { question: "Which word rhymes with 'Cat'?", options: ["Dog", "Hat", "Car"], correctAnswer: "Hat" },
        { question: "An apple is ___ fruit.", options: ["a", "an", "the"], correctAnswer: "an" },
        { question: "Which is a naming word (Noun)?", options: ["Run", "Jump", "Table"], correctAnswer: "Table" }
    ],
    "EVS (Environment)": [
        { question: "Which animal lives in water?", options: ["Lion", "Fish", "Bird"], correctAnswer: "Fish" },
        { question: "What do plants need to grow?", options: ["Milk", "Sunlight", "Juice"], correctAnswer: "Sunlight" },
        { question: "Which is a domestic animal?", options: ["Tiger", "Cow", "Bear"], correctAnswer: "Cow" },
        { question: "We get wool from which animal?", options: ["Sheep", "Dog", "Horse"], correctAnswer: "Sheep" },
        { question: "What part of the plant is in the soil?", options: ["Leaf", "Flower", "Roots"], correctAnswer: "Roots" }
    ],
    "General Knowledge": [
        { question: "How many days are in a week?", options: ["5", "6", "7"], correctAnswer: "7" },
        { question: "What color is the sky on a sunny day?", options: ["Green", "Blue", "Red"], correctAnswer: "Blue" },
        { question: "Which is the fastest land animal?", options: ["Cheetah", "Elephant", "Turtle"], correctAnswer: "Cheetah" },
        { question: "What do bees make?", options: ["Milk", "Honey", "Water"], correctAnswer: "Honey" },
        { question: "Which festival is known as the festival of lights?", options: ["Holi", "Diwali", "Eid"], correctAnswer: "Diwali" }
    ],
    "Basic Moral Science": [
        { question: "If you break a toy, what should you say?", options: ["I didn't do it", "Sorry", "Thank you"], correctAnswer: "Sorry" },
        { question: "When someone gives you a gift, you say:", options: ["Please", "Hello", "Thank you"], correctAnswer: "Thank you" },
        { question: "Is it good to share your toys?", options: ["Yes", "No", "Sometimes"], correctAnswer: "Yes" },
        { question: "What should you do when you see elders?", options: ["Ignore them", "Greet them", "Run away"], correctAnswer: "Greet them" },
        { question: "If you find a lost wallet, you should:", options: ["Keep it", "Give it to an adult/police", "Throw it"], correctAnswer: "Give it to an adult/police" }
    ],
    "Solar System": [
        { question: "What is the name of our planet?", options: ["Mars", "Earth", "Venus"], correctAnswer: "Earth" },
        { question: "Which is the biggest planet?", options: ["Earth", "Jupiter", "Saturn"], correctAnswer: "Jupiter" },
        { question: "What gives us light during the day?", options: ["Moon", "Sun", "Stars"], correctAnswer: "Sun" },
        { question: "How many planets are in our Solar System?", options: ["7", "8", "9"], correctAnswer: "8" },
        { question: "Which planet is known as the Red Planet?", options: ["Mars", "Venus", "Neptune"], correctAnswer: "Mars" }
    ],
    "Healthy Lifestyle": [
        { question: "How many times should we brush our teeth?", options: ["Once a week", "Twice a day", "Never"], correctAnswer: "Twice a day" },
        { question: "Which food is healthy?", options: ["Apple", "Candy", "Chips"], correctAnswer: "Apple" },
        { question: "What should we do before eating?", options: ["Play", "Wash hands", "Sleep"], correctAnswer: "Wash hands" },
        { question: "How many glasses of water should you drink daily?", options: ["1", "3", "8 or more"], correctAnswer: "8 or more" },
        { question: "Is it important to exercise/play outside?", options: ["Yes", "No", "Only on Sundays"], correctAnswer: "Yes" }
    ],
    "Money Skills": [
        { question: "If a pencil costs 5₹ and you give 10₹, how much change do you get?", options: ["2₹", "5₹", "10₹"], correctAnswer: "5₹" },
        { question: "What do we use to buy things from a shop?", options: ["Leaves", "Money", "Stones"], correctAnswer: "Money" },
        { question: "Which is more: 50₹ or 100₹?", options: ["50₹", "100₹", "They are same"], correctAnswer: "100₹" },
        { question: "If you save 10₹ every day for 3 days, how much do you have?", options: ["20₹", "30₹", "40₹"], correctAnswer: "30₹" },
        { question: "Where should we keep our saved money safe?", options: ["Piggy bank", "On the road", "In the trash"], correctAnswer: "Piggy bank" }
    ]
};

// ==========================================
// BACKEND: APIs
// ==========================================
app.post('/api/generate-explanation', (req, res) => {
    const { selectedAnswer, correctAnswer } = req.body;
    const isCorrect = selectedAnswer === correctAnswer;

    let responseText = isCorrect 
        ? ["Great job! 🌟", "You are so smart! 🎈", "Spot on! 🏆", "Perfect answer! 🎯"][Math.floor(Math.random() * 4)]
        : `Oops! Let’s try again. The correct answer is ${correctAnswer}.`;
    
    setTimeout(() => res.json({ explanation: responseText }), 600);
});

app.post('/api/generate-questions', (req, res) => {
    const { subject } = req.body;
    // Simulate AI generation delay, returning the subject's array
    const questions = aiKnowledgeBase[subject] || [];
    setTimeout(() => res.json({ questions }), 1200);
});

// ==========================================
// FRONTEND: React App
// ==========================================
const htmlTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Tutor Dashboard</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/babel-standalone@6/babel.min.js"></script>
    <script src="https://unpkg.com/framer-motion@10.12.16/dist/framer-motion.js"></script>
</head>
<body class="bg-indigo-50 font-sans">
    <div id="root"></div>

    <script type="text/babel">
        const { useState, useEffect } = React;
        const { motion } = window.Motion;

        const subjectIcons = {
            "Mathematics": "🧮", "English": "📖", "EVS (Environment)": "🌿", 
            "General Knowledge": "🌍", "Basic Moral Science": "🤝", 
            "Solar System": "🪐", "Healthy Lifestyle": "🍎", "Money Skills": "💰"
        };

        const Avatar = ({ message }) => {
            useEffect(() => {
                if (message && window.speechSynthesis) {
                    const speech = new SpeechSynthesisUtterance(message);
                    speech.rate = 0.85; 
                    speech.pitch = 1.2; 
                    window.speechSynthesis.speak(speech);
                }
            }, [message]);

            return (
                <div className="flex flex-col items-center">
                    <div className="bg-white p-4 rounded-3xl shadow-lg mb-4 relative border-2 border-blue-200 w-48 text-center min-h-[80px] flex items-center justify-center">
                        <p className="text-md font-bold text-gray-700">{message || "Let's learn together!"}</p>
                        <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-t-white border-l-transparent border-r-transparent"></div>
                    </div>
                    <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} className="text-8xl drop-shadow-2xl">
                        👩‍🏫
                    </motion.div>
                </div>
            );
        };

        const App = () => {
            const [view, setView] = useState('menu'); 
            const [activeSubject, setActiveSubject] = useState(null);
            const [activeQuestions, setActiveQuestions] = useState([]);
            const [currentIndex, setCurrentIndex] = useState(0);
            const [selectedOption, setSelectedOption] = useState(null);
            const [explanation, setExplanation] = useState("");
            const [coins, setCoins] = useState(0);
            const [isLoading, setIsLoading] = useState(false);

            const startQuiz = async (subject) => {
                setIsLoading(true);
                setActiveSubject(subject);
                setView('menu'); 
                
                try {
                    const response = await fetch('/api/generate-questions', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ subject: subject })
                    });
                    
                    const data = await response.json();
                    setActiveQuestions(data.questions);
                    setCurrentIndex(0);
                    setSelectedOption(null);
                    setExplanation("I made some brand new questions for you. Let's go!");
                    setView('quiz');
                } catch (err) {
                    alert("Failed to load questions!");
                } finally {
                    setIsLoading(false);
                }
            };

            const handleSelect = async (option) => {
                if (selectedOption) return; 
                
                const questionData = activeQuestions[currentIndex];
                setSelectedOption(option);
                const isCorrect = option === questionData.correctAnswer;
                
                if (isCorrect) setCoins(c => c + 10);
                setExplanation("Thinking...");

                try {
                    const response = await fetch('/api/generate-explanation', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            selectedAnswer: option,
                            correctAnswer: questionData.correctAnswer
                        })
                    });
                    const data = await response.json();
                    setExplanation(data.explanation);
                } catch (err) {
                    setExplanation("Uh oh, my brain glitched! Try again.");
                }
            };

            const handleNext = () => {
                if (currentIndex < activeQuestions.length - 1) {
                    setCurrentIndex(curr => curr + 1);
                    setSelectedOption(null);
                    setExplanation("");
                } else {
                    setView('result');
                    setExplanation("Wow! You finished all the questions!");
                }
            };

            if (view === 'menu') {
                return (
                    <div className="min-h-screen p-8 max-w-6xl mx-auto">
                        <div className="flex justify-between items-center mb-12 bg-white p-6 rounded-full shadow-md border-2 border-indigo-100">
                            <h1 className="text-4xl font-black text-indigo-600 tracking-wide">🧠 My Learning Dashboard</h1>
                            <span className="text-4xl font-bold text-yellow-500">🪙 {coins}</span>
                        </div>
                        
                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center mt-32">
                                <span className="text-8xl animate-spin mb-8 inline-block">⚙️</span>
                                <h2 className="text-3xl font-bold text-indigo-600 animate-pulse">
                                    Generating brand new {activeSubject} questions...
                                </h2>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                {Object.keys(subjectIcons).map((subject, idx) => (
                                    <motion.button 
                                        key={idx}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => startQuiz(subject)}
                                        className="bg-white p-8 rounded-3xl shadow-xl border-b-8 border-indigo-200 flex flex-col items-center justify-center gap-4 hover:border-indigo-400 hover:bg-indigo-50 transition-all"
                                    >
                                        <span className="text-6xl">{subjectIcons[subject]}</span>
                                        <h2 className="text-2xl font-bold text-gray-800 text-center leading-tight">{subject}</h2>
                                    </motion.button>
                                ))}
                            </div>
                        )}
                    </div>
                );
            }

            if (view === 'result') {
                return (
                    <div className="flex flex-col items-center justify-center min-h-screen p-6">
                        <div className="bg-white p-12 rounded-3xl shadow-2xl text-center border-4 border-yellow-400 max-w-2xl w-full">
                            <span className="text-8xl mb-6 block">🏆</span>
                            <h1 className="text-5xl font-black text-indigo-600 mb-6">Subject Complete!</h1>
                            <p className="text-3xl font-bold text-gray-700 mb-12">You have {coins} coins! 🪙</p>
                            <button 
                                onClick={() => { setView('menu'); setExplanation(""); }} 
                                className="px-10 py-5 bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-2xl rounded-full shadow-lg border-b-4 border-indigo-700 active:translate-y-1 active:border-b-0"
                            >
                                Back to Menu ⬅️
                            </button>
                        </div>
                    </div>
                );
            }

            const questionData = activeQuestions[currentIndex];
            if (!questionData) return null; // Safety check

            return (
                <div className="flex flex-col items-center justify-center min-h-screen p-6">
                    <div className="w-full max-w-4xl flex justify-between items-center mb-8 bg-white p-4 rounded-full shadow-md border-2 border-indigo-100">
                        <button onClick={() => setView('menu')} className="bg-gray-200 hover:bg-gray-300 px-6 py-2 rounded-full font-bold text-gray-700">⬅️ Menu</button>
                        <span className="text-2xl font-bold text-purple-600">{subjectIcons[activeSubject]} {activeSubject}</span>
                        <span className="text-xl font-bold text-gray-400">Q {currentIndex + 1} of {activeQuestions.length}</span>
                        <span className="text-3xl font-bold text-yellow-500">🪙 {coins}</span>
                    </div>

                    <div className="flex flex-row items-end gap-8 w-full max-w-5xl">
                        <div className="w-1/4 pb-8"><Avatar message={explanation} /></div>

                        <div className="w-3/4 bg-white p-10 rounded-3xl shadow-2xl border-4 border-indigo-100 min-h-[450px] flex flex-col justify-between">
                            <h2 className="text-4xl font-extrabold text-gray-800 mb-10 text-center leading-tight">
                                {questionData.question}
                            </h2>

                            <div className="space-y-4 mb-8">
                                {questionData.options.map((option, index) => {
                                    const isSelected = selectedOption === option;
                                    const isThisCorrect = option === questionData.correctAnswer;
                                    
                                    let btnClass = "bg-indigo-50 text-indigo-900 border-indigo-200 hover:bg-indigo-100";
                                    let animateProps = { scale: 1 };

                                    if (selectedOption) {
                                        if (isThisCorrect) {
                                            btnClass = "bg-green-400 text-white border-green-500 shadow-green-200 shadow-lg";
                                            if (isSelected) animateProps = { scale: [1, 1.05, 1] }; 
                                        } else if (isSelected) {
                                            btnClass = "bg-red-400 text-white border-red-500 shadow-red-200 shadow-lg";
                                            animateProps = { x: [-10, 10, -10, 10, 0] }; 
                                        } else {
                                            btnClass = "bg-gray-50 text-gray-300 opacity-50";
                                        }
                                    }

                                    return (
                                        <motion.button
                                            key={index}
                                            onClick={() => handleSelect(option)}
                                            animate={animateProps}
                                            transition={{ duration: 0.4 }}
                                            className={"w-full py-5 text-3xl font-bold rounded-2xl border-b-4 transition-colors " + btnClass}
                                        >
                                            {option}
                                        </motion.button>
                                    );
                                })}
                            </div>

                            <div className="h-16 flex justify-center">
                                {selectedOption && (
                                    <button onClick={handleNext} className="w-full max-w-md py-4 bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-black text-2xl rounded-full shadow-lg border-b-4 border-yellow-600 active:translate-y-1 active:border-b-0 animate-bounce">
                                        Next Question ➡️
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            );
        };

        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(<App />);
    </script>
</body>
</html>
`;

app.use((req, res) => res.send(htmlTemplate));

app.listen(PORT, () => {
    console.log(`🚀 App running on http://localhost:${PORT}`);
});