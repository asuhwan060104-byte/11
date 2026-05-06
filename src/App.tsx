import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  AlertCircle, 
  PlusCircle, 
  Pill, 
  BookOpen, 
  Settings, 
  Bell,
  Activity,
  Calendar,
  PhoneCall,
  Clock,
  ArrowRight,
  Info,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Tab = 'home' | 'journal' | 'meds' | 'edu';

interface SymptomLog {
  id: string;
  timestamp: Date;
  severity: number;
  quality: string;
  provocation: string;
  duration: number;
  ntgUsed: boolean;
}

// --- Components ---

const EmergencyOverlay = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isOpen) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    } else {
      setTimer(0);
      setStep(1);
    }
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-red-600 flex flex-col p-6 text-white"
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <AlertCircle className="w-8 h-8" /> 흉통 응급 가이드
        </h2>
        <button onClick={onClose} className="p-2 bg-white/20 rounded-full">
          닫기
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="text-6xl font-mono mb-4">
          {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
        </div>
        <p className="text-xl mb-8 opacity-90">통증 지속 시간</p>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="bg-white text-red-700 p-6 rounded-2xl shadow-xl w-full max-w-md"
            >
              <h3 className="text-xl font-bold mb-4">1단계: 즉시 휴식 및 비상약</h3>
              <ul className="text-left space-y-3 mb-6">
                <li>• 하던 일을 멈추고 앉아서 편안히 쉽니다.</li>
                <li>• 설하제(니트로글리세린) 1알을 혀 밑에 넣으세요.</li>
                <li>• 절대 삼키지 마세요.</li>
              </ul>
              <button 
                onClick={() => setStep(2)}
                className="w-full py-4 bg-red-600 text-white rounded-xl font-bold text-lg"
              >
                약 복용 완료 (5분 관찰)
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="bg-white text-red-700 p-6 rounded-2xl shadow-xl w-full max-w-md"
            >
              <h3 className="text-xl font-bold mb-4">2단계: 5분 후 증상 확인</h3>
              <p className="mb-6">여전히 통증이 있나요?</p>
              <div className="space-y-3">
                <button 
                  onClick={onClose}
                  className="w-full py-4 bg-green-600 text-white rounded-xl font-bold"
                >
                  통증이 사라짐 (종료)
                </button>
                <button 
                  onClick={() => setStep(3)}
                  className="w-full py-4 bg-orange-500 text-white rounded-xl font-bold"
                >
                  아직 아픔 (2회차 복용)
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="bg-white text-red-700 p-6 rounded-2xl shadow-xl w-full max-w-md border-4 border-red-500"
            >
              <h3 className="text-xl font-bold mb-4 text-red-600 animate-pulse">심근경색 의심 - 즉시 신고!</h3>
              <p className="mb-4">통증이 15분 이상 지속되거나 약이 듣지 않습니다.</p>
              <a 
                href="tel:119"
                className="flex items-center justify-center gap-3 w-full py-6 bg-red-600 text-white rounded-xl font-extrabold text-2xl shadow-lg mb-4"
              >
                <PhoneCall className="w-8 h-8" /> 119 전화하기
              </a>
              <p className="text-sm text-gray-500">본인의 위치가 보호자에게 전송되었습니다.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-auto p-4 bg-white/10 rounded-xl text-center text-sm">
        이 가이드는 의료진을 대체할 수 없습니다. 직감적으로 위험하다 느끼면 즉시 119를 부르세요.
      </div>
    </motion.div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isEmergency, setIsEmergency] = useState(false);
  const [logs, setLogs] = useState<SymptomLog[]>([]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-24">
      {/* --- Emergency Overlay --- */}
      <AnimatePresence>
        {isEmergency && (
          <EmergencyOverlay isOpen={isEmergency} onClose={() => setIsEmergency(false)} />
        )}
      </AnimatePresence>

      {/* --- Header --- */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <Heart className="text-red-500 w-6 h-6 fill-red-500" />
          <h1 className="font-bold text-xl tracking-tight text-slate-800">심장지기</h1>
        </div>
        <div className="flex gap-4">
          <button className="p-2 text-slate-400 hover:text-slate-600">
            <Bell className="w-6 h-6" />
          </button>
          <button className="p-2 text-slate-400 hover:text-slate-600 text-right">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* --- Main Content --- */}
      <main className="p-5 max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div 
              key="home"
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="space-y-6"
            >
              {/* Alert Card */}
              <div 
                onClick={() => setIsEmergency(true)}
                className="bg-gradient-to-br from-red-500 to-rose-600 rounded-3xl p-6 text-white shadow-xl shadow-red-200 cursor-pointer active:scale-95 transition-transform"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-white/20 p-3 rounded-full">
                    <AlertTriangle className="w-8 h-8" />
                  </div>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold">긴급 상황</span>
                </div>
                <h2 className="text-2xl font-bold mb-1">가슴 통증이 있나요?</h2>
                <p className="opacity-80 text-sm">지금 바로 도움 받기 위해 여기를 누르세요.</p>
              </div>

              {/* Status Section */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-2 text-blue-500 mb-2">
                    <Activity className="w-5 h-5" />
                    <span className="font-semibold">오늘의 상태</span>
                  </div>
                  <p className="text-2xl font-bold text-slate-800">안정적</p>
                  <p className="text-xs text-slate-400 mt-1">마지막 기록 5시간 전</p>
                </div>
                <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm text-right">
                  <div className="flex items-center gap-2 text-green-500 mb-2 justify-end">
                    <span className="font-semibold">다음 복약</span>
                    <Clock className="w-5 h-5" />
                  </div>
                  <p className="text-2xl font-bold text-slate-800">오후 7:00</p>
                  <p className="text-xs text-slate-400 mt-1">심혈관 약물 3종</p>
                </div>
              </div>

              {/* Weekly Insight */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="font-bold flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-indigo-500" /> 주간 리포트
                </h3>
                <div className="flex items-end justify-between h-32 gap-1">
                  {[40, 20, 60, 30, 80, 50, 45].map((h, i) => (
                    <div key={i} className="flex flex-col items-center flex-1">
                      <div 
                        style={{ height: `${h}%` }} 
                        className={`w-full rounded-t-lg ${h > 70 ? 'bg-indigo-400' : 'bg-slate-100'}`}
                      ></div>
                      <span className="text-[10px] text-slate-400 mt-2">
                        {['월','화','수','목','금','토','일'][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 shadow-sm group">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-50 p-3 rounded-xl">
                      <PlusCircle className="text-orange-500" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold">증상 자세히 기록</p>
                      <p className="text-xs text-slate-400">PQRST 사정 도구 사용</p>
                    </div>
                  </div>
                  <ArrowRight className="text-slate-300 group-hover:text-slate-600 transition-colors" />
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'journal' && (
             <motion.div 
               key="journal" 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               className="space-y-6"
             >
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Activity className="text-blue-500" /> 전문 증상 사정 (PQRST)
                  </h2>
                  
                  <div className="space-y-8">
                    {/* Provocation */}
                    <section>
                      <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider">P: 유발 요인 (Provocation)</label>
                      <p className="text-sm text-slate-400 mb-3">어떤 일을 할 때 통증이 시작되었나요?</p>
                      <div className="grid grid-cols-2 gap-2">
                        {['운동/활동 중', '정신적 스트레스', '추운 날씨 노출', '식사 직후', '휴식 중'].map(item => (
                          <button key={item} className="p-3 text-sm bg-slate-50 border border-slate-200 rounded-xl hover:border-blue-300 active:bg-blue-50 transition-all">
                            {item}
                          </button>
                        ))}
                      </div>
                    </section>

                    {/* Quality */}
                    <section>
                      <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider">Q: 통증 양상 (Quality)</label>
                      <p className="text-sm text-slate-400 mb-3">통증의 느낌이 어떠한가요?</p>
                      <div className="grid grid-cols-2 gap-2">
                        {['쥐어짜는 듯함', '묵직한 압박감', '타는 듯한 느낌', '숨이 참', '바늘로 찌름'].map(item => (
                          <button key={item} className="p-3 text-sm bg-slate-50 border border-slate-200 rounded-xl hover:border-blue-300 active:bg-blue-50 transition-all">
                            {item}
                          </button>
                        ))}
                      </div>
                    </section>
                    
                    {/* Radiation */}
                    <section>
                      <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider">R: 방사통 (Radiation)</label>
                      <p className="text-sm text-slate-400 mb-3">다른 곳으로 통증이 퍼지나요?</p>
                      <div className="grid grid-cols-2 gap-2">
                        {['왼쪽 어깨/팔', '턱/치아', '목/얼굴', '등/상복부', '퍼지지 않음'].map(item => (
                          <button key={item} className="p-3 text-sm bg-slate-50 border border-slate-200 rounded-xl hover:border-blue-300 active:bg-blue-50 transition-all">
                            {item}
                          </button>
                        ))}
                      </div>
                    </section>

                    {/* Severity */}
                    <section>
                      <div className="flex justify-between items-end mb-3">
                        <label className="block text-sm font-bold text-slate-500 uppercase tracking-wider">S: 통증 강도 (Severity)</label>
                        <span className="text-2xl font-bold text-blue-600">7</span>
                      </div>
                      <input type="range" min="0" max="10" className="w-full h-3 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                      <div className="flex justify-between text-[10px] text-slate-400 mt-2 px-1 font-bold">
                        <span>안 아픔 (0)</span>
                        <span>매우 극심 (10)</span>
                      </div>
                    </section>

                    <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg shadow-slate-200">
                      기록 저장하기
                    </button>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                    <h3 className="font-bold mb-4">최근 기록</h3>
                    <div className="space-y-4">
                      {[
                        { date: '2026.05.04 14:20', severity: 4, label: '가벼운 압박감' },
                        { date: '2026.05.02 09:10', severity: 2, label: '숨이 참' }
                      ].map((log, i) => (
                        <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0 font-pretendard">
                          <div>
                            <p className="text-xs text-slate-400">{log.date}</p>
                            <p className="text-sm font-semibold">{log.label}</p>
                          </div>
                          <div className="text-sm font-bold text-slate-500 bg-slate-50 px-3 py-1 rounded-full">Intensity: {log.severity}</div>
                        </div>
                      ))}
                    </div>
                </div>
             </motion.div>
          )}

          {activeTab === 'meds' && (
            <motion.div 
              key="meds"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">복약 가이드</h2>
                <button className="text-blue-600 text-sm font-bold">+ 약 추가</button>
              </div>

              {/* Emergency Med Highlight */}
              <div className="bg-orange-50 border border-orange-100 p-5 rounded-3xl">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-500 p-3 rounded-2xl">
                    <Pill className="text-white w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-orange-900 mb-1">비상약: 니트로글리세린</h3>
                    <p className="text-xs text-orange-700 leading-relaxed mb-3">
                      흉통 시 혀 밑에 넣으세요(설하투여). 5분 간격 3회까지 복용 가능하며, 이후에도 통증 지속 시 119를 불러야 합니다.
                    </p>
                    <div className="flex gap-2">
                       <span className="bg-white/50 px-2 py-1 rounded-md text-[10px] font-bold text-orange-800">유효기간: 2026.12</span>
                       <span className="bg-white/50 px-2 py-1 rounded-md text-[10px] font-bold text-orange-800">남은 수량: 8정</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Routine Meds */}
              <div className="space-y-3">
                {[
                  { name: '아스피린 100mg', time: '오전 8:00', type: '항혈소판제', taken: true },
                  { name: '로수바스타틴 10mg', time: '오후 9:00', type: '지질강화제', taken: false },
                  { name: '베타차단제', time: '오전 8:00', type: '심박수 조절', taken: true },
                ].map((med, i) => (
                  <div key={i} className="bg-white p-4 rounded-2xl flex items-center justify-between border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3 text-pretendard">
                      <div className={`p-2 rounded-lg ${med.taken ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                        {med.taken ? <CheckCircle2 /> : <Clock />}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{med.name}</p>
                        <p className="text-xs text-slate-400">{med.type} | {med.time}</p>
                      </div>
                    </div>
                    {med.taken ? (
                      <span className="text-xs font-bold text-green-600">복용 완료</span>
                    ) : (
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold shadow-md shadow-blue-100">복용</button>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'edu' && (
            <motion.div 
               key="edu"
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               className="space-y-6"
            >
               <h2 className="text-xl font-bold">심장 배움터</h2>
               
               <div className="grid grid-cols-1 gap-4">
                 <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
                   <div className="relative z-10">
                     <h3 className="font-bold text-lg mb-2">협심증이란? (Angina)</h3>
                     <p className="text-sm text-slate-500 mb-4 leading-relaxed">
                        관상동맥이 좁아져 심장근육에 혈액 공급이 부족해지는 상태입니다. '가슴을 쥐어짜는 듯한 통증'이 대표적이며 보통 1~15분 이내에 호전됩니다.
                     </p>
                     <button className="text-blue-600 font-bold text-sm flex items-center gap-1">
                       자세히 보기 <ArrowRight className="w-4 h-4" />
                     </button>
                   </div>
                   <div className="absolute right-[-20px] bottom-[-20px] opacity-10 group-hover:scale-110 transition-transform">
                     <BookOpen className="w-32 h-32 text-slate-800" />
                   </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="bg-indigo-50 p-5 rounded-3xl border border-indigo-100">
                        <h4 className="font-bold text-indigo-900 mb-2 text-sm">소·채·저 원칙</h4>
                        <p className="text-[10px] text-indigo-700 leading-tight italic">
                           소식, 채식, 저염식의 3대 식습관을 준수하세요.
                        </p>
                    </div>
                    <div className="bg-rose-50 p-5 rounded-3xl border border-rose-100">
                        <h4 className="font-bold text-rose-900 mb-2 text-sm">30분 운동</h4>
                        <p className="text-[10px] text-rose-700 leading-tight italic">
                           일주일에 3회 이상, 가벼운 유산소 운동이 적합합니다.
                        </p>
                    </div>
                 </div>

                 <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                    <h3 className="font-bold mb-4 flex items-center gap-2">
                       <Info className="w-5 h-5 text-amber-500" /> 생활 속 실천 가이드
                    </h3>
                    <ul className="space-y-4">
                       <li className="flex gap-4">
                          <div className="bg-amber-100 p-2 h-fit rounded-lg text-amber-600 font-bold text-sm">01</div>
                          <div>
                             <p className="font-bold text-sm underline decoration-amber-300">금연은 필수입니다</p>
                             <p className="text-xs text-slate-500">흡연은 동맥경화증을 악화시키는 가장 큰 원인입니다.</p>
                          </div>
                       </li>
                       <li className="flex gap-4">
                          <div className="bg-amber-100 p-2 h-fit rounded-lg text-amber-600 font-bold text-sm">02</div>
                          <div>
                             <p className="font-bold text-sm underline decoration-amber-300">추운 날씨 노출 주의</p>
                             <p className="text-xs text-slate-500">겨울철 외출 시에는 보온에 각별히 신경 쓰세요.</p>
                          </div>
                       </li>
                       <li className="flex gap-4">
                          <div className="bg-amber-100 p-2 h-fit rounded-lg text-amber-600 font-bold text-sm">03</div>
                          <div>
                             <p className="font-bold text-sm underline decoration-amber-300">스트레스 관리</p>
                             <p className="text-xs text-slate-500">흥분이나 긴장은 심박수를 높여 통증을 유발합니다.</p>
                          </div>
                       </li>
                    </ul>
                 </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* --- Footer Nav --- */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-3 flex justify-around items-center z-40 pb-safe">
        <NavButton 
          active={activeTab === 'home'} 
          onClick={() => setActiveTab('home')} 
          icon={<Heart />} 
          label="홈" 
        />
        <NavButton 
          active={activeTab === 'journal'} 
          onClick={() => setActiveTab('journal')} 
          icon={<Activity />} 
          label="증상기록" 
        />
        <NavButton 
          active={activeTab === 'meds'} 
          onClick={() => setActiveTab('meds')} 
          icon={<Pill />} 
          label="복약" 
        />
        <NavButton 
          active={activeTab === 'edu'} 
          onClick={() => setActiveTab('edu')} 
          icon={<BookOpen />} 
          label="생활정보" 
        />
      </nav>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-blue-600' : 'text-slate-400'}`}
    >
      <div className={`p-1 ${active ? 'scale-110' : 'scale-100'} transition-transform`}>
        {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6' })}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
      {active && (
        <motion.div layoutId="nav-pill" className="w-1 h-1 bg-blue-600 rounded-full mt-0.5" />
      )}
    </button>
  );
}
