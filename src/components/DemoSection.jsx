import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage, demoPresets } from '../context/LanguageContext';
import { Cpu, Sliders, Upload, Play, Check, Sparkles, Terminal, FileText } from 'lucide-react';

export default function DemoSection() {
  const { t, language } = useLanguage();
  const [inputText, setInputText] = useState('');
  const [compressionRatio, setCompressionRatio] = useState(85);
  const [temperature, setTemperature] = useState(0.2);
  const [selectedPreset, setSelectedPreset] = useState(null);
  
  // Sandbox states
  const [status, setStatus] = useState('idle'); // idle | loading-detect | loading-parse | loading-generate | completed
  const [logs, setLogs] = useState([]);
  
  // Stream output states
  const [streamedSummary, setStreamedSummary] = useState('');
  const [streamedKeyPoints, setStreamedKeyPoints] = useState([]);
  const [streamedImportant, setStreamedImportant] = useState('');
  const [streamedInsights, setStreamedInsights] = useState('');

  // Auto-fill preset on load if empty
  useEffect(() => {
    // Fill first preset by default
    handlePresetSelect(0, 'en');
  }, []);

  const handlePresetSelect = (idx, lang) => {
    setSelectedPreset(idx);
    const text = demoPresets[lang].input;
    setInputText(text);
    // Reset output
    setStatus('idle');
    setStreamedSummary('');
    setStreamedKeyPoints([]);
    setStreamedImportant('');
    setStreamedInsights('');
  };

  const handleUploadSimulate = () => {
    setStatus('loading-detect');
    setLogs(['[00:00.02] SYSTEM: INTERPRETING FILE INPUT STRUCTS...', '[00:00.15] OCR: COMPILING PDF VECTOR METADATA...']);
    setTimeout(() => {
      handlePresetSelect(0, 'en');
      setStatus('idle');
    }, 1200);
  };

  // Live streaming text animation
  const startStreaming = (presetData) => {
    setStatus('completed');
    
    const summary = presetData.output.summary;
    const keyPoints = presetData.output.keyPoints;
    const important = presetData.output.important;
    const insights = presetData.output.insights;

    let charIdx = 0;
    let pointsIdx = 0;
    let pointCharIdx = 0;
    
    // 1. Stream Summary
    const summaryInterval = setInterval(() => {
      if (charIdx < summary.length) {
        setStreamedSummary((prev) => prev + summary.charAt(charIdx));
        charIdx++;
      } else {
        clearInterval(summaryInterval);
        
        // 2. Stream Key Points sequentially
        streamPoints(keyPoints, 0);
      }
    }, 8);

    const streamPoints = (pointsArray, currentPointIdx) => {
      if (currentPointIdx >= pointsArray.length) {
        // 3. Stream Important Information
        streamImportant(important);
        return;
      }

      setStreamedKeyPoints((prev) => [...prev, '']);
      let pCharIdx = 0;
      const pointStr = pointsArray[currentPointIdx];

      const pointInterval = setInterval(() => {
        if (pCharIdx < pointStr.length) {
          setStreamedKeyPoints((prev) => {
            const next = [...prev];
            next[currentPointIdx] = next[currentPointIdx] + pointStr.charAt(pCharIdx);
            return next;
          });
          pCharIdx++;
        } else {
          clearInterval(pointInterval);
          streamPoints(pointsArray, currentPointIdx + 1);
        }
      }, 10);
    };

    const streamImportant = (importantStr) => {
      let impIdx = 0;
      const impInterval = setInterval(() => {
        if (impIdx < importantStr.length) {
          setStreamedImportant((prev) => prev + importantStr.charAt(impIdx));
          impIdx++;
        } else {
          clearInterval(impInterval);
          // 4. Stream Insights
          streamInsights(insights);
        }
      }, 12);
    };

    const streamInsights = (insightsStr) => {
      let insIdx = 0;
      const insInterval = setInterval(() => {
        if (insIdx < insightsStr.length) {
          setStreamedInsights((prev) => prev + insightsStr.charAt(insIdx));
          insIdx++;
        } else {
          clearInterval(insInterval);
        }
      }, 12);
    };
  };

  const handleGenerate = () => {
    if (!inputText.trim()) return;

    setStatus('loading-detect');
    setStreamedSummary('');
    setStreamedKeyPoints([]);
    setStreamedImportant('');
    setStreamedInsights('');
    
    // Determine language from input or active preset
    let detectedLang = 'en';
    if (selectedPreset !== null) {
      if (selectedPreset === 1) detectedLang = 'ru';
      if (selectedPreset === 2) detectedLang = 'kk';
    } else {
      // Basic heuristic
      if (/[а-яА-ЯёЁ]/.test(inputText)) {
        detectedLang = inputText.includes('ә') || inputText.includes('і') || inputText.includes('ң') || inputText.includes('қ') || inputText.includes('ө') || inputText.includes('ұ') ? 'kk' : 'ru';
      }
    }

    const presetData = demoPresets[detectedLang];

    // Cinematic Log Timing simulation
    setLogs([`[00:00.01] INIT: COGNITIVE WORKSPACE PARSER ONLINE`]);

    setTimeout(() => {
      setStatus('loading-parse');
      setLogs((prev) => [
        ...prev,
        `[00:00.42] NLP_CORE: DEPLOYING DEEP EMBEDDING MATRIX ROUTER`,
        `[00:00.78] LANG_DETECT: IDENTIFIED RAW LANGUAGE [${detectedLang.toUpperCase()}] (CONFIDENCE: 99.8%)`,
      ]);
    }, 800);

    setTimeout(() => {
      setStatus('loading-generate');
      setLogs((prev) => [
        ...prev,
        `[00:01.35] COMPRESSOR: EXECUTING RECURSIVE SYNTACIAL PARSING (COMPRESSION RATE: ${compressionRatio}%)`,
        `[00:01.89] MATRIX: STREAMING COMPRESSED ATOMIC SEMANTIC TOKENS...`,
      ]);
    }, 1700);

    setTimeout(() => {
      startStreaming(presetData);
    }, 2800);
  };

  return (
    <section id="sandbox" className="relative py-24 px-4 sm:px-6 md:px-8 border-b border-white/5 bg-black/20">
      {/* Blurred background glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] text-cyan-400 font-mono tracking-[0.25em] uppercase font-bold px-3 py-1 rounded-full bg-cyan-500/5 border border-cyan-500/10 inline-block mb-3"
          >
            {t.demo.tag}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            {t.demo.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            {t.demo.subheading}
          </motion.p>
        </div>

        {/* Playground Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Panel: Input & Settings */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="glass-panel border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)] flex flex-col justify-between h-full">
              
              {/* Header Details */}
              <div className="mb-6">
                <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase block mb-3">
                  {t.demo.presetsLabel}
                </span>
                
                {/* Preset Chips */}
                <div className="flex flex-wrap gap-2">
                  {t.demo.presets.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => handlePresetSelect(idx, preset.lang)}
                      className={`text-xs px-3.5 py-2 rounded-full border transition-all duration-300 cursor-pointer ${
                        selectedPreset === idx
                          ? 'bg-indigo-600/30 border-indigo-400/50 text-white shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                          : 'bg-white/5 border-white/5 text-gray-400 hover:text-gray-200 hover:bg-white/10'
                      }`}
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Area Input */}
              <div className="flex-1 flex flex-col gap-3 min-h-[220px]">
                <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono">
                  <span>{t.demo.inputLabel}</span>
                  <span>{inputText.length} CHARS</span>
                </div>
                
                <textarea
                  value={inputText}
                  onChange={(e) => {
                    setInputText(e.target.value);
                    setSelectedPreset(null);
                  }}
                  placeholder="Enter academic writing or paste medical/technical paper..."
                  className="w-full flex-1 bg-black/40 border border-white/5 rounded-2xl p-4 text-xs sm:text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/35 transition-all duration-300 resize-none font-technical leading-relaxed"
                />
              </div>

              {/* Slider Controls (OpenAI Vibe) */}
              <div className="border-t border-white/5 pt-6 mt-6 space-y-5">
                <div className="flex items-center gap-2 text-[10px] text-cyan-400 font-mono uppercase tracking-widest">
                  <Sliders className="w-3.5 h-3.5" />
                  <span>DEVELOPER COGNITIVE CONTROLS</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Slider 1: Compression Ratio */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-gray-400">COMPRESSION RATIO</span>
                      <span className="text-white font-bold">{compressionRatio}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="95"
                      value={compressionRatio}
                      onChange={(e) => setCompressionRatio(Number(e.target.value))}
                      className="w-full accent-cyan-400 bg-white/10 h-1 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Slider 2: Temperature */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-gray-400">SEMANTIC TEMPERATURE</span>
                      <span className="text-white font-bold">{temperature}</span>
                    </div>
                    <input
                      type="range"
                      min="0.0"
                      max="1.0"
                      step="0.1"
                      value={temperature}
                      onChange={(e) => setTemperature(Number(e.target.value))}
                      className="w-full accent-indigo-500 bg-white/10 h-1 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Panel Footer Action Buttons */}
              <div className="flex gap-3 mt-6">
                {/* Upload Simulated Doc */}
                <button
                  onClick={handleUploadSimulate}
                  disabled={status.startsWith('loading')}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-xs font-semibold text-gray-300 hover:text-white transition-all duration-300 disabled:opacity-50 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Document</span>
                </button>

                {/* Generate Summary Action */}
                <button
                  onClick={handleGenerate}
                  disabled={status.startsWith('loading') || !inputText.trim()}
                  className="flex-[2] inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-xs font-bold text-white shadow-[0_0_20px_rgba(99,102,241,0.35)] transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:scale-100 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current text-white" />
                  <span>{t.demo.btnGenerate}</span>
                </button>
              </div>

            </div>
          </div>

          {/* Right Panel: Animated AI Response Panel */}
          <div className="lg:col-span-6 flex flex-col">
            <div className={`w-full flex-1 glass-panel rounded-3xl p-6 sm:p-8 border shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col justify-between relative overflow-hidden transition-all duration-500 ${
              status.startsWith('loading') ? 'border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.15)] animate-neon-pulse' : 'border-white/10'
            }`}>
              
              {/* Radial background glows */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

              {/* Panel Header */}
              <div className="relative z-10 flex justify-between items-center text-[10px] text-gray-500 font-mono tracking-wider uppercase border-b border-white/5 pb-4 mb-6">
                <span>{t.demo.outputTitle}</span>
                <span className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${status === 'completed' ? 'bg-green-400 animate-pulse' : status.startsWith('loading') ? 'bg-cyan-400 animate-ping' : 'bg-gray-500'}`} />
                  {status === 'completed' ? 'SYNAPSE READY' : status.startsWith('loading') ? 'COGNITION ACTIVE' : 'AWAITING_INPUT'}
                </span>
              </div>

              {/* Dynamic Content Switching */}
              <div className="relative z-10 flex-1 flex flex-col justify-center">
                
                {/* 1. Idle State */}
                {status === 'idle' && (
                  <div className="flex flex-col items-center justify-center text-center py-16">
                    <div className="w-14 h-14 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-gray-500 mb-4 animate-float">
                      <FileText className="w-6 h-6" />
                    </div>
                    <span className="text-xs text-gray-500 font-technical uppercase tracking-widest block">
                      {t.demo.emptyState}
                    </span>
                  </div>
                )}

                {/* 2. Loading Terminal State */}
                {status.startsWith('loading') && (
                  <div className="w-full flex flex-col gap-4 font-mono">
                    
                    {/* Simulated Loading Core */}
                    <div className="flex flex-col items-center justify-center py-6 text-center">
                      <div className="w-10 h-10 rounded-full border-2 border-indigo-500/30 border-t-cyan-400 animate-spin mb-4" />
                      <span className="text-xs text-cyan-400 font-bold uppercase tracking-widest animate-pulse">
                        {status === 'loading-detect' ? t.demo.statusDetecting : status === 'loading-parse' ? t.demo.statusParsing : t.demo.statusGenerating}
                      </span>
                    </div>

                    {/* Console Output Log Stream */}
                    <div className="bg-black/50 border border-white/5 rounded-2xl p-4 space-y-1.5 text-[10px] text-gray-400">
                      <div className="flex items-center gap-1 text-cyan-400 font-bold pb-1 border-b border-white/5 mb-1.5">
                        <Terminal className="w-3.5 h-3.5" />
                        <span>NEURAL LOG STREAM v4.1</span>
                      </div>
                      
                      {logs.map((log, idx) => (
                        <div key={idx} className="leading-relaxed">
                          {log}
                        </div>
                      ))}
                      <div className="w-1 h-3.5 bg-cyan-400 animate-ping inline-block mt-1" />
                    </div>
                  </div>
                )}

                {/* 3. Output Streaming Completed / Active */}
                {status === 'completed' && (
                  <div className="space-y-6 w-full text-left font-technical">
                    
                    {/* Module 1: Summary Abstraction */}
                    {streamedSummary && (
                      <div className="space-y-2">
                        <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase block font-bold">
                          🧠 {t.demo.results.summary}
                        </span>
                        <p className="text-xs sm:text-sm text-gray-200 leading-relaxed bg-white/5 border border-white/5 rounded-2xl p-4 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
                          {streamedSummary}
                          {streamedSummary.length < demoPresets[selectedPreset === null ? 'en' : selectedPreset === 0 ? 'en' : selectedPreset === 1 ? 'ru' : 'kk'].output.summary.length && (
                            <span className="w-1 h-3.5 bg-cyan-400 animate-pulse inline-block align-middle ml-1" />
                          )}
                        </p>
                      </div>
                    )}

                    {/* Module 2: Key Points Grid */}
                    {streamedKeyPoints.length > 0 && (
                      <div className="space-y-2.5">
                        <span className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase block font-bold">
                          ⚡ {t.demo.results.keyPoints}
                        </span>
                        
                        <div className="space-y-2">
                          {streamedKeyPoints.map((point, idx) => (
                            <div key={idx} className="flex gap-3 items-start bg-black/30 border border-white/5 rounded-xl p-3">
                              <span className="text-[10px] text-indigo-400 font-mono mt-0.5 font-bold">
                                [P-0{idx + 1}]
                              </span>
                              <p className="text-xs text-gray-300 leading-relaxed flex-1">
                                {point}
                                {point.length < demoPresets[selectedPreset === null ? 'en' : selectedPreset === 0 ? 'en' : selectedPreset === 1 ? 'ru' : 'kk'].output.keyPoints[idx].length && (
                                  <span className="w-1 h-3.5 bg-indigo-500 animate-pulse inline-block align-middle ml-1" />
                                )}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Module 3: Important metadata & AI Insights in side-by-side grids */}
                    {(streamedImportant || streamedInsights) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/5 pt-5 mt-4">
                        
                        {/* Important Data */}
                        {streamedImportant && (
                          <div className="space-y-1.5">
                            <span className="text-[9px] text-gray-400 font-mono tracking-widest uppercase block">
                              📌 {t.demo.results.important}
                            </span>
                            <p className="text-[11px] text-gray-400 leading-relaxed">
                              {streamedImportant}
                              {streamedImportant.length < demoPresets[selectedPreset === null ? 'en' : selectedPreset === 0 ? 'en' : selectedPreset === 1 ? 'ru' : 'kk'].output.important.length && (
                                <span className="w-1 h-3 bg-white/40 animate-pulse inline-block align-middle ml-0.5" />
                              )}
                            </p>
                          </div>
                        )}

                        {/* AI Predictive Analytics Insights */}
                        {streamedInsights && (
                          <div className="space-y-1.5 bg-cyan-950/15 border border-cyan-500/10 rounded-2xl p-3">
                            <span className="text-[9px] text-cyan-400 font-mono tracking-widest uppercase block font-bold">
                              🔮 {t.demo.results.insights}
                            </span>
                            <p className="text-[11px] text-cyan-300/80 leading-relaxed font-technical font-medium">
                              {streamedInsights}
                              {streamedInsights.length < demoPresets[selectedPreset === null ? 'en' : selectedPreset === 0 ? 'en' : selectedPreset === 1 ? 'ru' : 'kk'].output.insights.length && (
                                <span className="w-1 h-3 bg-cyan-400 animate-pulse inline-block align-middle ml-0.5" />
                              )}
                            </p>
                          </div>
                        )}

                      </div>
                    )}

                  </div>
                )}

              </div>

              {/* Technical disclaimer tag */}
              <div className="relative z-10 text-[8px] text-gray-600 font-mono text-center tracking-wider border-t border-white/5 pt-4 mt-6">
                MODEL COMPILATION RUNNING ON DEDICATED SOVEREIGN GPU CHIPS // COGNITIVE SHIFT SYSTEM 2026
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
