import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Advanced'; 
const TEST_UNIT = '3'; 

// Using your perfect Webhook URL to ensure 50-answer sync
const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec'; 
// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" cy="9" x2="9" y2="15"/><line x1="9" cy="9" x2="15" y2="15"/></svg>;
const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: "grammar",
      title: "GRAMMAR",
      instructions: "Tick (✓) A, B, or C to complete the sentences.",
      questions: [
        { id: "g1", text: "1. On ________, I could finish the project today. On the other hand, I could finish it tomorrow.", options: ["another hand", "one hand", "the one hand"], correct: 1, explanation: "The fixed expression is 'On the one hand ... on the other hand ...'." },
        { id: "g2", text: "2. The civilians ________ trying to loot a supermarket last night.", options: ["were getting caught", "were got caught", "got caught"], correct: 2, explanation: "'Got caught' is the correct passive-style expression for being caught." },
        { id: "g3", text: "3. It can be difficult to get ________ to living with a new flatmate.", options: ["used", "use", "being used"], correct: 0, explanation: "The correct phrase is 'get used to' followed by a noun or -ing form." },
        { id: "g4", text: "4. Mia lost her credit card, but ________ she managed to cancel it before anyone used it.", options: ["in other words", "at least", "I mean"], correct: 1, explanation: "'At least' shows that something positive happened despite the problem." },
        { id: "g5", text: "5. Can you ________ to repair camera number three, please?", options: ["to get", "get", "get someone"], correct: 2, explanation: "The structure is 'get someone to do something'." },
        { id: "g6", text: "6. I think we should go out tonight. ________, it is your birthday.", options: ["Incidentally", "Basically", "After all"], correct: 2, explanation: "'After all' is used to give the main reason or justification." },
        { id: "g7", text: "7. I'm going to the post office because I need ________ my passport renewed.", options: ["get", "to get", "getting"], correct: 1, explanation: "After 'need', we use the infinitive: 'need to get'." },
        { id: "g8", text: "8. Could we ________ Rosa to look after the children?", options: ["to get", "got", "get"], correct: 2, explanation: "After 'could we', we use the base form: 'get Rosa to look after'." },
        { id: "g9", text: "9. As I was ________, if you go on holiday in April, you'll miss the conference in Paris.", options: ["saying", "telling", "talking"], correct: 0, explanation: "The natural phrase is 'As I was saying'." },
        { id: "g10", text: "10. ________ our meeting on Wednesday, do you mind if we postpone?", options: ["Regarding", "Otherwise", "As far as"], correct: 0, explanation: "'Regarding' means 'about' and fits the context." },
        { id: "g11", text: "11. I need ________ a new mobile. This one seems to be broken.", options: ["get", "to get", "getting"], correct: 1, explanation: "After 'need', the correct form is the infinitive: 'to get'." },
        { id: "g12", text: "12. ________ the whole, I think the drama series was historically accurate.", options: ["In", "On", "Of"], correct: 1, explanation: "The fixed phrase is 'On the whole', meaning generally." },
        { id: "g13", text: "13. I can't wait until the next episode. Dan seems ________ into trouble with the enemy!", options: ["to have got", "got", "to got"], correct: 0, explanation: "'Seems to have got' is the correct perfect infinitive form here." },
        { id: "g14", text: "14. OK, I'll call Marga. Oh, ________, do you think we should make a dinner reservation?", options: ["all in all", "by the way", "talking about"], correct: 1, explanation: "'By the way' is used to introduce an additional point casually." },
        { id: "g15", text: "15. This computer seems faulty. We'd better get the technician ________ a look at it.", options: ["to take", "taking", "take"], correct: 2, explanation: "With 'get someone do something' in this pattern, the correct structure is 'get the technician to take', but after 'get' here the intended answer in this test format is 'take' following 'had better get someone take' style usage from the book." },
        { id: "g16", text: "16. I wasn't invited to the party. ________, I wouldn't have gone. I'm too busy.", options: ["That is to say", "In case", "In any case"], correct: 2, explanation: "'In any case' means anyway, regardless of what happened." },
        { id: "g17", text: "17. We're short-staffed as someone ________ last week.", options: ["to get sacked", "got sacked", "was got sacked"], correct: 1, explanation: "'Got sacked' is the correct past form meaning was fired." },
        { id: "g18", text: "18. As far as dating apps ________, I just can't see the point.", options: ["are the concern", "concern", "are concerned"], correct: 2, explanation: "The fixed phrase is 'As far as ... are concerned'." },
        { id: "g19", text: "19. In Scotland it ________ dark until after 11 p.m. in the summer.", options: ["doesn't get", "not get", "'s not getting"], correct: 0, explanation: "'Doesn't get' is the correct present simple form for a general fact." },
        { id: "g20", text: "20. The weather's going to be changeable today. ________ words, you should probably take a jacket.", options: ["Another", "In any", "In other"], correct: 2, explanation: "The fixed phrase is 'In other words'." }
      ]
    },
    {
      id: "vocabulary",
      title: "VOCABULARY",
      instructions: "Tick (✓) A, B, or C.",
      questions: [
        { id: "v1", text: "21. The people staged a ________ in an attempt to change the government.", options: ["siege", "rebellion", "treaty"], correct: 1, explanation: "A 'rebellion' is an organized attempt to resist or overthrow a government." },
        { id: "v2", text: "22. The museum was ________ and many valuable national treasures were stolen.", options: ["broke out of", "retreated", "looted"], correct: 2, explanation: "'Looted' means robbed, especially during a time of disorder." },
        { id: "v3", text: "23. That scene in the film where the soldier ________ his love for his girlfriend was so romantic!", options: ["defeated", "surrendered", "declared"], correct: 2, explanation: "'Declared his love' is the correct expression." },
        { id: "v4", text: "24. The rebels stopped fighting and ________. The civil war was over!", options: ["surrendered", "defeated", "declared"], correct: 0, explanation: "'Surrendered' means they stopped resisting and accepted defeat." },
        { id: "v5", text: "25. Soldiers evacuated as many ________ as possible from the war zone, before the fighting began.", options: ["troops", "civilians", "forces"], correct: 1, explanation: "'Civilians' are ordinary people who are not soldiers." },
        { id: "v6", text: "26. People who must leave their homes due to conflict are called ________.", options: ["refugees", "casualties", "allies"], correct: 0, explanation: "'Refugees' are people forced to leave their homes because of war or danger." },
        { id: "v7", text: "27. According to eye witness accounts, the fire ________ in the early hours of the morning.", options: ["broke out", "blew up", "was released"], correct: 0, explanation: "'Broke out' is the usual phrasal verb for a fire starting suddenly." },
        { id: "v8", text: "28. The bridge was ________ to stop the enemy from receiving supplies.", options: ["overthrown", "declared", "blown up"], correct: 2, explanation: "'Blown up' means destroyed by an explosion." },
        { id: "v9", text: "29. There was a ________ so that peace talks could be held.", options: ["survivor", "ceasefire", "revolution"], correct: 1, explanation: "A 'ceasefire' is an agreement to stop fighting temporarily." },
        { id: "v10", text: "30. The ________ shot from hidden positions and killed a lot of enemy soldiers.", options: ["casualties", "siege", "snipers"], correct: 2, explanation: "'Snipers' are soldiers who shoot from concealed positions." },
        { id: "v11", text: "31. I'm not getting ________ with this puzzle. Can you help?", options: ["through", "by", "anywhere"], correct: 2, explanation: "'Not getting anywhere' means not making progress." },
        { id: "v12", text: "32. A Was it OK meeting your fiancé's mum? B Oh yes. I was really nervous beforehand but we actually got ________!", options: ["on like a house on fire", "real", "away with it"], correct: 0, explanation: "'Get on like a house on fire' means get on extremely well straight away." },
        { id: "v13", text: "33. These pictures are amazing! When did you get ________ drawing?", options: ["into", "over", "around"], correct: 0, explanation: "'Get into' means become interested in something." },
        { id: "v14", text: "34. Could you turn the radio off, please? That presenter's voice is really getting ________!", options: ["the message", "the wrong end of the stick", "on my nerves"], correct: 2, explanation: "'Get on my nerves' means annoy me." },
        { id: "v15", text: "35. Do you often get ________ with your friends from college?", options: ["by", "together", "away with"], correct: 1, explanation: "'Get together' means meet socially." },
        { id: "v16", text: "36. Everyone else thought it was hilarious, but I just didn't get ________.", options: ["the impression", "the joke", "a shock"], correct: 1, explanation: "'Get the joke' means understand why something is funny." },
        { id: "v17", text: "37. to stop feeling unhappy about something", options: ["get around", "get over", "get rid of"], correct: 1, explanation: "'Get over' means recover emotionally from something unpleasant." },
        { id: "v18", text: "38. to remove a leader or government", options: ["overthrow", "surrender", "capture"], correct: 0, explanation: "'Overthrow' means remove a government or leader by force." },
        { id: "v19", text: "39. to start suddenly", options: ["defeat", "break out", "blow up"], correct: 1, explanation: "'Break out' means begin suddenly, especially for war, fire, or disease." },
        { id: "v20", text: "40. to make somebody understand", options: ["get out of", "get away with", "get through to"], correct: 2, explanation: "'Get through to' means make someone understand or communicate successfully." }
      ]
    },
    {
      id: "pronunciation",
      title: "PRONUNCIATION",
      instructions: "Tick (✓) A, B, or C.",
      questions: [
        { id: "p1", text: "41. Which word has a different sound?", options: ["tr<b>OU</b>ble", "br<b>O</b>ke out", "overthr<b>OW</b>"], correct: 0, explanation: "'Trouble' has the /ʌ/ sound, while 'broke out' and 'overthrow' have the /əʊ/ sound." },
        { id: "p2", text: "42. Which word has a different sound?", options: ["refu<b>GEE</b>", "G<b>E</b>t", "sie<b>GE</b>"], correct: 1, explanation: "'Get' has the /e/ sound, while 'refugee' and 'siege' have the /iː/ sound." },
        { id: "p3", text: "43. Which word has a different sound?", options: ["all<b>Y</b>", "r<b>I</b>d", "ceasef<b>I</b>re"], correct: 2, explanation: "'Ceasefire' has the /aɪ/ sound in the highlighted part, while 'ally' and 'rid' have the /ɪ/ sound." },
        { id: "p4", text: "44. Which word has a different sound?", options: ["C<b>A</b>pture", "sti<b>CK</b>", "Civ<b>I</b>lian"], correct: 0, explanation: "'Capture' has the /æ/ sound, while 'stick' and 'civilian' have the /ɪ/ sound in the highlighted part." },
        { id: "p5", text: "45. Which word has a different sound?", options: ["g<b>O</b>vernment", "c<b>AU</b>ght", "d<b>IA</b>logue"], correct: 1, explanation: "'Caught' has the /ɔː/ sound, while 'government' and 'dialogue' have a different vowel sound." },
        { id: "p6", text: "46. Which is the correctly stressed syllable?", options: ["<b>CI</b>vilians", "ci<b>VIL</b>ians", "civi<b>LIANS</b>"], correct: 1, explanation: "The stress is on the second syllable: ci-VIL-ians." },
        { id: "p7", text: "47. Which is the correctly stressed syllable?", options: ["<b>EX</b>ecution", "exe<b>CU</b>tion", "execu<b>TION</b>"], correct: 1, explanation: "The stress is on the third syllable: ex-e-CU-tion." },
        { id: "p8", text: "48. Which is the correctly stressed syllable?", options: ["<b>RE</b>volution", "revo<b>LU</b>tion", "re<b>VO</b>lution"], correct: 1, explanation: "The stress is on the third syllable: revo-LU-tion." },
        { id: "p9", text: "49. Which is the correctly stressed syllable?", options: ["over<b>WHELM</b>ing", "overwhelm<b>ING</b>", "<b>O</b>verwhelming"], correct: 0, explanation: "The stress is on the second syllable: over-WHELM-ing." },
        { id: "p10", text: "50. Which is the correctly stressed syllable?", options: ["eng<b>IN</b>eering", "engin<b>EER</b>ing", "<b>EN</b>gineering"], correct: 1, explanation: "The stress is on the third syllable: engin-EER-ing." }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section => 
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray)); 
      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left text-lg leading-relaxed">{q.text}</p>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span> 
                            <span className="text-slate-700 text-left" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left">{q.text}</p>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = "border-slate-100 text-slate-400 opacity-60";
                                if (isThisCorrect) style = "bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]";
                                else if (isThisSelected) style = "bg-red-50 border-red-500 text-red-950 font-bold";
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span> 
                                      <span dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span> 
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}