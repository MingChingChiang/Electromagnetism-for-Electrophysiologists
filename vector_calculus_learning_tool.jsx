import React, { useState } from 'react';
import { ChevronRight, RotateCw, Brain, Zap } from 'lucide-react';

// Component for displaying vectors with arrow notation using CSS
const Vec = ({ children }) => (
  <span className="inline-block relative">
    <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs font-bold">→</span>
    <span className="font-medium">{children}</span>
  </span>
);

const VectorCalculusLearning = () => {
  const [currentConcept, setCurrentConcept] = useState(0);
  const [stage, setStage] = useState('symbol');

  const concepts = [
    {
      id: 1,
      name: "梯度 (Gradient)",
      symbolDisplay: <span className="text-6xl">∇φ</span>,
      symbolText: "∇φ",
      pronunciation: "del phi, or grad phi, or gradient of phi",
      mathFormDisplay: (
        <div className="text-2xl">
          ∇φ = (∂φ/∂x, ∂φ/∂y, ∂φ/∂z)
        </div>
      ),
      mathPronunciation: "gradient of phi equals partial derivative of phi with respect to x, partial derivative of phi with respect to y, partial derivative of phi with respect to z",
      physicalMeaning: "梯度告訴你「哪個方向爬升最快」以及「爬升的速度有多快」。想像你站在山坡上，梯度就是指向最陡上坡方向的箭頭，箭頭的長度代表坡度有多陡。",
      visualDescription: "想像一張等高線地圖。電位 φ 就像海拔高度，梯度 ∇φ 是垂直於等高線、指向上坡的箭頭。在電磁學中，電場 E 是電位梯度的負值，所以電場指向電位下降最快的方向（往下坡）。",
      keyEquationDisplay: (
        <div className="text-2xl">
          <Vec>E</Vec> = -∇φ
        </div>
      ),
      keyEquationText: "E = -∇φ",
      keyEquationPronunciation: "E vector equals negative gradient of phi",
      neuroscience: "在大腦中，神經元產生電位分布 φ(r)。梯度 ∇φ 告訴你電場的方向和強度。電極感測到的電位變化，反映了空間中電位梯度的存在。當您移動電極位置時，電位的改變速率正是由梯度決定的。",
      image: "想像腦組織中有一個「電位山丘」，神經元在山頂放電。∇φ 是從任何一點指向山頂最快路徑的箭頭。",
      memoryTrick: "梯度 = 指向上坡的箭頭"
    },
    {
      id: 2,
      name: "散度 (Divergence)",
      symbolDisplay: (
        <span className="text-6xl">
          ∇·<Vec>E</Vec>
        </span>
      ),
      symbolText: "∇·E",
      pronunciation: "div E, or divergence of E, or del dot E",
      mathFormDisplay: (
        <div className="text-2xl">
          ∇·<Vec>E</Vec> = ∂E<sub>x</sub>/∂x + ∂E<sub>y</sub>/∂y + ∂E<sub>z</sub>/∂z
        </div>
      ),
      mathPronunciation: "divergence of E equals partial derivative of E-x with respect to x, plus partial derivative of E-y with respect to y, plus partial derivative of E-z with respect to z",
      physicalMeaning: "散度測量「流出去的比流進來的多多少」。正的散度表示這一點是「源頭」（有東西流出），負的散度表示這一點是「匯聚點」（有東西流入）。",
      visualDescription: "想像水流。如果某點的散度為正，代表這裡有個水龍頭在噴水（源）。如果散度為負，代表這裡有個排水孔在吸水（匯）。如果散度為零，代表流入等於流出，水只是經過而已。",
      keyEquationDisplay: (
        <div className="text-2xl">
          ∇·<Vec>E</Vec> = ρ/ε₀
        </div>
      ),
      keyEquationText: "∇·E = ρ/ε₀",
      keyEquationPronunciation: "divergence of E equals rho over epsilon naught",
      neuroscience: "在高斯定律 ∇·E = ρ/ε₀ 中，散度連結了電場和電荷密度。神經元動作電位時，離子通道開啟產生電流源（正散度）和電流匯（負散度）。這些源和匯產生的電場向外擴散，形成您記錄到的細胞外電位。正是因為有電荷的源和匯，才會有電場線的發散和匯聚。",
      image: "神經元放電時，Na+ 內流處是電流源（散度 > 0），K+ 外流處是電流匯（散度 < 0）。電場線從源發散，向匯聚集。",
      memoryTrick: "散度 = 流出比流入多多少"
    },
    {
      id: 3,
      name: "旋度 (Curl)",
      symbolDisplay: (
        <span className="text-6xl">
          ∇×<Vec>E</Vec>
        </span>
      ),
      symbolText: "∇×E",
      pronunciation: "curl E, or del cross E",
      mathFormDisplay: (
        <div className="text-xl">
          ∇×<Vec>E</Vec> = (∂E<sub>z</sub>/∂y - ∂E<sub>y</sub>/∂z, ∂E<sub>x</sub>/∂z - ∂E<sub>z</sub>/∂x, ∂E<sub>y</sub>/∂x - ∂E<sub>x</sub>/∂y)
        </div>
      ),
      mathPronunciation: "curl of E equals a vector with components: partial E-z over partial y minus partial E-y over partial z, partial E-x over partial z minus partial E-z over partial x, partial E-y over partial x minus partial E-x over partial y",
      physicalMeaning: "旋度測量「場有多少旋轉性」。如果把一個小風車放在場中，旋度告訴你風車會不會轉、朝哪個方向轉、轉得多快。旋度為零表示場是「無旋場」，沒有環繞效應。",
      visualDescription: "想像水流中的漩渦。如果水流有旋度，小紙船會原地打轉。旋度的方向（用右手定則）告訴你旋轉軸的方向，大小告訴你旋轉有多劇烈。靜電場的旋度總是零（保守場），但感應電場可以有旋度。",
      keyEquationDisplay: (
        <div className="text-2xl">
          ∇×<Vec>E</Vec> = -∂<Vec>B</Vec>/∂t
        </div>
      ),
      keyEquationText: "∇×E = -∂B/∂t",
      keyEquationPronunciation: "curl of E equals negative partial derivative of B with respect to t",
      neuroscience: "法拉第定律 ∇×E = -∂B/∂t 說明變化的磁場會產生環繞的電場。這正是六十赫茲雜訊的來源：實驗室的電源線產生變化的磁場，感應出環繞的電場，驅動電荷在您的記錄迴路中流動，形成雜訊。迴路面積越大，捕捉到的磁通量變化越多，感應電流越強。這就是為什麼要最小化接線迴路、使用雙絞線的物理原因。",
      image: "電源線的交流電產生變化的磁場 B(t)。這個變化的磁場在周圍空間產生環繞的電場（有旋度）。如果您的記錄線形成迴路，這個環繞電場會推動電荷繞圈流動，產生六十赫茲雜訊。",
      memoryTrick: "旋度 = 小風車會不會轉"
    }
  ];

  const stages = [
    { id: 'symbol', title: '符號與讀法', icon: '📝' },
    { id: 'meaning', title: '物理意義', icon: '💡' },
    { id: 'visual', title: '視覺圖像', icon: '👁️' },
    { id: 'application', title: '電生理應用', icon: '🧠' }
  ];

  const concept = concepts[currentConcept];

  const renderContent = () => {
    switch(stage) {
      case 'symbol':
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 p-8 rounded-lg border-2 border-blue-200">
              <div className="flex justify-center items-center font-bold text-blue-900 mb-4">
                {concept.symbolDisplay}
              </div>
              <div className="text-center text-gray-700 text-lg italic">
                "{concept.pronunciation}"
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="text-sm text-gray-600 mb-3">數學形式：</div>
              <div className="mb-4 text-gray-800 font-mono flex justify-center">
                {concept.mathFormDisplay}
              </div>
              <div className="text-sm text-gray-600 italic mt-3">
                英文讀法："{concept.mathPronunciation}"
              </div>
            </div>

            <div className="bg-yellow-50 p-4 rounded border-l-4 border-yellow-400">
              <div className="font-semibold text-yellow-900 mb-2">💡 學習提示</div>
              <div className="text-yellow-800 text-sm">
                不需要記住完整的數學式。重點是認識符號 {concept.symbolText}，
                知道它代表「{concept.name}」，能夠用英文正確唸出來。
                當您在 Griffiths 看到這個符號時，腦中應該自動浮現它的物理意義。
              </div>
            </div>
          </div>
        );

      case 'meaning':
        return (
          <div className="space-y-6">
            <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
              <div className="text-xl font-semibold text-green-900 mb-3">
                物理意義（用日常語言）
              </div>
              <div className="text-gray-800 leading-relaxed">
                {concept.physicalMeaning}
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="text-lg font-semibold text-gray-800 mb-3">
                直覺類比
              </div>
              <div className="text-gray-700 leading-relaxed">
                {concept.visualDescription}
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded border-l-4 border-purple-400">
              <div className="font-semibold text-purple-900 mb-2">🎯 記憶口訣</div>
              <div className="text-purple-800 text-lg">
                {concept.memoryTrick}
              </div>
            </div>
          </div>
        );

      case 'visual':
        return (
          <div className="space-y-6">
            <div className="bg-indigo-50 p-6 rounded-lg border-2 border-indigo-200">
              <div className="text-xl font-semibold text-indigo-900 mb-4">
                視覺圖像（請在腦中想像）
              </div>
              <div className="text-gray-800 leading-relaxed mb-6">
                {concept.image}
              </div>
              
              <div className="bg-white p-4 rounded border border-indigo-200">
                <div className="text-sm font-semibold text-indigo-800 mb-3">
                  關鍵方程式在電磁學中的應用：
                </div>
                <div className="flex justify-center mb-3">
                  {concept.keyEquationDisplay}
                </div>
                <div className="text-sm text-gray-600 italic text-center">
                  "{concept.keyEquationPronunciation}"
                </div>
              </div>
            </div>

            <div className="bg-orange-50 p-4 rounded border-l-4 border-orange-400">
              <div className="font-semibold text-orange-900 mb-2">✏️ 練習建議</div>
              <div className="text-orange-800 text-sm">
                拿一張紙，試著畫出這個圖像。不需要畫得精美，
                重點是用自己的方式視覺化這個概念。
                畫完後，閉上眼睛，看能不能在腦中重現這個圖像。
              </div>
            </div>
          </div>
        );

      case 'application':
        return (
          <div className="space-y-6">
            <div className="bg-pink-50 p-6 rounded-lg border-2 border-pink-200">
              <div className="flex items-center gap-2 mb-4">
                <Brain className="text-pink-600" size={24} />
                <div className="text-xl font-semibold text-pink-900">
                  在神經電生理中的實際應用
                </div>
              </div>
              <div className="text-gray-800 leading-relaxed">
                {concept.neuroscience}
              </div>
            </div>

            <div className="bg-teal-50 p-6 rounded-lg border border-teal-200">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="text-teal-600" size={20} />
                <div className="font-semibold text-teal-900">
                  實驗室場景
                </div>
              </div>
              <div className="text-gray-700 text-sm leading-relaxed">
                {concept.id === 1 && "當您在做 spike sorting 時，不同位置的電極記錄到不同振幅的 spike。這個振幅隨距離的變化，反映了空間中電位梯度的存在。理解梯度，就能理解為什麼電極位置這麼重要。"}
                {concept.id === 2 && "當您觀察 LFP 的空間分佈時，電流源密度分析（CSD）正是在計算電位的二次導數，進而推斷電流源和匯的位置。理解散度，就能理解神經元群體活動如何產生電場。"}
                {concept.id === 3 && "當您在 troubleshooting 雜訊問題時，檢查接地迴路、調整電纜走線，這些都是在實踐法拉第定律。理解旋度，就能理解為什麼最小化迴路面積能降低雜訊。"}
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded border-l-4 border-green-400">
              <div className="font-semibold text-green-900 mb-2">✅ 自我檢查</div>
              <div className="text-green-800 text-sm space-y-1">
                <div>□ 我能用一句話解釋這個概念的物理意義</div>
                <div>□ 我能在腦中想像出視覺圖像</div>
                <div>□ 我能連結到我的實驗經驗</div>
                <div>□ 當我看到 {concept.symbolText} 時不再感到焦慮</div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const nextStage = () => {
    const currentIndex = stages.findIndex(s => s.id === stage);
    if (currentIndex < stages.length - 1) {
      setStage(stages[currentIndex + 1].id);
    } else {
      if (currentConcept < concepts.length - 1) {
        setCurrentConcept(currentConcept + 1);
        setStage('symbol');
      }
    }
  };

  const prevStage = () => {
    const currentIndex = stages.findIndex(s => s.id === stage);
    if (currentIndex > 0) {
      setStage(stages[currentIndex - 1].id);
    } else {
      if (currentConcept > 0) {
        setCurrentConcept(currentConcept - 1);
        setStage('application');
      }
    }
  };

  const reset = () => {
    setCurrentConcept(0);
    setStage('symbol');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                階段 0.5：向量微積分核心概念
              </h1>
              <p className="text-gray-600 mt-2">
                為電生理學家準備的符號內化訓練
              </p>
            </div>
            <button
              onClick={reset}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <RotateCw size={16} />
              <span className="text-sm">重新開始</span>
            </button>
          </div>

          {/* Progress */}
          <div className="flex gap-2 mb-4">
            {concepts.map((c, idx) => (
              <div
                key={c.id}
                className={`flex-1 h-2 rounded ${
                  idx === currentConcept
                    ? 'bg-blue-500'
                    : idx < currentConcept
                    ? 'bg-green-400'
                    : 'bg-gray-200'
                }`}
              />
            ))}
          </div>

          <div className="text-lg font-semibold text-gray-700">
            {currentConcept + 1}/3: {concept.name}
          </div>
        </div>

        {/* Stage Tabs */}
        <div className="bg-white rounded-lg shadow-lg mb-6 overflow-hidden">
          <div className="flex border-b">
            {stages.map((s) => (
              <button
                key={s.id}
                onClick={() => setStage(s.id)}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  stage === s.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <span>{s.icon}</span>
                  <span>{s.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          {renderContent()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={prevStage}
            disabled={currentConcept === 0 && stage === 'symbol'}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              currentConcept === 0 && stage === 'symbol'
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            ← 上一步
          </button>

          <div className="text-sm text-gray-500">
            第 {stages.findIndex(s => s.id === stage) + 1}/{stages.length} 階段
          </div>

          <button
            onClick={nextStage}
            disabled={currentConcept === concepts.length - 1 && stage === 'application'}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              currentConcept === concepts.length - 1 && stage === 'application'
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            <span>下一步</span>
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Quick Reference */}
        <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
          <div className="text-lg font-semibold text-gray-800 mb-4">
            📚 快速參考卡
          </div>
          <div className="grid grid-cols-3 gap-4">
            {concepts.map((c, idx) => (
              <div
                key={c.id}
                className={`p-4 rounded border-2 cursor-pointer transition-all ${
                  c.id === concept.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => {
                  setCurrentConcept(idx);
                  setStage('symbol');
                }}
              >
                <div className="text-2xl font-bold text-center mb-2">
                  {c.symbolText}
                </div>
                <div className="text-xs text-center text-gray-600">
                  {c.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Study Tips */}
        <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg shadow-lg p-6">
          <div className="text-lg font-semibold text-purple-900 mb-3">
            🎯 學習建議
          </div>
          <div className="space-y-2 text-sm text-purple-800">
            <div>• 每天花十到十五分鐘重複這三個概念，持續三到四天</div>
            <div>• 不要試圖一次記住所有細節，重點是建立符號的「熟悉感」</div>
            <div>• 當您開始讀 Griffiths 時，回來複習相關的概念</div>
            <div>• 試著在實驗室中找到這些概念的實際例子</div>
            <div>• 記住：理解物理圖像比記住數學公式更重要</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VectorCalculusLearning;
