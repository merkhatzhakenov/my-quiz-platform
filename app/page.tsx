"use client";
import React, { useState, useEffect } from 'react';

export default function UltimatePlatform() {
  const [mode, setMode] = useState('menu'); 
  const [quizQuestions, setQuizQuestions] = useState([
    { text: "Қазақстанның астанасы қай қала?", options: ["Алматы", "Астана", "Шымкент", "Атырау"], correct: "Астана" }
  ]);
  const [anagramWords, setAnagramWords] = useState([
    { word: "АБАЙ", hint: "Ұлы ақын, философ" }
  ]);
  
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(15);

  // Сақтау жүйесі
  useEffect(() => {
    const q = localStorage.getItem('quiz_v3');
    const a = localStorage.getItem('anagram_v3');
    if (q) setQuizQuestions(JSON.parse(q));
    if (a) setAnagramWords(JSON.parse(a));
  }, []);

  useEffect(() => {
    localStorage.setItem('quiz_v3', JSON.stringify(quizQuestions));
    localStorage.setItem('anagram_v3', JSON.stringify(anagramWords));
  }, [quizQuestions, anagramWords]);

  // Викторина Таймері
  useEffect(() => {
    if (mode === 'quiz-game' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && mode === 'quiz-game') {
      handleNextQuiz();
    }
  }, [timeLeft, mode]);

  const handleNextQuiz = () => {
    if (currentIdx + 1 < quizQuestions.length) {
      setCurrentIdx(currentIdx + 1);
      setTimeLeft(15);
    } else {
      setMode('menu');
      alert("Ойын аяқталды! Жалпы ұпай: " + score);
    }
  };

  // --- БАСТЫ МӘЗІР ---
  if (mode === 'menu') {
    return (
      <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center p-6 text-white font-sans">
        <h1 className="text-6xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">BILIM HUB</h1>
        <p className="text-slate-400 mb-12 text-xl">Ойын режимін таңдаңыз:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
          <button onClick={() => setMode('quiz-builder')} className="bg-white p-8 rounded-[2.5rem] shadow-2xl hover:scale-105 transition-all text-left">
            <span className="text-5xl block mb-4">❓</span>
            <h3 className="text-2xl font-black text-slate-800 uppercase">Викторина</h3>
            <p className="text-slate-500 italic">4 нұсқалы классикалық тест</p>
          </button>
          <button onClick={() => setMode('anagram-builder')} className="bg-white p-8 rounded-[2.5rem] shadow-2xl hover:scale-105 transition-all text-left border-b-8 border-emerald-500">
            <span className="text-5xl block mb-4">🔡</span>
            <h3 className="text-2xl font-black text-slate-800 uppercase">Сөзді тап</h3>
            <p className="text-slate-500 italic">Араласқан әріптерден сөз құрау</p>
          </button>
        </div>
      </div>
    );
  }

  // --- ВИКТОРИНА ОЙЫНЫ ---
  if (mode === 'quiz-game') {
    const q = quizQuestions[currentIdx];
    return (
      <div className="min-h-screen bg-indigo-950 flex flex-col items-center justify-center p-6 text-white">
        <div className="w-full max-w-4xl flex justify-between mb-8">
          <div className="bg-red-500 px-6 py-2 rounded-xl font-bold">⏱️ {timeLeft}</div>
          <div className="bg-blue-600 px-6 py-2 rounded-xl font-bold">ҰПАЙ: {score}</div>
        </div>
        <div className="bg-white text-slate-800 p-12 rounded-[3rem] w-full max-w-3xl text-center shadow-2xl mb-8">
          <h2 className="text-4xl font-black">{q.text}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl">
          {q.options.map((opt, i) => (
            <button key={i} onClick={() => {
              if(opt === q.correct) setScore(score + 100);
              handleNextQuiz();
            }} className="bg-blue-600 p-6 rounded-2xl text-xl font-bold hover:bg-blue-500 transition-all active:scale-95">{opt}</button>
          ))}
        </div>
      </div>
    );
  }

  // --- ВИКТОРИНА ҚҰРАСТЫРУШЫ (ҚАЛПЫНА КЕЛТІРІЛГЕН) ---
  if (mode === 'quiz-builder') {
    return (
      <div className="min-h-screen bg-slate-50 p-8">
        <div className="max-w-4xl mx-auto">
          <button onClick={() => setMode('menu')} className="mb-6 text-blue-600 font-bold">⬅️ Мәзірге қайту</button>
          <div className="flex justify-between items-center mb-10">
            <h1 className="text-4xl font-black text-slate-800 tracking-tighter">ВИКТОРИНА ҚҰРАСТЫРУШЫ</h1>
            <button onClick={() => {setMode('quiz-game'); setCurrentIdx(0); setScore(0); setTimeLeft(15);}} className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold">ОЙЫНДЫ БАСТАУ</button>
          </div>
          {quizQuestions.map((q, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border mb-6 relative">
              <button onClick={() => setQuizQuestions(quizQuestions.filter((_, i) => i !== index))} className="absolute top-4 right-4 text-red-500 font-bold">Өшіру 🗑️</button>
              <input type="text" placeholder="Сұрақ..." className="w-full p-4 bg-slate-50 rounded-xl mb-4 text-xl font-bold outline-none border focus:border-blue-400" value={q.text} onChange={(e) => {
                const newQ = [...quizQuestions]; newQ[index].text = e.target.value; setQuizQuestions(newQ);
              }} />
              <div className="grid grid-cols-2 gap-3 mb-4">
                {q.options.map((opt, i) => (
                  <input key={i} placeholder={`Нұсқа ${i+1}`} className="p-3 border rounded-lg" value={opt} onChange={(e) => {
                    const newQ = [...quizQuestions]; newQ[index].options[i] = e.target.value; setQuizQuestions(newQ);
                  }} />
                ))}
              </div>
              <input placeholder="Дұрыс жауап" className="w-full p-3 bg-green-50 border border-green-200 rounded-lg font-bold text-green-700" value={q.correct} onChange={(e) => {
                const newQ = [...quizQuestions]; newQ[index].correct = e.target.value; setQuizQuestions(newQ);
              }} />
            </div>
          ))}
          <button onClick={() => setQuizQuestions([...quizQuestions, {text:"", options:["","","",""], correct:""}])} className="w-full p-6 border-4 border-dashed rounded-3xl text-slate-400 font-bold hover:bg-white">+ ЖАҢА СҰРАҚ ҚОСУ</button>
        </div>
      </div>
    );
  }

  // --- АНАГРАММА ҚҰРАСТЫРУШЫ ---
  if (mode === 'anagram-builder') {
    return (
      <div className="min-h-screen bg-slate-50 p-8">
        <div className="max-w-4xl mx-auto">
          <button onClick={() => setMode('menu')} className="mb-6 font-bold text-emerald-600">⬅️ Мәзірге қайту</button>
          <div className="flex justify-between items-center mb-10">
            <h1 className="text-4xl font-black text-slate-800 uppercase">Сөздерді қосу</h1>
            <button onClick={() => {setMode('anagram-game'); setCurrentIdx(0); setScore(0);}} className="bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold">ОЙЫНДЫ БАСТАУ</button>
          </div>
          {anagramWords.map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border mb-6 relative">
              <button onClick={() => setAnagramWords(anagramWords.filter((_, i) => i !== index))} className="absolute top-4 right-4 text-red-400">Өшіру 🗑️</button>
              <input type="text" placeholder="Жасырын сөз (Мысалы: КІТАП)" className="w-full p-4 bg-slate-50 rounded-xl mb-4 text-xl font-bold uppercase" value={item.word} onChange={(e) => {
                const newA = [...anagramWords]; newA[index].word = e.target.value; setAnagramWords(newA);
              }} />
              <input type="text" placeholder="Көмекші сөз..." className="w-full p-3 border rounded-xl italic" value={item.hint} onChange={(e) => {
                const newA = [...anagramWords]; newA[index].hint = e.target.value; setAnagramWords(newA);
              }} />
            </div>
          ))}
          <button onClick={() => setAnagramWords([...anagramWords, {word: "", hint: ""}])} className="w-full p-6 border-4 border-dashed rounded-3xl text-slate-400 font-bold hover:bg-white">+ ЖАҢА СӨЗ ҚОСУ</button>
        </div>
      </div>
    );
  }

  // --- АНАГРАММА ОЙЫНЫ ---
  if (mode === 'anagram-game') {
    const current = anagramWords[currentIdx];
    const scrambled = current.word.split('').sort(() => 0.5 - Math.random()).join(' ');
    return (
      <div className="min-h-screen bg-emerald-900 flex flex-col items-center justify-center p-6 text-white text-center">
        <div className="bg-white/10 p-12 rounded-[3rem] border-2 border-white/20 mb-8 w-full max-w-2xl">
          <p className="text-emerald-300 font-bold mb-4 uppercase tracking-widest">Әріптерді дұрыс жинаңыз:</p>
          <h2 className="text-6xl font-black mb-6 tracking-widest">{scrambled}</h2>
          <div className="bg-white/10 p-4 rounded-2xl italic text-xl">Көмек: {current.hint}</div>
        </div>
        <input autoFocus className="bg-white text-emerald-900 p-6 rounded-3xl text-4xl font-black text-center w-full max-w-xl outline-none uppercase shadow-2xl" value={userInput} onChange={(e) => setUserInput(e.target.value)} onKeyDown={(e) => {
          if(e.key === 'Enter') {
            if(userInput.toUpperCase() === current.word.toUpperCase()) {
              setScore(score + 150);
              if(currentIdx + 1 < anagramWords.length) { setCurrentIdx(currentIdx + 1); setUserInput(""); }
              else { setMode('menu'); alert("Керемет! Барлық сөзді таптыңыз!"); }
            } else { alert("Қате! Қайта көріңіз"); }
          }
        }} placeholder="Сөзді жазыңыз..." />
      </div>
    );
  }
}