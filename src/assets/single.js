'use strict';

/* ============================================================================
   I18N (繁體中文 / English)
   ============================================================================ */
let simLang = (function () {
  try {
    const v = localStorage.getItem('sim8051.lang');
    if (v === 'en' || v === 'zh-TW') return v;
  } catch (e) { /* ignore */ }
  return 'zh-TW';
})();
const tr = (zh, en) => (simLang === 'en' ? en : zh);

const I18N_SINGLE = {
  'zh-TW': {
    docTitle: 'MPC82G516 / 8051 Board Simulator · 單板模擬器',
    modeSwitchAria: '模擬模式切換',
    modeSingle: '單板',
    modeDual: '雙板',
    modeDualTitle: '切換到雙板互連模擬器',
    tipAssemble: '組譯程式碼 (Ctrl+Enter)',
    tipRun: '執行 / 暫停',
    tipStep: '單步執行 (F10)',
    tipReset: '重置 MCU 與計時器',
    tipClock: '震盪頻率 (12T 模式)',
    tipSpeed: '模擬速度倍率',
    tipTheme: '切換 LED 與七段顯示器發光色',
    tipHwSettings: '模擬速度與顯示設定',
    lblSimSpeed: '模擬速度',
    lblLedTheme: 'LED / 七段發光色',
    langAria: '切換語言',
    tipGuide: '板子操作與使用說明',
    btnGuideLabel: '使用說明',
    tipSaveBadge: '程式碼會自動儲存在此裝置的瀏覽器',
    tipDebugToggle: '顯示或隱藏暫存器、PC、記憶體等 Debug 面板',
    btnClearCode: '清空',
    tipClearCode: '清空目前程式碼',
    codePh: '在此貼上 Keil A51 程式碼...',
    tipKeyMode: '切換直連 16 鍵 (P2+P3) 或 P2 4x4 矩陣模式',
    tipBounce: '開啟後按鍵按下/放開會產生約 10ms 機械彈跳雜訊',
    tipRelease: '放開所有鎖定的按鍵',
    keypadHintRight: '左鍵點擊=瞬時按下 · 右鍵或 Shift+點擊=鎖定按住 · 快捷鍵 1-8 / Q-I',
    footerCopy: '© 2026 8051 / MPC82G516 Simulator · 個人製作教學練習工具（非官方）',
    footerGuide: '使用說明',
    footerPrivacy: '隱私與說明',
    footerContact: '匿名聯絡作者',
    welcomeTitle: '歡迎使用 8051 / MPC82G516 模擬器',
    closeAria: '關閉',
    welcomeIntro: '請選擇這次要使用的模擬環境（之後隨時都能從左上角「單板 / 雙板」切換）：',
    mcSingleTitle: '單板模擬器',
    mcSingleDesc: '單顆 MPC82G516 開發板，程式碼、七段顯示器、LED、16 鍵與 Debug 面板同頁操作，適合日常語法與周邊練習。',
    mcSingleCta: '進入單板模擬 →',
    mcDualTitle: '雙板互連模擬器',
    mcDualDesc: '兩塊 8051 同步運行，支援視覺化接腳導引線互連，適合測試 Counter 計數、外部中斷與 UART 雙機通訊。',
    mcDualCta: '進入雙板模擬 →',
    welcomeRemember: '記住我的選擇（下次進站自動進入）',
    guideTitle: '8051 單板模擬器使用說明',
    gtabStart: '快速上手',
    gtabHw: '硬體與按鍵',
    gtabDebug: 'Debug 與快捷鍵',
    gtabPrivacy: '關於與隱私',
    gpaneStartHtml:
      '<ol class="guide-steps">' +
      '<li><b>撰寫或載入程式</b>：在左側編輯器貼上 Keil A51 組合語言，或按 <code>OPEN .ASM/.TXT</code> 開啟檔案。程式碼會自動儲存在目前裝置瀏覽器中。</li>' +
      '<li><b>組譯程式碼</b>：按上方 <code>ASSEMBLE</code>（或 <span class="kbd">Ctrl</span> + <span class="kbd">Enter</span>），下方主控台會顯示組譯結果與錯誤行號。</li>' +
      '<li><b>執行與觀察硬體</b>：按 <code>RUN</code> 開始即時模擬，或按 <code>STEP</code>（<span class="kbd">F10</span>）逐行單步執行。</li>' +
      '<li><b>切換雙板互連</b>：需要測試兩塊板子接線、Counter 或 UART 通訊時，點擊左上角 <b>雙板</b> 即可切換。</li>' +
      '</ol>',
    gpaneHwHtml:
      '<div class="guide-card">' +
      '<b>板載周邊（低態動作 0 = ON，BIT0 = 左）</b><br>' +
      '• <b>4-DIGIT 7-SEG</b>：P0 控制七段段碼，P4 (0E8H) 控制掃描位數。<br>' +
      '• <b>8x LED</b>：對應 P1.0（左）至 P1.7（右），右上角可切換紅光 / 單色。<br>' +
      '• <b>16-KEY</b>：支援直連（P2 + P3）與 4×4 矩陣（P2）模式，並可開啟機械彈跳（~10ms）。' +
      '</div>' +
      '<div class="guide-card">' +
      '<b>按鍵操作技巧</b><br>' +
      '• <b>左鍵</b>：瞬時按下；<b>右鍵或 Shift+點擊</b>：鎖定按住（按 <code>RELEASE ALL</code> 一鍵放開）。<br>' +
      '• 游標不在編輯器時，可用鍵盤 <span class="kbd">1</span>–<span class="kbd">8</span> 與 <span class="kbd">Q</span>–<span class="kbd">I</span> 觸發 16 個按鍵。' +
      '</div>',
    gpaneDebugHtml:
      '<div class="guide-card">' +
      '<b>可收合 Debug 面板</b><br>' +
      '點擊編輯器右上角 <code>DEBUG: 顯示 / 隱藏</code>，即可在需要時展開或收合右下方的暫存器、PC、旗標、RAM 與反組譯檢視區（預設顯示）。設定會自動記憶。' +
      '</div>' +
      '<div class="guide-card">' +
      '<b>常用操作與快捷鍵</b><br>' +
      '• <span class="kbd">Ctrl</span> + <span class="kbd">Enter</span>：組譯程式碼。<br>' +
      '• <span class="kbd">F10</span>：單步執行下一個指令。<br>' +
      '• <span class="kbd">Esc</span>：關閉目前開啟的彈窗。<br>' +
      '• <b>設定斷點</b>：點擊左側行號列即可切換紅點斷點。' +
      '</div>',
    gpanePrivacyHtml:
      '<div class="guide-card">' +
      '<b>非官方教學與練習工具</b><br>' +
      '本網站為個人製作之 8051 / MPC82G516 網頁模擬器，僅供學習與實作練習使用；MPC82G516、Keil A51 等相關名稱與規格之權利歸原權利人所有。' +
      '</div>' +
      '<div class="guide-card">' +
      '<b>資料儲存與匿名分析</b><br>' +
      '• 你撰寫的程式碼與介面偏好僅儲存在本機瀏覽器的 <code>localStorage</code>，不會上傳至任何伺服器。<br>' +
      '• 本站使用 Google Analytics 4 與 Microsoft Clarity 收集匿名操作統計以改善體驗；匿名聯絡表單已啟用隱私遮罩，不會錄下你的輸入內容。' +
      '</div>',
    guideToContact: '遇到問題？匿名聯絡作者',
    guideGotIt: '我知道了',
    contactTitle: '匿名聯絡作者 / 回饋意見',
    cfNote: '無需登入、完全匿名；送出後會直接轉達給網站維護者。',
    cfCatLabel: '回饋類型',
    cfCatBug: '問題回報 (Bug)',
    cfCatFeat: '功能建議',
    cfCatQ: '使用疑問',
    cfCatOther: '其他',
    cfMsgLabel: '訊息內容 *',
    cfMsgPh: '請描述遇到的狀況、建議或想法…',
    cfReplyLabel: '聯絡方式（選填，留空即完全匿名）',
    cfReplyPh: '若希望收到回覆可留信箱或稱呼，可不填',
    cfCancel: '取消',
    cfSubmit: '匿名送出'
  },
  en: {
    docTitle: 'MPC82G516 / 8051 Board Simulator · Single Board',
    modeSwitchAria: 'Simulation Mode Switcher',
    modeSingle: 'Single',
    modeDual: 'Dual',
    modeDualTitle: 'Switch to Dual-Board Interconnect Simulator',
    tipAssemble: 'Assemble source code (Ctrl+Enter)',
    tipRun: 'Run / Pause',
    tipStep: 'Single-step one instruction (F10)',
    tipReset: 'Reset MCU and timers',
    tipClock: 'Oscillator frequency (12T mode)',
    tipSpeed: 'Simulation speed multiplier',
    tipTheme: 'Toggle LED & 7-segment display color',
    tipHwSettings: 'Simulation speed & LED display settings',
    lblSimSpeed: 'Sim Speed',
    lblLedTheme: 'LED / 7-Seg Color',
    langAria: 'Switch Language',
    tipGuide: 'Board operation & user guide',
    btnGuideLabel: 'Guide',
    tipSaveBadge: 'Code is automatically saved in this browser',
    tipDebugToggle: 'Show or hide Registers, PC, RAM & Disassembly panel',
    btnClearCode: 'CLEAR',
    tipClearCode: 'Clear current source code',
    codePh: 'Paste Keil A51 assembly code here...',
    tipKeyMode: 'Toggle Direct 16-key (P2+P3) or 4x4 Matrix (P2)',
    tipBounce: 'Simulate ~10ms mechanical switch bounce on press/release',
    tipRelease: 'Release all latched keys',
    keypadHintRight: 'Left-click=Momentary · Right/Shift=Latch · Keys 1-8 / Q-I',
    footerCopy: '© 2026 8051 / MPC82G516 Simulator · Unofficial Educational & Practice Tool',
    footerGuide: 'Guide',
    footerPrivacy: 'Privacy & Info',
    footerContact: 'Anonymous Feedback',
    welcomeTitle: 'Welcome to 8051 / MPC82G516 Simulator',
    closeAria: 'Close',
    welcomeIntro: 'Choose your simulation workspace (you can switch between Single / Dual anytime at the top-left):',
    mcSingleTitle: 'Single-Board Simulator',
    mcSingleDesc: 'One MPC82G516 board with code editor, 7-segment display, LEDs, 16-key pad, and Debug panel side-by-side for everyday assembly practice.',
    mcSingleCta: 'Enter Single Board →',
    mcDualTitle: 'Dual-Board Interconnect',
    mcDualDesc: 'Two 8051 boards running in lock-step with visual pin-to-pin wiring — ideal for external counters, interrupts, and UART communication.',
    mcDualCta: 'Enter Dual Board →',
    welcomeRemember: 'Remember my choice (auto-open next time)',
    guideTitle: '8051 SINGLE-BOARD SIMULATOR GUIDE',
    gtabStart: 'Quick Start',
    gtabHw: 'Hardware & Keypad',
    gtabDebug: 'Debug & Shortcuts',
    gtabPrivacy: 'About & Privacy',
    gpaneStartHtml:
      '<ol class="guide-steps">' +
      '<li><b>Write or Load Code</b>: Paste Keil A51 assembly into the left editor or click <code>OPEN .ASM/.TXT</code>. Your code is auto-saved locally in your browser.</li>' +
      '<li><b>Assemble</b>: Press <code>ASSEMBLE</code> (or <span class="kbd">Ctrl</span> + <span class="kbd">Enter</span>) and check the console below for byte count or syntax errors.</li>' +
      '<li><b>Run & Observe</b>: Press <code>RUN</code> for real-time execution, or <code>STEP</code> (<span class="kbd">F10</span>) to step one instruction at a time.</li>' +
      '<li><b>Dual-Board Mode</b>: Click <b>Dual</b> at the top-left anytime to test pin-to-pin wiring, counters, or UART between two 8051 boards.</li>' +
      '</ol>',
    gpaneHwHtml:
      '<div class="guide-card">' +
      '<b>On-Board Peripherals (Active-Low 0 = ON, BIT0 = Left)</b><br>' +
      '• <b>4-DIGIT 7-SEG</b>: P0 drives segments; P4 (0E8H) selects digit scan.<br>' +
      '• <b>8x LED</b>: Mapped to P1.0 (left) through P1.7 (right). Toggle Red / Mono LEDs at the top bar.<br>' +
      '• <b>16-KEY</b>: Supports Direct (P2+P3) and 4×4 Matrix (P2) modes, plus optional ~10ms switch bounce.' +
      '</div>' +
      '<div class="guide-card">' +
      '<b>Keypad Controls</b><br>' +
      '• <b>Left-click</b>: Momentary press; <b>Right-click or Shift+click</b>: Latch key (click <code>RELEASE ALL</code> to unlatch).<br>' +
      '• When focus is outside the editor, press keyboard keys <span class="kbd">1</span>–<span class="kbd">8</span> and <span class="kbd">Q</span>–<span class="kbd">I</span>.' +
      '</div>',
    gpaneDebugHtml:
      '<div class="guide-card">' +
      '<b>Collapsible Debug Panel</b><br>' +
      'Click <code>DEBUG: ON / OFF</code> in the editor toolbar to show or hide Registers, PC, Flags, RAM, and Disassembly (shown by default). Your preference is saved automatically.' +
      '</div>' +
      '<div class="guide-card">' +
      '<b>Keyboard Shortcuts & Breakpoints</b><br>' +
      '• <span class="kbd">Ctrl</span> + <span class="kbd">Enter</span>: Assemble code.<br>' +
      '• <span class="kbd">F10</span>: Step one instruction.<br>' +
      '• <span class="kbd">Esc</span>: Close any open modal.<br>' +
      '• <b>Breakpoints</b>: Click any line number in the editor gutter to toggle a breakpoint.' +
      '</div>',
    gpanePrivacyHtml:
      '<div class="guide-card">' +
      '<b>Unofficial Educational Tool</b><br>' +
      'This web simulator is an independent personal project created for learning and practicing 8051 / MPC82G516 programming. All product names and trademarks belong to their respective owners.' +
      '</div>' +
      '<div class="guide-card">' +
      '<b>Local Storage & Anonymous Analytics</b><br>' +
      '• Your assembly source code and UI settings are stored strictly in your browser\'s local <code>localStorage</code> and never uploaded.<br>' +
      '• Google Analytics 4 and Microsoft Clarity are used for anonymous UX analytics; all fields in the feedback form are privacy-masked.' +
      '</div>',
    guideToContact: 'Found an issue? Send anonymous feedback',
    guideGotIt: 'Got it',
    contactTitle: 'Anonymous Feedback / Contact',
    cfNote: 'No login required and completely anonymous. Your message goes directly to the maintainer.',
    cfCatLabel: 'Category',
    cfCatBug: 'Bug Report',
    cfCatFeat: 'Feature Request',
    cfCatQ: 'Usage Question',
    cfCatOther: 'Other',
    cfMsgLabel: 'Message *',
    cfMsgPh: 'Describe the issue, suggestion, or question…',
    cfReplyLabel: 'Contact Info (Optional — leave blank to stay anonymous)',
    cfReplyPh: 'Optional email or handle if you would like a reply',
    cfCancel: 'Cancel',
    cfSubmit: 'Send Anonymously'
  }
};

/* ============================================================================
   DEFAULT SFR & BIT DEFINITIONS (8051 / 8052 / Megawin MPC82G516)
   ============================================================================ */
const DEFAULT_SFRS = {
  P0: 0x80, SP: 0x81, DPL: 0x82, DPH: 0x83, PCON: 0x87,
  TCON: 0x88, TMOD: 0x89, TL0: 0x8A, TL1: 0x8B, TH0: 0x8C, TH1: 0x8D, AUXR: 0x8E,
  P1: 0x90, P1M0: 0x91, P1M1: 0x92, P0M0: 0x93, P0M1: 0x94, P2M0: 0x95, P2M1: 0x96,
  SCON: 0x98, SBUF: 0x99,
  P2: 0xA0, AUXR1: 0xA2, AUXR2: 0xA6,
  IE: 0xA8, SADDR: 0xA9,
  P3: 0xB0, P3M0: 0xB1, P3M1: 0xB2, P4M0: 0xB3, P4M1: 0xB4,
  IP: 0xB8, SADEN: 0xB9,
  T2CON: 0xC8, T2MOD: 0xC9, RCAP2L: 0xCA, RCAP2H: 0xCB, TL2: 0xCC, TH2: 0xCD,
  PSW: 0xD0,
  ACC: 0xE0, WDTCR: 0xE1,
  P4: 0xE8,
  B: 0xF0,
  AR0: 0x00, AR1: 0x01, AR2: 0x02, AR3: 0x03, AR4: 0x04, AR5: 0x05, AR6: 0x06, AR7: 0x07
};

const DEFAULT_BITS = {
  // TCON (88H)
  IT0: 0x88, IE0: 0x89, IT1: 0x8A, IE1: 0x8B, TR0: 0x8C, TF0: 0x8D, TR1: 0x8E, TF1: 0x8F,
  // SCON (98H)
  RI: 0x98, TI: 0x99, RB8: 0x9A, TB8: 0x9B, REN: 0x9C, SM2: 0x9D, SM1: 0x9E, SM0: 0x9F,
  // IE (A8H)
  EX0: 0xA8, ET0: 0xA9, EX1: 0xAA, ET1: 0xAB, ES: 0xAC, ET2: 0xAD, EA: 0xAF,
  // P3 alternate functions (B0H)
  RXD: 0xB0, TXD: 0xB1, INT0: 0xB2, INT1: 0xB3, T0: 0xB4, T1: 0xB5, WR: 0xB6, RD: 0xB7,
  // IP (B8H)
  PX0: 0xB8, PT0: 0xB9, PX1: 0xBA, PT1: 0xBB, PS: 0xBC, PT2: 0xBD,
  // T2CON (C8H)
  CP_RL2: 0xC8, C_T2: 0xC9, TR2: 0xCA, EXEN2: 0xCB, TCLK: 0xCC, RCLK: 0xCD, EXF2: 0xCE, TF2: 0xCF,
  // PSW (D0H)
  P: 0xD0, F1: 0xD1, OV: 0xD2, RS0: 0xD3, RS1: 0xD4, F0: 0xD5, AC: 0xD6, CY: 0xD7
};

/* ============================================================================
   KEIL A51 TWO-PASS ASSEMBLER
   ============================================================================ */
class Assembler8051 {
  constructor() {
    this.mnemonics = new Set([
      'NOP','AJMP','LJMP','SJMP','JMP','ACALL','LCALL','RET','RETI',
      'RR','RRC','RL','RLC','SWAP','INC','DEC','ADD','ADDC','SUBB',
      'MUL','DIV','DA','ANL','ORL','XRL','CLR','CPL','SETB',
      'MOV','MOVX','MOVC','PUSH','POP','XCH','XCHD',
      'JB','JNB','JBC','JC','JNC','JZ','JNZ','CJNE','DJNZ'
    ]);
    this.directives = new Set([
      'ORG','EQU','SET','DATA','IDATA','XDATA','CODE','BIT',
      'DB','DW','DS','END','USING','CSEG','DSEG','BSEG','ISEG','XSEG',
      'NAME','PUBLIC','EXTRN','EXTERN','SEGMENT','RSEG','INCLUDE'
    ]);
  }

  stripComment(line) {
    let inSingle = false, inDouble = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === "'" && !inDouble) inSingle = !inSingle;
      else if (ch === '"' && !inSingle) inDouble = !inDouble;
      else if (ch === ';' && !inSingle && !inDouble) return line.slice(0, i);
    }
    return line;
  }

  splitArgs(str) {
    const args = [];
    let cur = '';
    let inSingle = false, inDouble = false, depth = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === "'" && !inDouble) { inSingle = !inSingle; cur += ch; }
      else if (ch === '"' && !inSingle) { inDouble = !inDouble; cur += ch; }
      else if (!inSingle && !inDouble) {
        if (ch === '(') { depth++; cur += ch; }
        else if (ch === ')') { depth--; cur += ch; }
        else if (ch === ',' && depth === 0) { args.push(cur.trim()); cur = ''; }
        else cur += ch;
      } else cur += ch;
    }
    if (cur.trim().length > 0 || args.length > 0) args.push(cur.trim());
    return args;
  }

  parseLine(rawLine, lineNo) {
    const clean = this.stripComment(rawLine).trim();
    if (!clean) return null;
    if (clean.startsWith('$')) return null; // Ignore Keil $INCLUDE / $NOMOD51 / $MOD51

    // Check EQU / DATA / BIT / CODE / SET / IDATA without colon:  NAME EQU EXPR
    const equMatch = clean.match(/^([A-Za-z_?@][A-Za-z0-9_?@]*)\s+(EQU|SET|DATA|IDATA|XDATA|CODE|BIT)\s+(.+)$/i);
    if (equMatch) {
      return {
        lineNo,
        label: equMatch[1].toUpperCase(),
        op: equMatch[2].toUpperCase(),
        rawArgs: equMatch[3].trim(),
        args: [equMatch[3].trim()]
      };
    }

    let rest = clean;
    let label = null;

    // Label with colon
    const colonIdx = rest.indexOf(':');
    if (colonIdx > 0) {
      const candidate = rest.slice(0, colonIdx).trim();
      if (/^[A-Za-z_?@][A-Za-z0-9_?@]*$/.test(candidate)) {
        label = candidate.toUpperCase();
        rest = rest.slice(colonIdx + 1).trim();
      }
    }

    if (!rest) {
      return { lineNo, label, op: null, rawArgs: '', args: [] };
    }

    // Split first token
    const m = rest.match(/^([A-Za-z_?@][A-Za-z0-9_?@]*)(?:\s+(.*))?$/);
    if (!m) {
      throw new Error(tr(`Line ${lineNo}: 無法解析語法 "${clean}"`, `Line ${lineNo}: Syntax error "${clean}"`));
    }

    let first = m[1].toUpperCase();
    let tail = (m[2] || '').trim();

    // Handle label WITHOUT colon before directive/mnemonic (e.g. TABLE DB 0C0H, ...)
    if (!label && !this.mnemonics.has(first) && !this.directives.has(first)) {
      if (!tail) {
        return { lineNo, label: first, op: null, rawArgs: '', args: [] };
      }
      const m2 = tail.match(/^([A-Za-z_?@][A-Za-z0-9_?@]*)(?:\s+(.*))?$/);
      if (m2 && (this.mnemonics.has(m2[1].toUpperCase()) || this.directives.has(m2[1].toUpperCase()))) {
        label = first;
        first = m2[1].toUpperCase();
        tail = (m2[2] || '').trim();
      }
    }

    return {
      lineNo,
      label,
      op: first,
      rawArgs: tail,
      args: tail ? this.splitArgs(tail) : []
    };
  }

  tokenizeExpr(expr) {
    const tokens = [];
    let i = 0;
    const s = expr.trim();
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === "'" || ch === '"') {
        const q = ch;
        let j = i + 1, str = '';
        while (j < s.length && s[j] !== q) { str += s[j++]; }
        if (j >= s.length) throw new Error(tr(`未閉合的字元常數: ${expr}`, `Unterminated character literal: ${expr}`));
        let val = 0;
        for (let k = 0; k < str.length; k++) val = (val << 8) | (str.charCodeAt(k) & 0xFF);
        tokens.push({ type: 'NUM', val });
        i = j + 1;
        continue;
      }
      if (ch === '$') {
        tokens.push({ type: 'PC' });
        i++;
        continue;
      }
      if ('+-*/()~&|^'.includes(ch)) {
        tokens.push({ type: 'OP', val: ch });
        i++;
        continue;
      }
      if (ch === '<' && s[i+1] === '<') { tokens.push({ type: 'OP', val: 'SHL' }); i += 2; continue; }
      if (ch === '>' && s[i+1] === '>') { tokens.push({ type: 'OP', val: 'SHR' }); i += 2; continue; }
      if (ch === '%') { tokens.push({ type: 'OP', val: 'MOD' }); i++; continue; }

      // Number or identifier
      let j = i;
      while (j < s.length && /[A-Za-z0-9_?@.]/.test(s[j])) j++;
      if (j === i) throw new Error(tr(`無效字元 "${ch}" 於運算式 "${expr}"`, `Invalid character "${ch}" in expression "${expr}"`));
      const word = s.slice(i, j);
      const up = word.toUpperCase();
      i = j;

      if (['MOD','SHL','SHR','AND','OR','XOR','NOT','HIGH','LOW'].includes(up)) {
        tokens.push({ type: 'OP', val: up });
      } else if (/^0X[0-9A-F]+$/i.test(word)) {
        tokens.push({ type: 'NUM', val: parseInt(word.slice(2), 16) });
      } else if (/^0B[01]+$/i.test(word)) {
        tokens.push({ type: 'NUM', val: parseInt(word.slice(2), 2) });
      } else if (/^[0-9][0-9A-F]*H$/i.test(word)) {
        tokens.push({ type: 'NUM', val: parseInt(word.slice(0, -1), 16) });
      } else if (/^[01]+B$/i.test(word)) {
        tokens.push({ type: 'NUM', val: parseInt(word.slice(0, -1), 2) });
      } else if (/^[0-7]+[OQ]$/i.test(word)) {
        tokens.push({ type: 'NUM', val: parseInt(word.slice(0, -1), 8) });
      } else if (/^[0-9]+D?$/i.test(word)) {
        tokens.push({ type: 'NUM', val: parseInt(word.replace(/D$/i, ''), 10) });
      } else {
        tokens.push({ type: 'SYM', val: up });
      }
    }
    return tokens;
  }

  evalExpr(expr, symbols, pc, allowUndefined) {
    const tokens = this.tokenizeExpr(expr);
    let pos = 0;
    let hasUndefined = false;

    const peek = () => tokens[pos];
    const next = () => tokens[pos++];

    const parseOr = () => {
      let left = parseXor();
      while (peek() && peek().type === 'OP' && (peek().val === 'OR' || peek().val === '|')) {
        next();
        left = (left | parseXor()) & 0xFFFF;
      }
      return left;
    };
    const parseXor = () => {
      let left = parseAnd();
      while (peek() && peek().type === 'OP' && (peek().val === 'XOR' || peek().val === '^')) {
        next();
        left = (left ^ parseAnd()) & 0xFFFF;
      }
      return left;
    };
    const parseAnd = () => {
      let left = parseShift();
      while (peek() && peek().type === 'OP' && (peek().val === 'AND' || peek().val === '&')) {
        next();
        left = (left & parseShift()) & 0xFFFF;
      }
      return left;
    };
    const parseShift = () => {
      let left = parseAdd();
      while (peek() && peek().type === 'OP' && (peek().val === 'SHL' || peek().val === 'SHR')) {
        const op = next().val;
        const r = parseAdd();
        left = op === 'SHL' ? (left << r) : (left >>> r);
      }
      return left;
    };
    const parseAdd = () => {
      let left = parseMul();
      while (peek() && peek().type === 'OP' && (peek().val === '+' || peek().val === '-')) {
        const op = next().val;
        const r = parseMul();
        left = op === '+' ? (left + r) : (left - r);
      }
      return left;
    };
    const parseMul = () => {
      let left = parseUnary();
      while (peek() && peek().type === 'OP' && (peek().val === '*' || peek().val === '/' || peek().val === 'MOD')) {
        const op = next().val;
        const r = parseUnary();
        if (op === '*') left = left * r;
        else if (op === '/') left = r === 0 ? 0 : Math.trunc(left / r);
        else left = r === 0 ? 0 : (left % r);
      }
      return left;
    };
    const parseUnary = () => {
      const t = peek();
      if (t && t.type === 'OP') {
        if (t.val === '+') { next(); return parseUnary(); }
        if (t.val === '-') { next(); return -parseUnary(); }
        if (t.val === 'NOT' || t.val === '~') { next(); return (~parseUnary()) & 0xFFFF; }
        if (t.val === 'HIGH') { next(); return (parseUnary() >> 8) & 0xFF; }
        if (t.val === 'LOW') { next(); return parseUnary() & 0xFF; }
      }
      return parsePrimary();
    };
    const parsePrimary = () => {
      const t = next();
      if (!t) throw new Error(tr(`運算式不完整: "${expr}"`, `Incomplete expression: "${expr}"`));
      if (t.type === 'NUM') return t.val;
      if (t.type === 'PC') return pc;
      if (t.type === 'SYM') {
        if (Object.prototype.hasOwnProperty.call(symbols, t.val)) {
          return symbols[t.val];
        }
        if (allowUndefined) {
          hasUndefined = true;
          return 0;
        }
        throw new Error(tr(`未定義的符號 "${t.val}"`, `Undefined symbol "${t.val}"`));
      }
      if (t.type === 'OP' && t.val === '(') {
        const v = parseOr();
        const close = next();
        if (!close || close.val !== ')') throw new Error(tr(`缺少右括號: "${expr}"`, `Missing closing parenthesis: "${expr}"`));
        return v;
      }
      throw new Error(tr(`無效的運算元 "${t.val}" 於 "${expr}"`, `Invalid operand "${t.val}" in "${expr}"`));
    };

    const val = parseOr();
    if (pos < tokens.length) throw new Error(tr(`多餘的語彙 "${tokens[pos].val}" 於 "${expr}"`, `Unexpected token "${tokens[pos].val}" in "${expr}"`));
    return { val, hasUndefined };
  }

  evalBit(expr, symbols, bitSymbols, pc, allowUndefined) {
    const s = expr.trim().toUpperCase();
    if (Object.prototype.hasOwnProperty.call(bitSymbols, s)) {
      return bitSymbols[s];
    }
    const dotIdx = s.indexOf('.');
    if (dotIdx > 0) {
      const left = s.slice(0, dotIdx).trim();
      const right = s.slice(dotIdx + 1).trim();
      let baseAddr;
      if (left === 'A') baseAddr = 0xE0;
      else baseAddr = this.evalExpr(left, symbols, pc, allowUndefined).val;
      const bitIdx = this.evalExpr(right, symbols, pc, allowUndefined).val;
      if (allowUndefined) return 0;
      if (bitIdx < 0 || bitIdx > 7) throw new Error(tr(`位元索引超出 0–7: "${expr}"`, `Bit index out of range 0–7: "${expr}"`));
      if (baseAddr >= 0x20 && baseAddr <= 0x2F) {
        return (baseAddr - 0x20) * 8 + bitIdx;
      }
      if (baseAddr >= 0x80 && baseAddr <= 0xFF && (baseAddr % 8 === 0)) {
        return baseAddr + bitIdx;
      }
      throw new Error(tr(`位址 ${baseAddr.toString(16).toUpperCase()}H 不支援位元定址: "${expr}"`, `Address ${baseAddr.toString(16).toUpperCase()}H is not bit-addressable: "${expr}"`));
    }
    const res = this.evalExpr(s, symbols, pc, allowUndefined);
    return res.val & 0xFF;
  }

  classifyOp(raw) {
    const s = raw.trim();
    const up = s.toUpperCase().replace(/\s+/g, '');
    if (up === 'A') return { kind: 'A' };
    if (up === 'AB') return { kind: 'AB' };
    if (up === 'C') return { kind: 'C' };
    if (up === 'DPTR') return { kind: 'DPTR' };
    if (up === '@DPTR') return { kind: '@DPTR' };
    if (up === '@A+DPTR') return { kind: '@A+DPTR' };
    if (up === '@A+PC') return { kind: '@A+PC' };
    if (/^R[0-7]$/.test(up)) return { kind: 'Rn', reg: parseInt(up[1], 10) };
    if (up === '@R0') return { kind: '@Ri', reg: 0 };
    if (up === '@R1') return { kind: '@Ri', reg: 1 };
    if (s.startsWith('#')) return { kind: 'IMM', expr: s.slice(1).trim() };
    if (s.startsWith('/')) return { kind: 'NBIT', expr: s.slice(1).trim() };
    return { kind: 'EXPR', expr: s };
  }

  encodeInstruction(stmt, pc, symbols, bitSymbols, pass) {
    const op = stmt.op;
    const args = stmt.args;
    const allowUndef = pass === 1;
    const ev = (e) => this.evalExpr(e, symbols, pc, allowUndef).val;
    const evBit = (e) => this.evalBit(e, symbols, bitSymbols, pc, allowUndef);
    const relByte = (target, instLen) => {
      if (pass === 1) return 0;
      const diff = target - (pc + instLen);
      if (diff < -128 || diff > 127) {
        throw new Error(tr(`相對跳躍超出範圍 (${diff} bytes)，請改用 LJMP 或調整距離`, `Relative jump out of range (${diff} bytes); use LJMP or shorten distance`));
      }
      return diff & 0xFF;
    };
    const needArgs = (n) => {
      if (args.length !== n) throw new Error(tr(`指令 ${op} 需要 ${n} 個運算元，目前提供 ${args.length} 個`, `Instruction ${op} expects ${n} operand(s), got ${args.length}`));
    };

    const ops = args.map(a => this.classifyOp(a));

    switch (op) {
      case 'NOP': needArgs(0); return [0x00];
      case 'RET': needArgs(0); return [0x22];
      case 'RETI': needArgs(0); return [0x32];

      case 'RR': needArgs(1); if (ops[0].kind !== 'A') throw new Error(tr('RR 僅支援 A', 'RR only supports A')); return [0x03];
      case 'RRC': needArgs(1); if (ops[0].kind !== 'A') throw new Error(tr('RRC 僅支援 A', 'RRC only supports A')); return [0x13];
      case 'RL': needArgs(1); if (ops[0].kind !== 'A') throw new Error(tr('RL 僅支援 A', 'RL only supports A')); return [0x23];
      case 'RLC': needArgs(1); if (ops[0].kind !== 'A') throw new Error(tr('RLC 僅支援 A', 'RLC only supports A')); return [0x33];
      case 'SWAP': needArgs(1); if (ops[0].kind !== 'A') throw new Error(tr('SWAP 僅支援 A', 'SWAP only supports A')); return [0xC4];
      case 'DA': needArgs(1); if (ops[0].kind !== 'A') throw new Error(tr('DA 僅支援 A', 'DA only supports A')); return [0xD4];
      case 'MUL': needArgs(1); if (ops[0].kind !== 'AB') throw new Error(tr('MUL 僅支援 AB', 'MUL only supports AB')); return [0xA4];
      case 'DIV': needArgs(1); if (ops[0].kind !== 'AB') throw new Error(tr('DIV 僅支援 AB', 'DIV only supports AB')); return [0x84];

      case 'LJMP': {
        needArgs(1);
        const addr = ev(ops[0].expr) & 0xFFFF;
        return [0x02, (addr >> 8) & 0xFF, addr & 0xFF];
      }
      case 'LCALL': {
        needArgs(1);
        const addr = ev(ops[0].expr) & 0xFFFF;
        return [0x12, (addr >> 8) & 0xFF, addr & 0xFF];
      }
      case 'AJMP':
      case 'ACALL': {
        needArgs(1);
        const base = op === 'AJMP' ? 0x01 : 0x11;
        if (pass === 1) return [base, 0x00];
        const target = ev(ops[0].expr) & 0xFFFF;
        const nextPC = (pc + 2) & 0xFFFF;
        if ((target & 0xF800) !== (nextPC & 0xF800)) {
          throw new Error(tr(`${op} 目標位址 ${target.toString(16).toUpperCase()}H 超出同 2KB 頁面，請改用 ${op === 'AJMP' ? 'LJMP' : 'LCALL'}`, `${op} target ${target.toString(16).toUpperCase()}H outside 2KB page; use ${op === 'AJMP' ? 'LJMP' : 'LCALL'}`));
        }
        return [base | ((target >> 3) & 0xE0), target & 0xFF];
      }
      case 'SJMP': needArgs(1); return [0x80, relByte(ev(ops[0].expr), 2)];
      case 'JC': needArgs(1); return [0x40, relByte(ev(ops[0].expr), 2)];
      case 'JNC': needArgs(1); return [0x50, relByte(ev(ops[0].expr), 2)];
      case 'JZ': needArgs(1); return [0x60, relByte(ev(ops[0].expr), 2)];
      case 'JNZ': needArgs(1); return [0x70, relByte(ev(ops[0].expr), 2)];
      case 'JMP': needArgs(1); if (ops[0].kind !== '@A+DPTR') throw new Error(tr('JMP 僅支援 @A+DPTR', 'JMP only supports @A+DPTR')); return [0x73];

      case 'JB': needArgs(2); return [0x20, evBit(ops[0].expr), relByte(ev(ops[1].expr), 3)];
      case 'JNB': needArgs(2); return [0x30, evBit(ops[0].expr), relByte(ev(ops[1].expr), 3)];
      case 'JBC': needArgs(2); return [0x10, evBit(ops[0].expr), relByte(ev(ops[1].expr), 3)];

      case 'PUSH': needArgs(1); return [0xC0, ev(ops[0].expr) & 0xFF];
      case 'POP': needArgs(1); return [0xD0, ev(ops[0].expr) & 0xFF];

      case 'INC': {
        needArgs(1);
        const o = ops[0];
        if (o.kind === 'A') return [0x04];
        if (o.kind === 'DPTR') return [0xA3];
        if (o.kind === 'Rn') return [0x08 + o.reg];
        if (o.kind === '@Ri') return [0x06 + o.reg];
        if (o.kind === 'EXPR') return [0x05, ev(o.expr) & 0xFF];
        throw new Error(tr(`INC 不支援的運算元: ${args[0]}`, `Unsupported operand for INC: ${args[0]}`));
      }
      case 'DEC': {
        needArgs(1);
        const o = ops[0];
        if (o.kind === 'A') return [0x14];
        if (o.kind === 'Rn') return [0x18 + o.reg];
        if (o.kind === '@Ri') return [0x16 + o.reg];
        if (o.kind === 'EXPR') return [0x15, ev(o.expr) & 0xFF];
        throw new Error(tr(`DEC 不支援的運算元: ${args[0]}`, `Unsupported operand for DEC: ${args[0]}`));
      }

      case 'CLR': {
        needArgs(1);
        const o = ops[0];
        if (o.kind === 'A') return [0xE4];
        if (o.kind === 'C') return [0xC3];
        return [0xC2, evBit(o.expr)];
      }
      case 'SETB': {
        needArgs(1);
        const o = ops[0];
        if (o.kind === 'C') return [0xD3];
        return [0xD2, evBit(o.expr)];
      }
      case 'CPL': {
        needArgs(1);
        const o = ops[0];
        if (o.kind === 'A') return [0xF4];
        if (o.kind === 'C') return [0xB3];
        return [0xB2, evBit(o.expr)];
      }

      case 'ADD':
      case 'ADDC':
      case 'SUBB': {
        needArgs(2);
        if (ops[0].kind !== 'A') throw new Error(tr(`${op} 第一運算元必須為 A`, `${op} first operand must be A`));
        const base = op === 'ADD' ? 0x20 : (op === 'ADDC' ? 0x30 : 0x90);
        const s = ops[1];
        if (s.kind === 'IMM') return [base + 0x04, ev(s.expr) & 0xFF];
        if (s.kind === 'EXPR') return [base + 0x05, ev(s.expr) & 0xFF];
        if (s.kind === '@Ri') return [base + 0x06 + s.reg];
        if (s.kind === 'Rn') return [base + 0x08 + s.reg];
        throw new Error(tr(`${op} 不支援的第二運算元: ${args[1]}`, `Unsupported second operand for ${op}: ${args[1]}`));
      }

      case 'ORL':
      case 'ANL':
      case 'XRL': {
        needArgs(2);
        const base = op === 'ORL' ? 0x40 : (op === 'ANL' ? 0x50 : 0x60);
        const d = ops[0], s = ops[1];
        if (d.kind === 'A') {
          if (s.kind === 'IMM') return [base + 0x04, ev(s.expr) & 0xFF];
          if (s.kind === 'EXPR') return [base + 0x05, ev(s.expr) & 0xFF];
          if (s.kind === '@Ri') return [base + 0x06 + s.reg];
          if (s.kind === 'Rn') return [base + 0x08 + s.reg];
        }
        if (d.kind === 'EXPR') {
          const dir = ev(d.expr) & 0xFF;
          if (s.kind === 'A') return [base + 0x02, dir];
          if (s.kind === 'IMM') return [base + 0x03, dir, ev(s.expr) & 0xFF];
        }
        if (d.kind === 'C' && op !== 'XRL') {
          if (s.kind === 'NBIT') return [op === 'ORL' ? 0xA0 : 0xB0, evBit(s.expr)];
          return [op === 'ORL' ? 0x72 : 0x82, evBit(s.expr)];
        }
        throw new Error(tr(`${op} 不支援的運算元組合: ${args[0]}, ${args[1]}`, `Unsupported operands for ${op}: ${args[0]}, ${args[1]}`));
      }

      case 'MOV': {
        needArgs(2);
        const d = ops[0], s = ops[1];
        if (d.kind === 'A') {
          if (s.kind === 'IMM') return [0x74, ev(s.expr) & 0xFF];
          if (s.kind === 'EXPR') return [0xE5, ev(s.expr) & 0xFF];
          if (s.kind === '@Ri') return [0xE6 + s.reg];
          if (s.kind === 'Rn') return [0xE8 + s.reg];
        }
        if (d.kind === 'Rn') {
          if (s.kind === 'A') return [0xF8 + d.reg];
          if (s.kind === 'IMM') return [0x78 + d.reg, ev(s.expr) & 0xFF];
          if (s.kind === 'EXPR') return [0xA8 + d.reg, ev(s.expr) & 0xFF];
        }
        if (d.kind === '@Ri') {
          if (s.kind === 'A') return [0xF6 + d.reg];
          if (s.kind === 'IMM') return [0x76 + d.reg, ev(s.expr) & 0xFF];
          if (s.kind === 'EXPR') return [0xA6 + d.reg, ev(s.expr) & 0xFF];
        }
        if (d.kind === 'DPTR' && s.kind === 'IMM') {
          const v = ev(s.expr) & 0xFFFF;
          return [0x90, (v >> 8) & 0xFF, v & 0xFF];
        }
        if (d.kind === 'C') {
          return [0xA2, evBit(s.expr)];
        }
        if (s.kind === 'C') {
          return [0x92, evBit(d.expr)];
        }
        if (d.kind === 'EXPR') {
          const dir = ev(d.expr) & 0xFF;
          if (s.kind === 'A') return [0xF5, dir];
          if (s.kind === 'Rn') return [0x88 + s.reg, dir];
          if (s.kind === '@Ri') return [0x86 + s.reg, dir];
          if (s.kind === 'IMM') return [0x75, dir, ev(s.expr) & 0xFF];
          if (s.kind === 'EXPR') return [0x85, ev(s.expr) & 0xFF, dir]; // Note: opcode 85H is src, dst!
        }
        throw new Error(tr(`MOV 不支援的運算元組合: ${args[0]}, ${args[1]}`, `Unsupported operands for MOV: ${args[0]}, ${args[1]}`));
      }

      case 'MOVC': {
        needArgs(2);
        if (ops[0].kind !== 'A') throw new Error(tr('MOVC 第一運算元必須為 A', 'MOVC first operand must be A'));
        if (ops[1].kind === '@A+DPTR') return [0x93];
        if (ops[1].kind === '@A+PC') return [0x83];
        throw new Error(tr(`MOVC 不支援: ${args[1]}`, `Unsupported operand for MOVC: ${args[1]}`));
      }

      case 'MOVX': {
        needArgs(2);
        const d = ops[0], s = ops[1];
        if (d.kind === 'A' && s.kind === '@DPTR') return [0xE0];
        if (d.kind === 'A' && s.kind === '@Ri') return [0xE2 + s.reg];
        if (d.kind === '@DPTR' && s.kind === 'A') return [0xF0];
        if (d.kind === '@Ri' && s.kind === 'A') return [0xF2 + d.reg];
        throw new Error(tr(`MOVX 不支援: ${args[0]}, ${args[1]}`, `Unsupported operands for MOVX: ${args[0]}, ${args[1]}`));
      }

      case 'XCH': {
        needArgs(2);
        if (ops[0].kind !== 'A') throw new Error(tr('XCH 第一運算元必須為 A', 'XCH first operand must be A'));
        const s = ops[1];
        if (s.kind === 'EXPR') return [0xC5, ev(s.expr) & 0xFF];
        if (s.kind === '@Ri') return [0xC6 + s.reg];
        if (s.kind === 'Rn') return [0xC8 + s.reg];
        throw new Error(tr(`XCH 不支援: ${args[1]}`, `Unsupported operand for XCH: ${args[1]}`));
      }

      case 'XCHD': {
        needArgs(2);
        if (ops[0].kind !== 'A' || ops[1].kind !== '@Ri') throw new Error(tr('XCHD 僅支援 A, @R0 或 A, @R1', 'XCHD only supports A, @R0 or A, @R1'));
        return [0xD6 + ops[1].reg];
      }

      case 'DJNZ': {
        needArgs(2);
        const d = ops[0], target = ev(ops[1].expr);
        if (d.kind === 'Rn') return [0xD8 + d.reg, relByte(target, 2)];
        if (d.kind === 'EXPR') return [0xD5, ev(d.expr) & 0xFF, relByte(target, 3)];
        throw new Error(tr(`DJNZ 不支援: ${args[0]}`, `Unsupported operand for DJNZ: ${args[0]}`));
      }

      case 'CJNE': {
        needArgs(3);
        const a = ops[0], b = ops[1], target = ev(ops[2].expr);
        const rel = relByte(target, 3);
        if (a.kind === 'A' && b.kind === 'IMM') return [0xB4, ev(b.expr) & 0xFF, rel];
        if (a.kind === 'A' && b.kind === 'EXPR') return [0xB5, ev(b.expr) & 0xFF, rel];
        if (a.kind === '@Ri' && b.kind === 'IMM') return [0xB6 + a.reg, ev(b.expr) & 0xFF, rel];
        if (a.kind === 'Rn' && b.kind === 'IMM') return [0xB8 + a.reg, ev(b.expr) & 0xFF, rel];
        throw new Error(tr(`CJNE 不支援的運算元組合: ${args.join(', ')}`, `Unsupported operands for CJNE: ${args.join(', ')}`));
      }

      default:
        throw new Error(tr(`未知指令或語法: ${op}`, `Unknown instruction or syntax: ${op}`));
    }
  }

  assemble(source) {
    const rawLines = source.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
    const stmts = [];
    const errors = [];

    for (let i = 0; i < rawLines.length; i++) {
      try {
        const st = this.parseLine(rawLines[i], i + 1);
        if (st) stmts.push(st);
      } catch (e) {
        errors.push({ line: i + 1, message: e.message });
      }
    }
    if (errors.length > 0) return { ok: false, errors };

    const symbols = Object.assign({}, DEFAULT_SFRS);
    const bitSymbols = Object.assign({}, DEFAULT_BITS);
    const userRamSymbols = [];

    // Pass 1: Collect symbols & addresses
    let pc = 0;
    for (const st of stmts) {
      try {
        if (st.op === 'END') break;
        if (st.op === 'EQU' || st.op === 'SET' || st.op === 'DATA' || st.op === 'IDATA' || st.op === 'XDATA' || st.op === 'CODE') {
          const val = this.evalExpr(st.args[0], symbols, pc, false).val & 0xFFFF;
          symbols[st.label] = val;
          if ((st.op === 'EQU' || st.op === 'DATA' || st.op === 'IDATA') && val >= 0x00 && val <= 0x7F) {
            const existing = userRamSymbols.find(x => x.name === st.label);
            if (existing) existing.addr = val;
            else userRamSymbols.push({ name: st.label, addr: val });
          }
          continue;
        }
        if (st.op === 'BIT') {
          const bval = this.evalBit(st.args[0], symbols, bitSymbols, pc, false);
          bitSymbols[st.label] = bval;
          symbols[st.label] = bval;
          continue;
        }
        if (st.op === 'ORG') {
          pc = this.evalExpr(st.args[0], symbols, pc, false).val & 0xFFFF;
          if (st.label) symbols[st.label] = pc;
          continue;
        }
        if (['USING','CSEG','DSEG','BSEG','ISEG','XSEG','NAME','PUBLIC','EXTRN','EXTERN','SEGMENT','RSEG','INCLUDE'].includes(st.op)) {
          continue;
        }

        if (st.label) {
          symbols[st.label] = pc;
        }
        if (!st.op) continue;

        if (st.op === 'DB') {
          for (const a of st.args) {
            if ((a.startsWith('"') && a.endsWith('"')) || (a.startsWith("'") && a.endsWith("'") && a.length > 3)) {
              pc += a.length - 2;
            } else {
              pc += 1;
            }
          }
        } else if (st.op === 'DW') {
          pc += st.args.length * 2;
        } else if (st.op === 'DS') {
          pc += this.evalExpr(st.args[0], symbols, pc, false).val;
        } else {
          const bytes = this.encodeInstruction(st, pc, symbols, bitSymbols, 1);
          pc = (pc + bytes.length) & 0xFFFF;
        }
      } catch (e) {
        errors.push({ line: st.lineNo, message: `Line ${st.lineNo}: ${e.message}` });
      }
    }
    if (errors.length > 0) return { ok: false, errors };

    // Pass 2: Emit machine code
    const rom = new Uint8Array(65536);
    const pcToLine = new Int32Array(65536).fill(-1);
    const lineToPc = new Int32Array(rawLines.length + 2).fill(-1);
    const listing = [];
    let totalBytes = 0;

    pc = 0;
    for (const st of stmts) {
      try {
        if (st.op === 'END') break;
        if (['EQU','SET','DATA','IDATA','XDATA','CODE','BIT','USING','CSEG','DSEG','BSEG','ISEG','XSEG','NAME','PUBLIC','EXTRN','EXTERN','SEGMENT','RSEG','INCLUDE'].includes(st.op)) {
          continue;
        }
        if (st.op === 'ORG') {
          pc = this.evalExpr(st.args[0], symbols, pc, false).val & 0xFFFF;
          continue;
        }
        if (!st.op) continue;

        let bytes = [];
        if (st.op === 'DB') {
          for (const a of st.args) {
            if ((a.startsWith('"') && a.endsWith('"')) || (a.startsWith("'") && a.endsWith("'") && a.length > 3)) {
              const inner = a.slice(1, -1);
              for (let k = 0; k < inner.length; k++) bytes.push(inner.charCodeAt(k) & 0xFF);
            } else {
              bytes.push(this.evalExpr(a, symbols, pc, false).val & 0xFF);
            }
          }
        } else if (st.op === 'DW') {
          for (const a of st.args) {
            const v = this.evalExpr(a, symbols, pc, false).val & 0xFFFF;
            bytes.push((v >> 8) & 0xFF, v & 0xFF);
          }
        } else if (st.op === 'DS') {
          const n = this.evalExpr(st.args[0], symbols, pc, false).val;
          for (let k = 0; k < n; k++) bytes.push(0);
        } else {
          bytes = this.encodeInstruction(st, pc, symbols, bitSymbols, 2);
        }

        const startPc = pc;
        if (lineToPc[st.lineNo] === -1 && st.op !== 'DB' && st.op !== 'DW' && st.op !== 'DS') {
          lineToPc[st.lineNo] = startPc;
        }
        for (let i = 0; i < bytes.length; i++) {
          rom[(pc + i) & 0xFFFF] = bytes[i];
          if (i === 0 && st.op !== 'DB' && st.op !== 'DW' && st.op !== 'DS') {
            pcToLine[(pc + i) & 0xFFFF] = st.lineNo;
          }
        }
        listing.push({
          addr: startPc,
          bytes,
          lineNo: st.lineNo,
          text: rawLines[st.lineNo - 1].trim()
        });
        pc = (pc + bytes.length) & 0xFFFF;
        totalBytes += bytes.length;
      } catch (e) {
        errors.push({ line: st.lineNo, message: `Line ${st.lineNo}: ${e.message}` });
      }
    }

    if (errors.length > 0) return { ok: false, errors };
    return {
      ok: true,
      rom,
      pcToLine,
      lineToPc,
      listing,
      totalBytes,
      symbols,
      userRamSymbols
    };
  }
}

/* ============================================================================
   CYCLE-ACCURATE 8051 / MPC82G516 CPU CORE + HARDWARE INTERFACE
   ============================================================================ */
class CPU8051 {
  constructor() {
    this.rom = new Uint8Array(65536);
    this.iram = new Uint8Array(256);
    this.xram = new Uint8Array(65536);
    this.sfr = new Uint8Array(128);

    // SFR Offsets (addr - 0x80)
    this.P0 = 0x00; this.SP = 0x01; this.DPL = 0x02; this.DPH = 0x03; this.PCON = 0x07;
    this.TCON = 0x08; this.TMOD = 0x09; this.TL0 = 0x0A; this.TL1 = 0x0B; this.TH0 = 0x0C; this.TH1 = 0x0D;
    this.P1 = 0x10; this.SCON = 0x18; this.SBUF = 0x19;
    this.P2 = 0x20; this.IE = 0x28;
    this.P3 = 0x30; this.IP = 0x38;
    this.PSW = 0x50; this.ACC = 0x60; this.P4 = 0x68; this.B = 0x70;

    // Keypad state (16 keys)
    this.keyMode = 'direct'; // 'direct' (P2.0-7 + P3.0-7) | 'matrix' (4x4 on P2)
    this.bounceEnabled = true;
    this.cyclesPerMs = 1000; // SYSCLK/12 ticks per ms (1000 at 12MHz)
    this._clkRem = 0;        // MPC82G516 1T fractional SYSCLK remainder (0..11)
    this._lastIsrTicks = 0;
    this.keyPhysical = new Uint8Array(16); // 0=released, 1=pressed
    this.keyLatched = new Uint8Array(16);
    this.keyBounceEvents = Array.from({ length: 16 }, () => []);
    this.keyPressCycle = new Float64Array(16);
    this.keyReleaseAtCycle = new Float64Array(16);

    // Display POV accumulators (cleared per frame)
    this.ledOnCycles = new Float64Array(8);
    this.segOnCycles = new Float64Array(32); // 4 digits * 8 segments
    this.digitOnCycles = new Float64Array(4);
    this.frameCycles = 0;

    this.prevP3 = 0xFF;
    this.reset();
  }

  loadROM(romBytes) {
    this.rom.set(romBytes);
    this.reset();
  }

  reset() {
    this.iram.fill(0);
    this.xram.fill(0);
    this.sfr.fill(0);
    this.sfr[this.SP] = 0x07;
    this.sfr[this.P0] = 0xFF;
    this.sfr[this.P1] = 0xFF;
    this.sfr[this.P2] = 0xFF;
    this.sfr[this.P3] = 0xFF;
    this.sfr[this.P4] = 0xFF;

    this.pc = 0x0000;
    this.cycles = 0;
    this._clkRem = 0;
    this._lastIsrTicks = 0;
    this.isrStack = []; // stack of priority levels (0=low, 1=high)
    this.prevP3 = 0xFF;
    for (let i = 0; i < 16; i++) {
      if (this.keyReleaseAtCycle[i] > 0) {
        this.keyReleaseAtCycle[i] = 0;
        this.keyPhysical[i] = this.keyLatched[i];
      }
      this.keyPressCycle[i] = 0;
      this.keyBounceEvents[i] = [];
    }
    this.clearFrameAccum();
  }

  clearFrameAccum() {
    this.ledOnCycles.fill(0);
    this.segOnCycles.fill(0);
    this.digitOnCycles.fill(0);
    this.frameCycles = 0;
  }

  setKeyPhysical(idx, pressed, minHoldCycles = 0) {
    const newState = pressed ? 1 : 0;
    if (newState === 1) {
      this.keyReleaseAtCycle[idx] = 0;
      this.keyPressCycle[idx] = this.cycles;
    } else if (minHoldCycles > 0 && this.keyPhysical[idx] === 1) {
      const releaseAt = this.keyPressCycle[idx] + minHoldCycles;
      if (this.cycles < releaseAt) {
        this.keyReleaseAtCycle[idx] = releaseAt;
        return;
      }
      this.keyReleaseAtCycle[idx] = 0;
    } else {
      this.keyReleaseAtCycle[idx] = 0;
    }
    if (this.keyPhysical[idx] === newState) return;
    this.keyPhysical[idx] = newState;
    if (this.bounceEnabled) {
      // Realistic mechanical tact-switch bounce (press ~10-18ms, release ~12-22ms)
      const cpm = this.cyclesPerMs || 1000;
      const events = [];
      const count = 5 + 2 * Math.floor(Math.random() * 3); // 5, 7, or 9 transitions
      let t = this.cycles;
      let state = newState;
      for (let i = 0; i < count; i++) {
        const stepMs = (i % 2 === 0 ? 1.0 : 1.5) + Math.random() * (newState ? 2.0 : 2.5);
        t += Math.round(stepMs * cpm);
        state = state ? 0 : 1;
        events.push({ cycle: t, state });
      }
      const settleMs = 1.5 + Math.random() * 2.5;
      t += Math.round(settleMs * cpm);
      events.push({ cycle: t, state: newState });
      this.keyBounceEvents[idx] = events;
    } else {
      this.keyBounceEvents[idx] = [];
    }
  }

  getEffectiveKey(idx) {
    const rel = this.keyReleaseAtCycle[idx];
    if (rel > 0 && this.cycles >= rel) {
      this.keyReleaseAtCycle[idx] = 0;
      this.setKeyPhysical(idx, false, 0);
    }
    const evs = this.keyBounceEvents[idx];
    if (evs.length === 0) return this.keyPhysical[idx];
    let state = this.keyPhysical[idx];
    // Find latest event <= current cycles
    let lastPassed = -1;
    for (let i = 0; i < evs.length; i++) {
      if (this.cycles >= evs[i].cycle) {
        state = evs[i].state;
        lastPassed = i;
      } else {
        break;
      }
    }
    if (lastPassed === evs.length - 1) {
      this.keyBounceEvents[idx] = [];
      return this.keyPhysical[idx];
    }
    if (lastPassed === -1) {
      // First transition just occurred
      return this.keyPhysical[idx];
    }
    return state;
  }

  getPortPins(portOffset) {
    const latch = this.sfr[portOffset];
    if (portOffset === this.P2) {
      if (this.keyMode === 'direct') {
        let ext = 0xFF;
        for (let i = 0; i < 8; i++) {
          if (this.getEffectiveKey(i)) ext &= ~(1 << i);
        }
        return latch & ext;
      } else {
        // 4x4 Bidirectional Matrix on P2: Rows = P2.0..P2.3, Cols = P2.4..P2.7
        let pins = latch;
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            if (this.getEffectiveKey(r * 4 + c)) {
              const rowLow = (latch & (1 << r)) === 0;
              const colLow = (latch & (1 << (4 + c))) === 0;
              if (rowLow) pins &= ~(1 << (4 + c));
              if (colLow) pins &= ~(1 << r);
            }
          }
        }
        return pins;
      }
    }
    if (portOffset === this.P3) {
      if (this.keyMode === 'direct') {
        let ext = 0xFF;
        for (let i = 0; i < 8; i++) {
          if (this.getEffectiveKey(8 + i)) ext &= ~(1 << i);
        }
        return latch & ext;
      }
      return latch;
    }
    return latch;
  }

  updateParity() {
    let a = this.sfr[this.ACC];
    a ^= a >> 4;
    a ^= a >> 2;
    a ^= a >> 1;
    if (a & 1) this.sfr[this.PSW] |= 0x01;
    else this.sfr[this.PSW] &= ~0x01;
  }

  readDirect(addr) {
    addr &= 0xFF;
    if (addr < 0x80) return this.iram[addr];
    const off = addr - 0x80;
    if (off === this.P2 || off === this.P3) return this.getPortPins(off);
    return this.sfr[off];
  }

  readDirectRMW(addr) {
    addr &= 0xFF;
    if (addr < 0x80) return this.iram[addr];
    return this.sfr[addr - 0x80];
  }

  writeDirect(addr, val) {
    addr &= 0xFF;
    val &= 0xFF;
    if (addr < 0x80) {
      this.iram[addr] = val;
      return;
    }
    const off = addr - 0x80;
    this.sfr[off] = val;
    if (off === this.ACC || off === this.PSW) this.updateParity();
  }

  readBit(bitAddr, rmw = false) {
    bitAddr &= 0xFF;
    if (bitAddr < 0x80) {
      const byteAddr = 0x20 + (bitAddr >> 3);
      return (this.iram[byteAddr] >> (bitAddr & 7)) & 1;
    }
    const sfrAddr = bitAddr & 0xF8;
    const val = rmw ? this.readDirectRMW(sfrAddr) : this.readDirect(sfrAddr);
    return (val >> (bitAddr & 7)) & 1;
  }

  writeBit(bitAddr, bitVal) {
    bitAddr &= 0xFF;
    const mask = 1 << (bitAddr & 7);
    if (bitAddr < 0x80) {
      const byteAddr = 0x20 + (bitAddr >> 3);
      if (bitVal) this.iram[byteAddr] |= mask;
      else this.iram[byteAddr] &= ~mask;
      return;
    }
    const sfrAddr = bitAddr & 0xF8;
    const off = sfrAddr - 0x80;
    if (bitVal) this.sfr[off] |= mask;
    else this.sfr[off] &= ~mask;
    if (off === this.ACC || off === this.PSW) this.updateParity();
  }

  getRegBankBase() {
    return this.sfr[this.PSW] & 0x18;
  }
  getRn(n) { return this.iram[this.getRegBankBase() + n]; }
  setRn(n, v) { this.iram[this.getRegBankBase() + n] = v & 0xFF; }

  getC() { return (this.sfr[this.PSW] >> 7) & 1; }
  setC(v) { if (v) this.sfr[this.PSW] |= 0x80; else this.sfr[this.PSW] &= ~0x80; }
  setAC(v) { if (v) this.sfr[this.PSW] |= 0x40; else this.sfr[this.PSW] &= ~0x40; }
  setOV(v) { if (v) this.sfr[this.PSW] |= 0x04; else this.sfr[this.PSW] &= ~0x04; }

  pushByte(val) {
    const sp = (this.sfr[this.SP] + 1) & 0xFF;
    this.sfr[this.SP] = sp;
    this.iram[sp] = val & 0xFF;
  }
  popByte() {
    const sp = this.sfr[this.SP];
    const val = this.iram[sp];
    this.sfr[this.SP] = (sp - 1) & 0xFF;
    return val;
  }

  doAdd(src, withCarry) {
    const a = this.sfr[this.ACC];
    const c = withCarry ? this.getC() : 0;
    const res = a + src + c;
    const res8 = res & 0xFF;
    this.setC(res > 0xFF);
    this.setAC(((a & 0x0F) + (src & 0x0F) + c) > 0x0F);
    this.setOV(((~(a ^ src) & (a ^ res8)) & 0x80) !== 0);
    this.sfr[this.ACC] = res8;
    this.updateParity();
  }

  doSubb(src) {
    const a = this.sfr[this.ACC];
    const c = this.getC();
    const res = a - src - c;
    const res8 = res & 0xFF;
    this.setC(res < 0);
    this.setAC(((a & 0x0F) - (src & 0x0F) - c) < 0);
    this.setOV((((a ^ src) & (a ^ res8)) & 0x80) !== 0);
    this.sfr[this.ACC] = res8;
    this.updateParity();
  }

  // MPC82G516 1T pipelined CPU core (~2 SYSCLK per classic MC; DJNZ Rn = 4 clocks vs 24 in 12T)
  // while Timers 0/1 remain on default SYSCLK/12 (T0X12=0, T1X12=0) timebase.
  advanceCpuMc(classicMc) {
    const total = this._clkRem + classicMc * 2;
    const timerTicks = (total / 12) | 0;
    this._clkRem = total - timerTicks * 12;
    if (timerTicks > 0) this.advanceHardware(timerTicks);
    return timerTicks;
  }

  advanceHardware(mc) {
    this.cycles += mc;

    // 1. Accumulate POV display energy
    const p1 = this.sfr[this.P1];
    for (let i = 0; i < 8; i++) {
      if ((p1 & (1 << i)) === 0) this.ledOnCycles[i] += mc;
    }
    const p4 = this.sfr[this.P4];
    const p0 = this.sfr[this.P0];
    for (let d = 0; d < 4; d++) {
      if ((p4 & (1 << d)) === 0) {
        this.digitOnCycles[d] += mc;
        const base = d * 8;
        for (let s = 0; s < 8; s++) {
          if ((p0 & (1 << s)) === 0) this.segOnCycles[base + s] += mc;
        }
      }
    }
    this.frameCycles += mc;

    // 2. External Interrupts INT0 (P3.2) & INT1 (P3.3)
    const p3Now = this.getPortPins(this.P3);
    const tcon = this.sfr[this.TCON];
    // INT0
    if (tcon & 0x01) { // IT0 = 1 (falling edge)
      if ((this.prevP3 & 0x04) && !(p3Now & 0x04)) this.sfr[this.TCON] |= 0x02; // IE0
    } else { // level triggered
      if (!(p3Now & 0x04)) this.sfr[this.TCON] |= 0x02;
      else this.sfr[this.TCON] &= ~0x02;
    }
    // INT1
    if (tcon & 0x04) { // IT1 = 1 (falling edge)
      if ((this.prevP3 & 0x08) && !(p3Now & 0x08)) this.sfr[this.TCON] |= 0x08; // IE1
    } else {
      if (!(p3Now & 0x08)) this.sfr[this.TCON] |= 0x08;
      else this.sfr[this.TCON] &= ~0x08;
    }
    this.prevP3 = p3Now;

    // 3. Timers 0 & 1
    const tmod = this.sfr[this.TMOD];
    const t0Mode = tmod & 0x03;
    const t1Mode = (tmod >> 4) & 0x03;

    // Timer 0
    if (this.sfr[this.TCON] & 0x10) { // TR0
      const gate0Ok = !(tmod & 0x08) || ((p3Now & 0x04) !== 0);
      const isCounter0 = (tmod & 0x04) !== 0;
      if (gate0Ok && !isCounter0) {
        if (t0Mode === 0) { // 13-bit
          let v = (this.sfr[this.TH0] << 5) | (this.sfr[this.TL0] & 0x1F);
          v += mc;
          if (v >= 8192) { v &= 8191; this.sfr[this.TCON] |= 0x20; }
          this.sfr[this.TH0] = (v >> 5) & 0xFF;
          this.sfr[this.TL0] = v & 0x1F;
        } else if (t0Mode === 1) { // 16-bit
          let v = (this.sfr[this.TH0] << 8) | this.sfr[this.TL0];
          v += mc;
          if (v >= 65536) { v &= 0xFFFF; this.sfr[this.TCON] |= 0x20; }
          this.sfr[this.TH0] = (v >> 8) & 0xFF;
          this.sfr[this.TL0] = v & 0xFF;
        } else if (t0Mode === 2) { // 8-bit auto-reload
          let v = this.sfr[this.TL0] + mc;
          if (v >= 256) {
            this.sfr[this.TCON] |= 0x20;
            const reload = this.sfr[this.TH0];
            const period = 256 - reload;
            v = reload + ((v - 256) % (period || 256));
          }
          this.sfr[this.TL0] = v & 0xFF;
        } else if (t0Mode === 3) { // split: TL0 uses TR0/TF0
          let v = this.sfr[this.TL0] + mc;
          if (v >= 256) { v &= 0xFF; this.sfr[this.TCON] |= 0x20; }
          this.sfr[this.TL0] = v;
        }
      }
    }
    if (t0Mode === 3 && (this.sfr[this.TCON] & 0x40)) { // TH0 uses TR1/TF1
      let v = this.sfr[this.TH0] + mc;
      if (v >= 256) { v &= 0xFF; this.sfr[this.TCON] |= 0x80; }
      this.sfr[this.TH0] = v;
    }

    // Timer 1 (stopped in Mode 3)
    if (t1Mode !== 3 && (this.sfr[this.TCON] & 0x40)) { // TR1
      const gate1Ok = !(tmod & 0x80) || ((p3Now & 0x08) !== 0);
      const isCounter1 = (tmod & 0x40) !== 0;
      if (gate1Ok && !isCounter1) {
        if (t1Mode === 0) {
          let v = (this.sfr[this.TH1] << 5) | (this.sfr[this.TL1] & 0x1F);
          v += mc;
          if (v >= 8192) { v &= 8191; this.sfr[this.TCON] |= 0x80; }
          this.sfr[this.TH1] = (v >> 5) & 0xFF;
          this.sfr[this.TL1] = v & 0x1F;
        } else if (t1Mode === 1) {
          let v = (this.sfr[this.TH1] << 8) | this.sfr[this.TL1];
          v += mc;
          if (v >= 65536) { v &= 0xFFFF; this.sfr[this.TCON] |= 0x80; }
          this.sfr[this.TH1] = (v >> 8) & 0xFF;
          this.sfr[this.TL1] = v & 0xFF;
        } else if (t1Mode === 2) {
          let v = this.sfr[this.TL1] + mc;
          if (v >= 256) {
            this.sfr[this.TCON] |= 0x80;
            const reload = this.sfr[this.TH1];
            const period = 256 - reload;
            v = reload + ((v - 256) % (period || 256));
          }
          this.sfr[this.TL1] = v & 0xFF;
        }
      }
    }
  }

  checkInterrupts() {
    const ie = this.sfr[this.IE];
    if ((ie & 0x80) === 0) return false; // EA = 0

    const ip = this.sfr[this.IP];
    const tcon = this.sfr[this.TCON];
    const scon = this.sfr[this.SCON];
    const curPrio = this.isrStack.length > 0 ? this.isrStack[this.isrStack.length - 1] : -1;

    // Priority order: High (1) then Low (0); polling order: IE0, TF0, IE1, TF1, RI/TI
    const candidates = [
      { flag: (tcon & 0x02) && (ie & 0x01), prio: (ip & 0x01) ? 1 : 0, vec: 0x0003, clear: () => { if (this.sfr[this.TCON] & 0x01) this.sfr[this.TCON] &= ~0x02; } },
      { flag: (tcon & 0x20) && (ie & 0x02), prio: (ip & 0x02) ? 1 : 0, vec: 0x000B, clear: () => { this.sfr[this.TCON] &= ~0x20; } },
      { flag: (tcon & 0x08) && (ie & 0x04), prio: (ip & 0x04) ? 1 : 0, vec: 0x0013, clear: () => { if (this.sfr[this.TCON] & 0x04) this.sfr[this.TCON] &= ~0x08; } },
      { flag: (tcon & 0x80) && (ie & 0x08), prio: (ip & 0x08) ? 1 : 0, vec: 0x001B, clear: () => { this.sfr[this.TCON] &= ~0x80; } },
      { flag: ((scon & 0x03) !== 0) && (ie & 0x10), prio: (ip & 0x10) ? 1 : 0, vec: 0x0023, clear: () => {} }
    ];

    for (let targetPrio = 1; targetPrio >= 0; targetPrio--) {
      if (targetPrio <= curPrio) continue;
      for (let i = 0; i < candidates.length; i++) {
        const c = candidates[i];
        if (c.flag && c.prio === targetPrio) {
          c.clear();
          this.pushByte(this.pc & 0xFF);
          this.pushByte((this.pc >> 8) & 0xFF);
          this.pc = c.vec;
          this.isrStack.push(targetPrio);
          this._lastIsrTicks = this.advanceCpuMc(2);
          return true;
        }
      }
    }
    return false;
  }

  step() {
    if (this.checkInterrupts()) return this._lastIsrTicks;

    const rom = this.rom;
    const op = rom[this.pc];
    this.pc = (this.pc + 1) & 0xFFFF;

    const fetch8 = () => { const v = rom[this.pc]; this.pc = (this.pc + 1) & 0xFFFF; return v; };
    const relJump = (rel) => { this.pc = (this.pc + (rel < 128 ? rel : rel - 256)) & 0xFFFF; };

    let mc = 1;
    let a, b, d, s, v, r, addr;

    switch (op) {
      case 0x00: break; // NOP

      // AJMP addr11
      case 0x01: case 0x21: case 0x41: case 0x61:
      case 0x81: case 0xA1: case 0xC1: case 0xE1: {
        const lo = fetch8();
        this.pc = (this.pc & 0xF800) | ((op & 0xE0) << 3) | lo;
        mc = 2;
        break;
      }

      // ACALL addr11
      case 0x11: case 0x31: case 0x51: case 0x71:
      case 0x91: case 0xB1: case 0xD1: case 0xF1: {
        const lo = fetch8();
        this.pushByte(this.pc & 0xFF);
        this.pushByte((this.pc >> 8) & 0xFF);
        this.pc = (this.pc & 0xF800) | ((op & 0xE0) << 3) | lo;
        mc = 2;
        break;
      }

      case 0x02: { // LJMP addr16
        const hi = fetch8(), lo = fetch8();
        this.pc = (hi << 8) | lo;
        mc = 2;
        break;
      }
      case 0x12: { // LCALL addr16
        const hi = fetch8(), lo = fetch8();
        this.pushByte(this.pc & 0xFF);
        this.pushByte((this.pc >> 8) & 0xFF);
        this.pc = (hi << 8) | lo;
        mc = 2;
        break;
      }
      case 0x22: { // RET
        const hi = this.popByte(), lo = this.popByte();
        this.pc = (hi << 8) | lo;
        mc = 2;
        break;
      }
      case 0x32: { // RETI
        const hi = this.popByte(), lo = this.popByte();
        this.pc = (hi << 8) | lo;
        if (this.isrStack.length > 0) this.isrStack.pop();
        mc = 2;
        break;
      }

      // Rotates
      case 0x03: a = this.sfr[this.ACC]; this.sfr[this.ACC] = ((a >> 1) | ((a & 1) << 7)) & 0xFF; this.updateParity(); break; // RR A
      case 0x13: a = this.sfr[this.ACC]; v = this.getC(); this.setC(a & 1); this.sfr[this.ACC] = ((a >> 1) | (v << 7)) & 0xFF; this.updateParity(); break; // RRC A
      case 0x23: a = this.sfr[this.ACC]; this.sfr[this.ACC] = ((a << 1) | (a >> 7)) & 0xFF; this.updateParity(); break; // RL A
      case 0x33: a = this.sfr[this.ACC]; v = this.getC(); this.setC((a >> 7) & 1); this.sfr[this.ACC] = ((a << 1) | v) & 0xFF; this.updateParity(); break; // RLC A

      // INC
      case 0x04: this.sfr[this.ACC] = (this.sfr[this.ACC] + 1) & 0xFF; this.updateParity(); break;
      case 0x05: d = fetch8(); this.writeDirect(d, (this.readDirectRMW(d) + 1) & 0xFF); break;
      case 0x06: case 0x07: addr = this.getRn(op & 1); this.iram[addr] = (this.iram[addr] + 1) & 0xFF; break;
      case 0x08: case 0x09: case 0x0A: case 0x0B: case 0x0C: case 0x0D: case 0x0E: case 0x0F:
        r = op & 7; this.setRn(r, this.getRn(r) + 1); break;
      case 0xA3: { // INC DPTR
        const dptr = (((this.sfr[this.DPH] << 8) | this.sfr[this.DPL]) + 1) & 0xFFFF;
        this.sfr[this.DPH] = (dptr >> 8) & 0xFF;
        this.sfr[this.DPL] = dptr & 0xFF;
        mc = 2;
        break;
      }

      // DEC
      case 0x14: this.sfr[this.ACC] = (this.sfr[this.ACC] - 1) & 0xFF; this.updateParity(); break;
      case 0x15: d = fetch8(); this.writeDirect(d, (this.readDirectRMW(d) - 1) & 0xFF); break;
      case 0x16: case 0x17: addr = this.getRn(op & 1); this.iram[addr] = (this.iram[addr] - 1) & 0xFF; break;
      case 0x18: case 0x19: case 0x1A: case 0x1B: case 0x1C: case 0x1D: case 0x1E: case 0x1F:
        r = op & 7; this.setRn(r, this.getRn(r) - 1); break;

      // Bit branches
      case 0x10: { b = fetch8(); r = fetch8(); if (this.readBit(b, true)) { this.writeBit(b, 0); relJump(r); } mc = 2; break; } // JBC
      case 0x20: { b = fetch8(); r = fetch8(); if (this.readBit(b, false)) relJump(r); mc = 2; break; } // JB
      case 0x30: { b = fetch8(); r = fetch8(); if (!this.readBit(b, false)) relJump(r); mc = 2; break; } // JNB

      // Conditional jumps
      case 0x40: r = fetch8(); if (this.getC()) relJump(r); mc = 2; break; // JC
      case 0x50: r = fetch8(); if (!this.getC()) relJump(r); mc = 2; break; // JNC
      case 0x60: r = fetch8(); if (this.sfr[this.ACC] === 0) relJump(r); mc = 2; break; // JZ
      case 0x70: r = fetch8(); if (this.sfr[this.ACC] !== 0) relJump(r); mc = 2; break; // JNZ
      case 0x80: r = fetch8(); relJump(r); mc = 2; break; // SJMP
      case 0x73: this.pc = (((this.sfr[this.DPH] << 8) | this.sfr[this.DPL]) + this.sfr[this.ACC]) & 0xFFFF; mc = 2; break; // JMP @A+DPTR

      // ADD
      case 0x24: this.doAdd(fetch8(), false); break;
      case 0x25: this.doAdd(this.readDirect(fetch8()), false); break;
      case 0x26: case 0x27: this.doAdd(this.iram[this.getRn(op & 1)], false); break;
      case 0x28: case 0x29: case 0x2A: case 0x2B: case 0x2C: case 0x2D: case 0x2E: case 0x2F:
        this.doAdd(this.getRn(op & 7), false); break;

      // ADDC
      case 0x34: this.doAdd(fetch8(), true); break;
      case 0x35: this.doAdd(this.readDirect(fetch8()), true); break;
      case 0x36: case 0x37: this.doAdd(this.iram[this.getRn(op & 1)], true); break;
      case 0x38: case 0x39: case 0x3A: case 0x3B: case 0x3C: case 0x3D: case 0x3E: case 0x3F:
        this.doAdd(this.getRn(op & 7), true); break;

      // SUBB
      case 0x94: this.doSubb(fetch8()); break;
      case 0x95: this.doSubb(this.readDirect(fetch8())); break;
      case 0x96: case 0x97: this.doSubb(this.iram[this.getRn(op & 1)]); break;
      case 0x98: case 0x99: case 0x9A: case 0x9B: case 0x9C: case 0x9D: case 0x9E: case 0x9F:
        this.doSubb(this.getRn(op & 7)); break;

      // ORL
      case 0x42: d = fetch8(); this.writeDirect(d, this.readDirectRMW(d) | this.sfr[this.ACC]); break;
      case 0x43: d = fetch8(); s = fetch8(); this.writeDirect(d, this.readDirectRMW(d) | s); mc = 2; break;
      case 0x44: this.sfr[this.ACC] |= fetch8(); this.updateParity(); break;
      case 0x45: this.sfr[this.ACC] |= this.readDirect(fetch8()); this.updateParity(); break;
      case 0x46: case 0x47: this.sfr[this.ACC] |= this.iram[this.getRn(op & 1)]; this.updateParity(); break;
      case 0x48: case 0x49: case 0x4A: case 0x4B: case 0x4C: case 0x4D: case 0x4E: case 0x4F:
        this.sfr[this.ACC] |= this.getRn(op & 7); this.updateParity(); break;
      case 0x72: this.setC(this.getC() | this.readBit(fetch8(), false)); mc = 2; break; // ORL C, bit
      case 0xA0: this.setC(this.getC() | (this.readBit(fetch8(), false) ^ 1)); mc = 2; break; // ORL C, /bit

      // ANL
      case 0x52: d = fetch8(); this.writeDirect(d, this.readDirectRMW(d) & this.sfr[this.ACC]); break;
      case 0x53: d = fetch8(); s = fetch8(); this.writeDirect(d, this.readDirectRMW(d) & s); mc = 2; break;
      case 0x54: this.sfr[this.ACC] &= fetch8(); this.updateParity(); break;
      case 0x55: this.sfr[this.ACC] &= this.readDirect(fetch8()); this.updateParity(); break;
      case 0x56: case 0x57: this.sfr[this.ACC] &= this.iram[this.getRn(op & 1)]; this.updateParity(); break;
      case 0x58: case 0x59: case 0x5A: case 0x5B: case 0x5C: case 0x5D: case 0x5E: case 0x5F:
        this.sfr[this.ACC] &= this.getRn(op & 7); this.updateParity(); break;
      case 0x82: this.setC(this.getC() & this.readBit(fetch8(), false)); mc = 2; break; // ANL C, bit
      case 0xB0: this.setC(this.getC() & (this.readBit(fetch8(), false) ^ 1)); mc = 2; break; // ANL C, /bit

      // XRL
      case 0x62: d = fetch8(); this.writeDirect(d, this.readDirectRMW(d) ^ this.sfr[this.ACC]); break;
      case 0x63: d = fetch8(); s = fetch8(); this.writeDirect(d, this.readDirectRMW(d) ^ s); mc = 2; break;
      case 0x64: this.sfr[this.ACC] ^= fetch8(); this.updateParity(); break;
      case 0x65: this.sfr[this.ACC] ^= this.readDirect(fetch8()); this.updateParity(); break;
      case 0x66: case 0x67: this.sfr[this.ACC] ^= this.iram[this.getRn(op & 1)]; this.updateParity(); break;
      case 0x68: case 0x69: case 0x6A: case 0x6B: case 0x6C: case 0x6D: case 0x6E: case 0x6F:
        this.sfr[this.ACC] ^= this.getRn(op & 7); this.updateParity(); break;

      // MOV
      case 0x74: this.sfr[this.ACC] = fetch8(); this.updateParity(); break;
      case 0x75: d = fetch8(); s = fetch8(); this.writeDirect(d, s); mc = 2; break;
      case 0x76: case 0x77: this.iram[this.getRn(op & 1)] = fetch8(); break;
      case 0x78: case 0x79: case 0x7A: case 0x7B: case 0x7C: case 0x7D: case 0x7E: case 0x7F:
        this.setRn(op & 7, fetch8()); break;

      case 0x85: s = fetch8(); d = fetch8(); this.writeDirect(d, this.readDirect(s)); mc = 2; break; // MOV dir, dir
      case 0x86: case 0x87: d = fetch8(); this.writeDirect(d, this.iram[this.getRn(op & 1)]); mc = 2; break;
      case 0x88: case 0x89: case 0x8A: case 0x8B: case 0x8C: case 0x8D: case 0x8E: case 0x8F:
        d = fetch8(); this.writeDirect(d, this.getRn(op & 7)); mc = 2; break;

      case 0x90: this.sfr[this.DPH] = fetch8(); this.sfr[this.DPL] = fetch8(); mc = 2; break; // MOV DPTR, #16
      case 0x92: this.writeBit(fetch8(), this.getC()); mc = 2; break; // MOV bit, C
      case 0xA2: this.setC(this.readBit(fetch8(), false)); break; // MOV C, bit

      case 0xA6: case 0xA7: this.iram[this.getRn(op & 1)] = this.readDirect(fetch8()); mc = 2; break;
      case 0xA8: case 0xA9: case 0xAA: case 0xAB: case 0xAC: case 0xAD: case 0xAE: case 0xAF:
        this.setRn(op & 7, this.readDirect(fetch8())); mc = 2; break;

      case 0xE5: this.sfr[this.ACC] = this.readDirect(fetch8()); this.updateParity(); break;
      case 0xE6: case 0xE7: this.sfr[this.ACC] = this.iram[this.getRn(op & 1)]; this.updateParity(); break;
      case 0xE8: case 0xE9: case 0xEA: case 0xEB: case 0xEC: case 0xED: case 0xEE: case 0xEF:
        this.sfr[this.ACC] = this.getRn(op & 7); this.updateParity(); break;

      case 0xF5: this.writeDirect(fetch8(), this.sfr[this.ACC]); break;
      case 0xF6: case 0xF7: this.iram[this.getRn(op & 1)] = this.sfr[this.ACC]; break;
      case 0xF8: case 0xF9: case 0xFA: case 0xFB: case 0xFC: case 0xFD: case 0xFE: case 0xFF:
        this.setRn(op & 7, this.sfr[this.ACC]); break;

      // MOVC / MOVX
      case 0x83: this.sfr[this.ACC] = rom[(this.pc + this.sfr[this.ACC]) & 0xFFFF]; this.updateParity(); mc = 2; break;
      case 0x93: this.sfr[this.ACC] = rom[(((this.sfr[this.DPH] << 8) | this.sfr[this.DPL]) + this.sfr[this.ACC]) & 0xFFFF]; this.updateParity(); mc = 2; break;
      case 0xE0: this.sfr[this.ACC] = this.xram[(this.sfr[this.DPH] << 8) | this.sfr[this.DPL]]; this.updateParity(); mc = 2; break;
      case 0xE2: case 0xE3: this.sfr[this.ACC] = this.xram[(this.sfr[this.P2] << 8) | this.getRn(op & 1)]; this.updateParity(); mc = 2; break;
      case 0xF0: this.xram[(this.sfr[this.DPH] << 8) | this.sfr[this.DPL]] = this.sfr[this.ACC]; mc = 2; break;
      case 0xF2: case 0xF3: this.xram[(this.sfr[this.P2] << 8) | this.getRn(op & 1)] = this.sfr[this.ACC]; mc = 2; break;

      // MUL / DIV / DA / SWAP
      case 0x84: { // DIV AB
        a = this.sfr[this.ACC]; b = this.sfr[this.B];
        this.setC(0);
        if (b === 0) {
          this.setOV(1);
        } else {
          this.sfr[this.ACC] = Math.floor(a / b);
          this.sfr[this.B] = a % b;
          this.setOV(0);
          this.updateParity();
        }
        mc = 4;
        break;
      }
      case 0xA4: { // MUL AB
        const prod = this.sfr[this.ACC] * this.sfr[this.B];
        this.sfr[this.ACC] = prod & 0xFF;
        this.sfr[this.B] = (prod >> 8) & 0xFF;
        this.setC(0);
        this.setOV(this.sfr[this.B] !== 0);
        this.updateParity();
        mc = 4;
        break;
      }
      case 0xC4: { // SWAP A
        a = this.sfr[this.ACC];
        this.sfr[this.ACC] = ((a & 0x0F) << 4) | ((a & 0xF0) >> 4);
        break;
      }
      case 0xD4: { // DA A
        a = this.sfr[this.ACC];
        let cy = this.getC();
        const ac = (this.sfr[this.PSW] & 0x40) !== 0;
        if ((a & 0x0F) > 9 || ac) {
          a += 6;
          if (a > 0xFF) cy = 1;
          a &= 0xFF;
        }
        if ((a >> 4) > 9 || cy) {
          a += 0x60;
          if (a > 0xFF) cy = 1;
          a &= 0xFF;
        }
        this.sfr[this.ACC] = a;
        this.setC(cy);
        this.updateParity();
        break;
      }

      // Bit ops: CPL / CLR / SETB
      case 0xB2: b = fetch8(); this.writeBit(b, this.readBit(b, true) ^ 1); break;
      case 0xB3: this.setC(this.getC() ^ 1); break;
      case 0xC2: this.writeBit(fetch8(), 0); break;
      case 0xC3: this.setC(0); break;
      case 0xD2: this.writeBit(fetch8(), 1); break;
      case 0xD3: this.setC(1); break;
      case 0xE4: this.sfr[this.ACC] = 0; this.updateParity(); break;
      case 0xF4: this.sfr[this.ACC] = (~this.sfr[this.ACC]) & 0xFF; this.updateParity(); break;

      // PUSH / POP
      case 0xC0: this.pushByte(this.readDirect(fetch8())); mc = 2; break;
      case 0xD0: this.writeDirect(fetch8(), this.popByte()); mc = 2; break;

      // XCH / XCHD
      case 0xC5: d = fetch8(); v = this.readDirect(d); this.writeDirect(d, this.sfr[this.ACC]); this.sfr[this.ACC] = v; this.updateParity(); break;
      case 0xC6: case 0xC7: addr = this.getRn(op & 1); v = this.iram[addr]; this.iram[addr] = this.sfr[this.ACC]; this.sfr[this.ACC] = v; this.updateParity(); break;
      case 0xC8: case 0xC9: case 0xCA: case 0xCB: case 0xCC: case 0xCD: case 0xCE: case 0xCF:
        r = op & 7; v = this.getRn(r); this.setRn(r, this.sfr[this.ACC]); this.sfr[this.ACC] = v; this.updateParity(); break;
      case 0xD6: case 0xD7: {
        addr = this.getRn(op & 1);
        const lowA = this.sfr[this.ACC] & 0x0F;
        const lowM = this.iram[addr] & 0x0F;
        this.sfr[this.ACC] = (this.sfr[this.ACC] & 0xF0) | lowM;
        this.iram[addr] = (this.iram[addr] & 0xF0) | lowA;
        this.updateParity();
        break;
      }

      // CJNE
      case 0xB4: s = fetch8(); r = fetch8(); a = this.sfr[this.ACC]; this.setC(a < s); if (a !== s) relJump(r); mc = 2; break;
      case 0xB5: s = this.readDirect(fetch8()); r = fetch8(); a = this.sfr[this.ACC]; this.setC(a < s); if (a !== s) relJump(r); mc = 2; break;
      case 0xB6: case 0xB7: v = this.iram[this.getRn(op & 1)]; s = fetch8(); r = fetch8(); this.setC(v < s); if (v !== s) relJump(r); mc = 2; break;
      case 0xB8: case 0xB9: case 0xBA: case 0xBB: case 0xBC: case 0xBD: case 0xBE: case 0xBF:
        v = this.getRn(op & 7); s = fetch8(); r = fetch8(); this.setC(v < s); if (v !== s) relJump(r); mc = 2; break;

      // DJNZ
      case 0xD5: d = fetch8(); r = fetch8(); v = (this.readDirectRMW(d) - 1) & 0xFF; this.writeDirect(d, v); if (v !== 0) relJump(r); mc = 2; break;
      case 0xD8: case 0xD9: case 0xDA: case 0xDB: case 0xDC: case 0xDD: case 0xDE: case 0xDF:
        v = (this.getRn(op & 7) - 1) & 0xFF; this.setRn(op & 7, v); r = fetch8(); if (v !== 0) relJump(r); mc = 2; break;

      // 0xA5 (undefined opcode -> treat as 1-cycle NOP)
      default: break;
    }

    return this.advanceCpuMc(mc);
  }
}

/* ============================================================================
   UI CONTROLLER & RENDERING ENGINE
   ============================================================================ */
(function initApp() {
  const asm = new Assembler8051();
  const cpu = new CPU8051();

  // DOM References
  const codeInput = document.getElementById('codeInput');
  const gutter = document.getElementById('gutter');
  const pcBar = document.getElementById('pcBar');
  const consoleBox = document.getElementById('consoleBox');
  const btnAssemble = document.getElementById('btnAssemble');
  const btnRun = document.getElementById('btnRun');
  const btnStep = document.getElementById('btnStep');
  const btnReset = document.getElementById('btnReset');
  const btnTheme = document.getElementById('btnTheme');
  const selClock = document.getElementById('selClock');
  const selSpeed = document.getElementById('selSpeed');
  const btnLoadFile = document.getElementById('btnLoadFile');
  const fileInput = document.getElementById('fileInput');

  const statusPill = document.getElementById('statusPill');
  const stateDot = document.getElementById('stateDot');
  const stState = document.getElementById('stState');
  const stPC = document.getElementById('stPC');
  const stCycles = document.getElementById('stCycles');
  const stTime = document.getElementById('stTime');

  const segRack = document.getElementById('segRack');
  const ledBar = document.getElementById('ledBar');
  const keypadGrid = document.getElementById('keypadGrid');
  const btnKeyMode = document.getElementById('btnKeyMode');
  const btnBounce = document.getElementById('btnBounce');
  const btnReleaseAll = document.getElementById('btnReleaseAll');

  const coreRegsGrid = document.getElementById('coreRegsGrid');
  const flagsRow = document.getElementById('flagsRow');
  const bankNum = document.getElementById('bankNum');
  const bankRegsGrid = document.getElementById('bankRegsGrid');
  const timerRegsGrid = document.getElementById('timerRegsGrid');
  const watchTbody = document.getElementById('watchTbody');
  const ramTable = document.getElementById('ramTable');
  const disasmList = document.getElementById('disasmList');

  // App State
  let assembled = null;
  let running = false;
  let rafId = null;
  let lastFrameTs = 0;
  let frameCounter = 0;
  let breakpoints = new Set(); // line numbers
  let errorLines = new Set();

  // Persistent visual brightness (POV smoothing)
  const segBrightness = new Float32Array(32);
  const digitBrightness = new Float32Array(4);
  const ledBrightness = new Float32Array(8);

  // Cached DOM nodes for 60Hz updates
  const segEls = [];   // 32 SVG elements
  const digitDots = []; // 4 indicator dots
  const ledEls = [];   // 8 LED lamps
  const keyEls = [];   // 16 key buttons

  const hex2 = v => (v & 0xFF).toString(16).toUpperCase().padStart(2, '0');
  const hex4 = v => (v & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
  const bin8 = v => (v & 0xFF).toString(2).padStart(8, '0');

  /* --- Build 4x 7-Segment SVG Display (Bit 0 = Leftmost Digit) --- */
  function buildSevenSegments() {
    // Standard 7-segment polygons (viewBox 0 0 80 126)
    // a=0, b=1, c=2, d=3, e=4, f=5, g=6, dp=7
    const polys = [
      '14,6 56,6 50,14 20,14',         // a (P0.0)
      '58,8 64,14 60,57 54,60 50,54 53,16', // b (P0.1)
      '54,65 59,69 55,112 49,118 45,110 49,71', // c (P0.2)
      '12,118 47,118 43,110 17,110',   // d (P0.3)
      '10,69 16,65 20,71 16,109 10,116 6,110', // e (P0.4)
      '15,14 21,16 17,54 11,60 7,56 11,18', // f (P0.5)
      '14,62 20,58 50,58 55,62 49,66 19,66' // g (P0.6)
    ];

    segRack.innerHTML = '';
    segEls.length = 0;
    digitDots.length = 0;

    for (let d = 0; d < 4; d++) {
      const unit = document.createElement('div');
      unit.className = 'seg-unit';

      const box = document.createElement('div');
      box.className = 'seg-box';

      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 76 126');
      svg.classList.add('seg-svg');

      for (let s = 0; s < 7; s++) {
        const p = document.createElementNS(svgNS, 'polygon');
        p.setAttribute('points', polys[s]);
        p.classList.add('seg-poly');
        svg.appendChild(p);
        segEls.push(p);
      }
      // Decimal point (P0.7)
      const dp = document.createElementNS(svgNS, 'circle');
      dp.setAttribute('cx', '68');
      dp.setAttribute('cy', '114');
      dp.setAttribute('r', '4.8');
      dp.classList.add('seg-dp');
      svg.appendChild(dp);
      segEls.push(dp);

      box.appendChild(svg);
      unit.appendChild(box);

      const lbl = document.createElement('div');
      lbl.className = 'seg-label';
      const dot = document.createElement('span');
      dot.className = 'digit-en-dot';
      digitDots.push(dot);
      lbl.appendChild(dot);
      lbl.appendChild(document.createTextNode(`P4.${d}`));
      unit.appendChild(lbl);

      segRack.appendChild(unit);
    }
  }

  /* --- Build 8x LED Bar (P1.0 Left -> P1.7 Right) --- */
  function buildLeds() {
    ledBar.innerHTML = '';
    ledEls.length = 0;
    for (let i = 0; i < 8; i++) {
      const cell = document.createElement('div');
      cell.className = 'led-cell';
      const lamp = document.createElement('div');
      lamp.className = 'led-lamp';
      ledEls.push(lamp);
      const pin = document.createElement('div');
      pin.className = 'led-pin';
      pin.textContent = `P1.${i}`;
      cell.appendChild(lamp);
      cell.appendChild(pin);
      ledBar.appendChild(cell);
    }
  }

  /* --- Build 16-Key Keypad --- */
  const keyPulseTimers = new Array(16).fill(null);

  function calcMinHoldCycles() {
    if (!running) return 0;
    const fosc = parseInt(selClock.value, 10);
    const speed = parseFloat(selSpeed.value);
    return Math.max(2000, Math.round((fosc / 12) * Math.min(0.090, 0.15 * speed)));
  }

  function flashKeyFeedback(i) {
    const el = keyEls[i];
    if (el && !cpu.keyLatched[i]) {
      if (keyPulseTimers[i]) clearTimeout(keyPulseTimers[i]);
      el.classList.add('key-pulse');
      keyPulseTimers[i] = setTimeout(() => {
        el.classList.remove('key-pulse');
        keyPulseTimers[i] = null;
      }, 165);
    }
  }

  function buildKeypad() {
    for (let j = 0; j < 16; j++) {
      if (keyPulseTimers[j]) { clearTimeout(keyPulseTimers[j]); keyPulseTimers[j] = null; }
    }
    keypadGrid.innerHTML = '';
    keyEls.length = 0;
    keypadGrid.className = cpu.keyMode === 'matrix' ? 'keypad-grid matrix-4x4' : 'keypad-grid';

    const kbHints = ['1','2','3','4','5','6','7','8','Q','W','E','R','T','Y','U','I'];

    for (let i = 0; i < 16; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'key-cap';
      btn.dataset.idx = i;

      const main = document.createElement('span');
      main.className = 'k-main';
      const sub = document.createElement('span');
      sub.className = 'k-sub';

      if (cpu.keyMode === 'direct') {
        const port = i < 8 ? 'P2' : 'P3';
        const bit = i % 8;
        main.textContent = `${port}.${bit}`;
        sub.textContent = `[${kbHints[i]}]`;
      } else {
        const r = Math.floor(i / 4), c = i % 4;
        main.textContent = `K${i.toString(16).toUpperCase()}`;
        sub.textContent = `R${r}·C${c}`;
      }

      btn.appendChild(main);
      btn.appendChild(sub);

      const pressStart = (e) => {
        if (e.button === 2 || e.shiftKey) return;
        e.preventDefault();
        try { btn.setPointerCapture(e.pointerId); } catch (_) {}
        if (!cpu.keyLatched[i]) {
          // Release any other key still finishing its deferred minimum-hold pulse
          for (let j = 0; j < 16; j++) {
            if (j !== i && cpu.keyReleaseAtCycle[j] > 0) {
              cpu.setKeyPhysical(j, false, 0);
              syncKeyVisual(j);
            }
          }
          cpu.setKeyPhysical(i, true);
          syncKeyVisual(i);
          if (!running) renderAll();
        }
      };
      const pressEnd = (e) => {
        if (e.button === 2) return;
        try { if (btn.hasPointerCapture && btn.hasPointerCapture(e.pointerId)) btn.releasePointerCapture(e.pointerId); } catch (_) {}
        if (!cpu.keyLatched[i]) {
          const minHold = calcMinHoldCycles();
          cpu.setKeyPhysical(i, false, minHold);
          syncKeyVisual(i);
          if (!running) renderAll();
        }
      };

      btn.addEventListener('pointerdown', pressStart);
      btn.addEventListener('pointerup', pressEnd);
      btn.addEventListener('pointercancel', pressEnd);

      btn.addEventListener('click', (e) => {
        if (e.shiftKey) {
          toggleKeyLatch(i);
          return;
        }
        flashKeyFeedback(i);
      });
      btn.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        toggleKeyLatch(i);
      });

      keypadGrid.appendChild(btn);
      keyEls.push(btn);
      syncKeyVisual(i);
    }
  }

  function toggleKeyLatch(i) {
    cpu.keyLatched[i] = cpu.keyLatched[i] ? 0 : 1;
    cpu.setKeyPhysical(i, cpu.keyLatched[i] === 1);
    syncKeyVisual(i);
    if (!running) renderAll();
  }

  function syncKeyVisual(i) {
    const el = keyEls[i];
    if (!el) return;
    const visuallyPressed = cpu.keyLatched[i] === 1 || (cpu.keyPhysical[i] === 1 && cpu.keyReleaseAtCycle[i] === 0);
    el.classList.toggle('pressed', visuallyPressed);
    el.classList.toggle('latched', cpu.keyLatched[i] === 1);
  }

  /* --- Keyboard Shortcuts for 16 Keys --- */
  const keyMap = {
    '1':0,'2':1,'3':2,'4':3,'5':4,'6':5,'7':6,'8':7,
    'q':8,'w':9,'e':10,'r':11,'t':12,'y':13,'u':14,'i':15
  };
  function isAnyModalOpen() {
    return !!document.querySelector('.modal-backdrop.open');
  }
  window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
      const ld = document.getElementById('langDropdown');
      if (ld && ld.classList.contains('open')) {
        ld.classList.remove('open');
        document.getElementById('btnLang').setAttribute('aria-expanded', 'false');
        return;
      }
      const hws = document.getElementById('hwSettingsPopover');
      if (hws && hws.classList.contains('open')) {
        hws.classList.remove('open');
        const btnHws = document.getElementById('btnHwSettings');
        if (btnHws) btnHws.setAttribute('aria-expanded', 'false');
        return;
      }
      const openModals = document.querySelectorAll('.modal-backdrop.open');
      if (openModals.length) {
        openModals.forEach(m => m.classList.remove('open'));
        return;
      }
    }
    if (isAnyModalOpen()) return;
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      doAssemble();
      return;
    }
    if (e.key === 'F10') {
      e.preventDefault();
      doStep();
      return;
    }
    const ae = document.activeElement;
    if (ae === codeInput || (ae && (ae.tagName === 'SELECT' || ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA'))) return;
    const k = e.key.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(keyMap, k) && !e.repeat) {
      const idx = keyMap[k];
      if (!cpu.keyLatched[idx]) {
        cpu.setKeyPhysical(idx, true);
        syncKeyVisual(idx);
        if (!running) renderAll();
      }
    }
  });
  window.addEventListener('keyup', (e) => {
    if (isAnyModalOpen()) return;
    const ae = document.activeElement;
    if (ae === codeInput || (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA'))) return;
    const k = e.key.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(keyMap, k)) {
      const idx = keyMap[k];
      if (!cpu.keyLatched[idx]) {
        cpu.setKeyPhysical(idx, false, calcMinHoldCycles());
        syncKeyVisual(idx);
        flashKeyFeedback(idx);
        if (!running) renderAll();
      }
    }
  });

  /* --- Gutter & Editor Sync --- */
  function updateGutter() {
    const lines = codeInput.value.split('\n').length;
    const curLine = (!running && assembled) ? assembled.pcToLine[cpu.pc] : -1;
    let html = '';
    for (let i = 1; i <= lines; i++) {
      let cls = 'gutter-line';
      if (breakpoints.has(i)) cls += ' bp';
      if (i === curLine) cls += ' pc-line';
      if (errorLines.has(i)) cls += ' err-line';
      html += `<div class="${cls}" data-line="${i}">${i}</div>`;
    }
    gutter.innerHTML = html;
    updatePcHighlightBar(curLine);
  }

  function updatePcHighlightBar(curLine) {
    if (curLine > 0 && !running) {
      const top = 8 + (curLine - 1) * 20 - codeInput.scrollTop;
      pcBar.style.top = `${top}px`;
      pcBar.style.display = 'block';
    } else {
      pcBar.style.display = 'none';
    }
  }

  function scrollToCurrentLine() {
    const curLine = (!running && assembled) ? assembled.pcToLine[cpu.pc] : -1;
    if (curLine <= 0) return;
    const vh = codeInput.clientHeight;
    if (vh <= 0) return;
    const lineTop = 8 + (curLine - 1) * 20;
    const margin = Math.min(40, Math.floor(vh * 0.2));
    if (lineTop < codeInput.scrollTop + margin || lineTop + 20 > codeInput.scrollTop + vh - margin) {
      const maxScroll = Math.max(0, codeInput.scrollHeight - vh);
      codeInput.scrollTop = Math.max(0, Math.min(maxScroll, Math.round(lineTop - vh * 0.4)));
    }
    gutter.scrollTop = codeInput.scrollTop;
    updatePcHighlightBar(curLine);
  }

  const LS_PREFIX = 'single8051.';
  const store = {
    get(k, d) { try { const v = localStorage.getItem(LS_PREFIX + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(LS_PREFIX + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  const SAVE_LABELS = {
    ready: ['自動儲存就緒', 'Auto-save ready'],
    restored: ['已載入上次程式', 'Restored last code'],
    saving: ['儲存中…', 'Saving…'],
    saved: ['已自動儲存', 'Auto-saved'],
    cleared: ['已清空並儲存', 'Cleared & saved'],
    loaded: ['已載入並儲存', 'Loaded & saved']
  };
  const saveBadge = document.getElementById('saveBadge');
  let saveStateKey = 'ready';
  let consoleHintKind = 'empty'; // 'empty' | 'restored' | null
  let saveTimer = null;
  let badgeTimer = null;
  function renderSaveBadge() {
    if (!saveBadge) return;
    const pair = SAVE_LABELS[saveStateKey] || SAVE_LABELS.saved;
    saveBadge.textContent = tr(pair[0], pair[1]);
  }
  function saveCodeNow(stateKey = 'saved') {
    clearTimeout(saveTimer);
    store.set('code', codeInput.value);
    saveStateKey = stateKey;
    renderSaveBadge();
    if (saveBadge) {
      saveBadge.className = 'save-badge saved';
      clearTimeout(badgeTimer);
      badgeTimer = setTimeout(() => { saveBadge.className = 'save-badge'; }, 1600);
    }
  }
  function scheduleSave() {
    saveStateKey = 'saving';
    renderSaveBadge();
    if (saveBadge) {
      saveBadge.className = 'save-badge saving';
    }
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => saveCodeNow('saved'), 450);
  }

  codeInput.addEventListener('scroll', () => {
    gutter.scrollTop = codeInput.scrollTop;
    const curLine = (!running && assembled) ? assembled.pcToLine[cpu.pc] : -1;
    updatePcHighlightBar(curLine);
  });

  codeInput.addEventListener('input', () => {
    errorLines.clear();
    updateGutter();
    scheduleSave();
  });

  codeInput.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = codeInput.selectionStart, end = codeInput.selectionEnd;
      codeInput.value = codeInput.value.slice(0, s) + '    ' + codeInput.value.slice(end);
      codeInput.selectionStart = codeInput.selectionEnd = s + 4;
      scheduleSave();
    }
  });

  gutter.addEventListener('click', (e) => {
    const div = e.target.closest('.gutter-line');
    if (!div) return;
    const ln = parseInt(div.dataset.line, 10);
    if (breakpoints.has(ln)) breakpoints.delete(ln);
    else breakpoints.add(ln);
    updateGutter();
  });

  /* --- Build Static RAM Table --- */
  let ramTds = [];
  const ramPrevVals = new Int16Array(128).fill(-1);
  let ramPrevSp = -1;
  function buildRamTable() {
    let html = '<thead><tr><th>ADDR</th>';
    for (let c = 0; c < 16; c++) html += `<th>+${c.toString(16).toUpperCase()}</th>`;
    html += '</tr></thead><tbody>';
    for (let r = 0; r < 8; r++) {
      html += `<tr><td class="addr-col">${hex2(r * 16)}H</td>`;
      for (let c = 0; c < 16; c++) {
        html += `<td id="ram_${r * 16 + c}">00</td>`;
      }
      html += '</tr>';
    }
    html += '</tbody>';
    ramTable.innerHTML = html;
    ramTds = Array.from({ length: 128 }, (_, i) => document.getElementById(`ram_${i}`));
    ramPrevVals.fill(-1);
    ramPrevSp = -1;
  }

  /* --- Render Hardware Visuals (60Hz) --- */
  function getLedRgbString() {
    return document.body.classList.contains('mono-leds') ? '255, 255, 255' : '239, 68, 68';
  }

  function renderHardware(useInstant) {
    const rgb = getLedRgbString();
    const total = cpu.frameCycles;

    // 7-Segment Display
    const p0 = cpu.sfr[cpu.P0];
    const p4 = cpu.sfr[cpu.P4];

    for (let d = 0; d < 4; d++) {
      let dTarget;
      if (useInstant || total === 0) {
        dTarget = ((p4 & (1 << d)) === 0) ? 1 : 0;
        digitBrightness[d] = dTarget;
      } else {
        const duty = cpu.digitOnCycles[d] / total;
        dTarget = duty > 0 ? Math.min(1, Math.pow(duty * 4.2, 0.5)) : 0;
        digitBrightness[d] = digitBrightness[d] * 0.45 + dTarget * 0.55;
      }
      digitDots[d].classList.toggle('on', digitBrightness[d] > 0.08);

      for (let s = 0; s < 8; s++) {
        const idx = d * 8 + s;
        let b;
        if (useInstant || total === 0) {
          b = (((p4 & (1 << d)) === 0) && ((p0 & (1 << s)) === 0)) ? 1 : 0;
          segBrightness[idx] = b;
        } else {
          const duty = cpu.segOnCycles[idx] / total;
          const target = duty > 0 ? Math.min(1, Math.pow(duty * 4.2, 0.5)) : 0;
          segBrightness[idx] = segBrightness[idx] * 0.45 + target * 0.55;
          if (segBrightness[idx] < 0.015) segBrightness[idx] = 0;
          b = segBrightness[idx];
        }

        const el = segEls[idx];
        if (b > 0.02) {
          const alpha = (0.18 + 0.82 * b).toFixed(3);
          el.style.fill = `rgba(${rgb}, ${alpha})`;
          el.style.filter = b > 0.35 ? `drop-shadow(0 0 ${(b * 4).toFixed(1)}px rgba(${rgb}, ${(b * 0.65).toFixed(2)}))` : 'none';
        } else {
          el.style.fill = '';
          el.style.filter = 'none';
        }
      }
    }

    // 8 LEDs (P1)
    const p1 = cpu.sfr[cpu.P1];
    for (let i = 0; i < 8; i++) {
      let b;
      if (useInstant || total === 0) {
        b = ((p1 & (1 << i)) === 0) ? 1 : 0;
        ledBrightness[i] = b;
      } else {
        const duty = cpu.ledOnCycles[i] / total;
        const target = duty > 0 ? Math.min(1, Math.pow(duty * 1.4, 0.55)) : 0;
        ledBrightness[i] = ledBrightness[i] * 0.35 + target * 0.65;
        if (ledBrightness[i] < 0.015) ledBrightness[i] = 0;
        b = ledBrightness[i];
      }

      const el = ledEls[i];
      if (b > 0.02) {
        const a = (0.25 + 0.75 * b).toFixed(3);
        el.style.background = `rgba(${rgb}, ${a})`;
        el.style.borderColor = `rgba(${rgb}, ${Math.min(1, 0.4 + b).toFixed(2)})`;
        el.style.boxShadow = `0 0 ${(10 * b).toFixed(1)}px rgba(${rgb}, ${(0.7 * b).toFixed(2)}), inset 0 1px 2px rgba(255,255,255,${(0.45 * b).toFixed(2)})`;
      } else {
        el.style.background = '';
        el.style.borderColor = '';
        el.style.boxShadow = '';
      }
    }

    cpu.clearFrameAccum();
  }

  /* --- Render Inspector / Debugger (diff-only DOM updates, skipped when Debug collapsed) --- */
  let lastStatusPc = '';
  let lastStatusCycles = '';
  let lastStatusTime = '';
  let lastBankNum = -1;
  let coreRegNodes = [];
  let flagNodes = [];
  let bankRegNodes = [];
  let timerRegNodes = [];
  let watchSig = '';
  let watchRowNodes = [];

  function syncRegCards(container, cache, list) {
    if (cache.length !== list.length) {
      cache.length = 0;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < list.length; i++) {
        const [k, v] = list[i];
        const card = document.createElement('div');
        card.className = 'reg-card';
        const nameEl = document.createElement('span');
        nameEl.className = 'r-name';
        nameEl.textContent = k;
        const valEl = document.createElement('span');
        valEl.className = 'r-val';
        valEl.textContent = v;
        card.appendChild(nameEl);
        card.appendChild(valEl);
        frag.appendChild(card);
        cache.push({ nameEl, valEl, lastName: k, lastVal: v });
      }
      container.replaceChildren(frag);
      return;
    }
    for (let i = 0; i < list.length; i++) {
      const [k, v] = list[i];
      const entry = cache[i];
      if (entry.lastName !== k) { entry.nameEl.textContent = k; entry.lastName = k; }
      if (entry.lastVal !== v) { entry.valEl.textContent = v; entry.lastVal = v; }
    }
  }

  function syncFlagChips(container, cache, flags) {
    if (cache.length !== flags.length) {
      cache.length = 0;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < flags.length; i++) {
        const [n, v] = flags[i];
        const el = document.createElement('span');
        el.className = v ? 'flag-chip set' : 'flag-chip';
        el.textContent = `${n}=${v}`;
        frag.appendChild(el);
        cache.push({ el, lastVal: v });
      }
      container.replaceChildren(frag);
      return;
    }
    for (let i = 0; i < flags.length; i++) {
      const [n, v] = flags[i];
      const entry = cache[i];
      if (entry.lastVal !== v) {
        entry.lastVal = v;
        entry.el.textContent = `${n}=${v}`;
        entry.el.className = v ? 'flag-chip set' : 'flag-chip';
      }
    }
  }

  function renderStatusMetrics() {
    const fosc = parseInt(selClock.value, 10);
    const ms = (cpu.cycles * 12 / fosc) * 1000;
    const pcStr = `${hex4(cpu.pc)}H`;
    if (stPC && pcStr !== lastStatusPc) { stPC.textContent = pcStr; lastStatusPc = pcStr; }
    if (stCycles) {
      const cycStr = cpu.cycles.toLocaleString();
      if (cycStr !== lastStatusCycles) { stCycles.textContent = cycStr; lastStatusCycles = cycStr; }
    }
    const timeStr = ms >= 10000 ? `${(ms / 1000).toFixed(2)} s` : `${ms.toFixed(2)} ms`;
    if (stTime && timeStr !== lastStatusTime) { stTime.textContent = timeStr; lastStatusTime = timeStr; }
  }

  function renderInspector(fullRam) {
    renderStatusMetrics();
    if (!debugOpen) return;

    const dptr = (cpu.sfr[cpu.DPH] << 8) | cpu.sfr[cpu.DPL];
    const p2 = cpu.getPortPins(cpu.P2);
    const p3 = cpu.getPortPins(cpu.P3);

    const coreList = [
      ['A (ACC)', `${hex2(cpu.sfr[cpu.ACC])}H`],
      ['B', `${hex2(cpu.sfr[cpu.B])}H`],
      ['DPTR', `${hex4(dptr)}H`],
      ['SP', `${hex2(cpu.sfr[cpu.SP])}H`],
      ['PSW', `${hex2(cpu.sfr[cpu.PSW])}H`],
      ['P0', `${hex2(cpu.sfr[cpu.P0])}H`],
      ['P1', `${hex2(cpu.sfr[cpu.P1])}H`],
      ['P2 (PIN)', `${hex2(p2)}H`],
      ['P3 (PIN)', `${hex2(p3)}H`],
      ['P4 (E8H)', `${hex2(cpu.sfr[cpu.P4])}H`]
    ];
    syncRegCards(coreRegsGrid, coreRegNodes, coreList);

    const psw = cpu.sfr[cpu.PSW];
    const ie = cpu.sfr[cpu.IE];
    const tcon = cpu.sfr[cpu.TCON];
    const flags = [
      ['CY', (psw >> 7) & 1], ['AC', (psw >> 6) & 1], ['F0', (psw >> 5) & 1],
      ['OV', (psw >> 2) & 1], ['P', psw & 1],
      ['EA', (ie >> 7) & 1], ['ET1', (ie >> 3) & 1], ['EX1', (ie >> 2) & 1], ['ET0', (ie >> 1) & 1], ['EX0', ie & 1],
      ['TR1', (tcon >> 6) & 1], ['TF1', (tcon >> 7) & 1], ['TR0', (tcon >> 4) & 1], ['TF0', (tcon >> 5) & 1]
    ];
    syncFlagChips(flagsRow, flagNodes, flags);

    const bank = (psw >> 3) & 3;
    if (bank !== lastBankNum) {
      bankNum.textContent = bank;
      lastBankNum = bank;
    }
    const bankList = [];
    for (let i = 0; i < 8; i++) {
      const val = cpu.iram[bank * 8 + i];
      bankList.push([`R${i}`, `${hex2(val)}H (${val})`]);
    }
    syncRegCards(bankRegsGrid, bankRegNodes, bankList);

    const timerList = [
      ['TMOD', `${hex2(cpu.sfr[cpu.TMOD])}H`],
      ['TCON', `${hex2(tcon)}H`],
      ['TH0:TL0', `${hex2(cpu.sfr[cpu.TH0])}${hex2(cpu.sfr[cpu.TL0])}H`],
      ['TH1:TL1', `${hex2(cpu.sfr[cpu.TH1])}${hex2(cpu.sfr[cpu.TL1])}H`],
      ['IE', `${hex2(ie)}H`],
      ['IP', `${hex2(cpu.sfr[cpu.IP])}H`],
      ['ISR LVL', cpu.isrStack.length ? `L${cpu.isrStack[cpu.isrStack.length - 1]}` : 'MAIN']
    ];
    syncRegCards(timerRegsGrid, timerRegNodes, timerList);

    if (fullRam) {
      // Watch table for user EQU RAM variables (diff-only updates)
      const syms = (assembled && assembled.userRamSymbols.length > 0) ? assembled.userRamSymbols : null;
      const nextSig = syms ? syms.map(s => `${s.name}:${s.addr}`).join(',') : `EMPTY:${simLang}`;
      if (nextSig !== watchSig) {
        watchSig = nextSig;
        watchRowNodes.length = 0;
        if (syms) {
          const frag = document.createDocumentFragment();
          for (const sym of syms) {
            const val = cpu.iram[sym.addr];
            const trEl = document.createElement('tr');
            const tdName = document.createElement('td');
            const strong = document.createElement('strong');
            strong.textContent = sym.name;
            tdName.appendChild(strong);
            const tdAddr = document.createElement('td');
            tdAddr.textContent = `${hex2(sym.addr)}H`;
            const tdHex = document.createElement('td');
            tdHex.textContent = `${hex2(val)}H`;
            const tdDec = document.createElement('td');
            tdDec.textContent = String(val);
            const tdBin = document.createElement('td');
            tdBin.textContent = `${bin8(val)}B`;
            trEl.append(tdName, tdAddr, tdHex, tdDec, tdBin);
            frag.appendChild(trEl);
            watchRowNodes.push({ addr: sym.addr, tdHex, tdDec, tdBin, lastVal: val });
          }
          watchTbody.replaceChildren(frag);
        } else {
          const trEl = document.createElement('tr');
          const tdEl = document.createElement('td');
          tdEl.colSpan = 5;
          tdEl.style.color = 'var(--ink-faint)';
          tdEl.textContent = tr('尚無 00H–7FH 區段的 EQU 變數', 'No EQU symbols in 00H–7FH');
          trEl.appendChild(tdEl);
          watchTbody.replaceChildren(trEl);
        }
      } else if (syms) {
        for (let i = 0; i < watchRowNodes.length; i++) {
          const row = watchRowNodes[i];
          const val = cpu.iram[row.addr];
          if (val !== row.lastVal) {
            row.lastVal = val;
            row.tdHex.textContent = `${hex2(val)}H`;
            row.tdDec.textContent = String(val);
            row.tdBin.textContent = `${bin8(val)}B`;
          }
        }
      }

      // RAM 00H-7FH grid (diff-only updates)
      const sp = cpu.sfr[cpu.SP];
      for (let i = 0; i < 128; i++) {
        const td = ramTds[i];
        if (!td) continue;
        const val = cpu.iram[i];
        const prev = ramPrevVals[i];
        const spChanged = (i === sp || i === ramPrevSp) && sp !== ramPrevSp;
        if (val !== prev || spChanged) {
          if (val !== prev) {
            td.textContent = hex2(val);
            ramPrevVals[i] = val;
          }
          td.className = (i === sp) ? 'sp-cell' : (val !== 0 ? 'nonzero' : '');
        }
      }
      ramPrevSp = sp;

      // Highlight current line in disasm
      if (!running) {
        const rows = disasmList.querySelectorAll('.disasm-row');
        for (const r of rows) {
          r.classList.toggle('current', parseInt(r.dataset.addr, 10) === cpu.pc);
        }
      }
    }
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function setConsoleLines(lines, cls) {
    const frag = document.createDocumentFragment();
    for (const text of lines) {
      const div = document.createElement('div');
      if (cls) div.className = cls;
      div.textContent = text;
      frag.appendChild(div);
    }
    consoleBox.replaceChildren(frag);
  }

  function renderDisasm() {
    if (!assembled) { disasmList.innerHTML = ''; return; }
    disasmList.innerHTML = assembled.listing.map(item => {
      const bStr = item.bytes.slice(0, 4).map(hex2).join(' ') + (item.bytes.length > 4 ? ' ..' : '');
      return `<div class="disasm-row" data-addr="${item.addr}"><span class="da-addr">${hex4(item.addr)}H</span><span class="da-bytes">${bStr}</span><span>${esc(item.text)}</span></div>`;
    }).join('');
  }

  function renderAll(useInstant = true) {
    renderHardware(useInstant);
    renderInspector(true);
    updateGutter();
  }

  /* --- Simulation Control --- */
  function setStatus(text, mode) {
    stState.textContent = text;
    stateDot.className = 'state-dot' + (mode ? ' ' + mode : '');
    if (statusPill) statusPill.className = 'status-pill' + (mode ? ' ' + mode : '');
  }

  let toastEl = null;
  let toastTimer = null;
  function showToast(text, type = 'warn', action = null) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'sim-toast';
      toastEl.setAttribute('role', 'alert');
      toastEl.setAttribute('aria-live', 'assertive');
      document.body.appendChild(toastEl);
    }
    toastEl.className = `sim-toast ${type}`;
    toastEl.replaceChildren();
    const icon = document.createElement('span');
    icon.className = 'st-icon';
    icon.textContent = type === 'error' ? '!' : 'i';
    const msg = document.createElement('span');
    msg.className = 'st-msg';
    msg.textContent = text;
    toastEl.append(icon, msg);
    if (action) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'st-action';
      btn.textContent = action.label;
      btn.addEventListener('click', () => { hideToast(); action.fn(); });
      toastEl.appendChild(btn);
    }
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'st-close';
    close.setAttribute('aria-label', tr('關閉', 'Close'));
    close.textContent = '✕';
    close.addEventListener('click', hideToast);
    toastEl.appendChild(close);
    void toastEl.offsetWidth;
    const topbar = document.querySelector('.topbar');
    toastEl.style.top = topbar ? `${Math.round(topbar.getBoundingClientRect().bottom + 10)}px` : '';
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 5200);
  }
  function hideToast() {
    clearTimeout(toastTimer);
    if (toastEl) toastEl.classList.remove('show');
  }
  function flashStatus() {
    if (!statusPill) return;
    statusPill.classList.remove('flash');
    void statusPill.offsetWidth;
    statusPill.classList.add('flash');
  }
  function warnCannotStart(verb = 'RUN') {
    if (!codeInput.value.trim()) {
      setStatus('NO PROGRAM', 'warn');
      showToast(
        tr(`還沒有程式可以執行：請先在左側編輯區貼上或開啟 .ASM，再按 ${verb}。`, `No program to run yet: paste or open an .ASM file in the editor first, then press ${verb}.`),
        'warn',
        { label: tr('聚焦編輯區', 'Focus Editor'), fn: () => codeInput.focus() }
      );
    } else {
      showToast(
        tr('組譯失敗，請先修正紅色標示的錯誤行再執行。', 'Assembly failed — fix the highlighted error lines first.'),
        'error'
      );
    }
    flashStatus();
  }

  function trackEvent(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
  }

  function doAssemble() {
    stopRun();
    errorLines.clear();
    consoleHintKind = null;
    const res = asm.assemble(codeInput.value);
    if (!res.ok) {
      assembled = null;
      for (const err of res.errors) errorLines.add(err.line);
      setConsoleLines(res.errors.map(e => e.message), 'err');
      setStatus('ASM ERROR', 'error');
      updateGutter();
      trackEvent('sim_assemble', { board: 'single', ok: false });
      return false;
    }

    assembled = res;
    cpu.loadROM(res.rom);
    segBrightness.fill(0);
    digitBrightness.fill(0);
    ledBrightness.fill(0);
    renderDisasm();

    const symCount = res.userRamSymbols.length;
    setConsoleLines([`ASSEMBLE OK · ${res.totalBytes} bytes generated · ${symCount} RAM watch symbols · Ready at 0000H`], 'ok');
    setStatus('READY', '');
    renderAll(true);
    trackEvent('sim_assemble', { board: 'single', ok: true });
    return true;
  }

  function startRun() {
    if (!codeInput.value.trim()) {
      warnCannotStart('RUN');
      return;
    }
    if (!assembled) {
      if (!doAssemble()) {
        warnCannotStart('RUN');
        return;
      }
    }
    hideToast();
    running = true;
    btnRun.textContent = 'PAUSE';
    btnRun.classList.add('is-running');
    setStatus('RUNNING', 'running');
    updateGutter();
    trackEvent('sim_run', { board: 'single' });
    lastFrameTs = performance.now();
    rafId = requestAnimationFrame(runLoop);
  }

  function stopRun(statusText = 'PAUSED') {
    const wasRunning = running;
    running = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    for (let i = 0; i < 16; i++) {
      if (cpu.keyReleaseAtCycle[i] > 0) {
        cpu.setKeyPhysical(i, false, 0);
        syncKeyVisual(i);
      }
    }
    btnRun.textContent = 'RUN';
    btnRun.classList.remove('is-running');
    if (assembled && (wasRunning || statusText !== 'PAUSED')) {
      setStatus(statusText, statusText === 'PAUSED' ? 'paused' : '');
    }
    renderAll(true);
  }

  function runLoop(now) {
    if (!running) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTs) / 1000));
    lastFrameTs = now;

    const fosc = parseInt(selClock.value, 10);
    const speed = parseFloat(selSpeed.value);
    const targetCycles = Math.max(1, Math.round(dt * (fosc / 12) * speed));

    let executed = 0;
    let hitBp = false;
    const hasBp = breakpoints.size > 0;
    const t0 = performance.now();
    let n = 0;

    while (executed < targetCycles) {
      executed += cpu.step();
      if (hasBp) {
        const ln = assembled.pcToLine[cpu.pc];
        if (ln > 0 && breakpoints.has(ln)) {
          hitBp = true;
          break;
        }
      }
      // Frame time-budget safety valve to keep interactions responsive (low INP)
      if ((++n & 8191) === 0 && performance.now() - t0 > 14) break;
    }

    frameCounter++;
    renderHardware(false);
    renderStatusMetrics();
    if (debugOpen && (frameCounter & 3) === 0) {
      renderInspector((frameCounter & 7) === 0);
    }

    if (hitBp) {
      stopRun(`BREAK @ L${assembled.pcToLine[cpu.pc]}`);
      scrollToCurrentLine();
      return;
    }
    rafId = requestAnimationFrame(runLoop);
  }

  function doStep() {
    if (running) stopRun();
    if (!codeInput.value.trim()) {
      warnCannotStart('STEP');
      return;
    }
    if (!assembled) {
      if (!doAssemble()) {
        warnCannotStart('STEP');
        return;
      }
    }
    hideToast();
    cpu.step();
    setStatus('STEP', 'step');
    renderAll(true);
    scrollToCurrentLine();
  }

  function doReset() {
    stopRun();
    if (!assembled) {
      doAssemble();
      return;
    }
    cpu.reset();
    segBrightness.fill(0);
    digitBrightness.fill(0);
    ledBrightness.fill(0);
    setStatus('RESET', '');
    renderAll(true);
  }

  /* --- Wire Buttons & Tabs --- */
  btnAssemble.addEventListener('click', doAssemble);
  btnRun.addEventListener('click', () => running ? stopRun() : startRun());
  btnStep.addEventListener('click', doStep);
  btnReset.addEventListener('click', doReset);

  btnTheme.addEventListener('click', () => {
    const mono = document.body.classList.toggle('mono-leds');
    btnTheme.textContent = mono ? 'LED: MONO' : 'LED: RED';
    if (!running) renderHardware(true);
  });

  btnKeyMode.addEventListener('click', () => {
    cpu.keyMode = cpu.keyMode === 'direct' ? 'matrix' : 'direct';
    btnKeyMode.textContent = cpu.keyMode === 'direct' ? 'MODE: DIRECT (P2+P3)' : 'MODE: 4x4 MATRIX (P2)';
    for (let i = 0; i < 16; i++) { cpu.keyLatched[i] = 0; cpu.setKeyPhysical(i, false); }
    buildKeypad();
    if (!running) renderAll(true);
  });

  function syncCpuClock() {
    cpu.cyclesPerMs = parseInt(selClock.value, 10) / 12000;
  }
  syncCpuClock();
  selClock.addEventListener('change', syncCpuClock);

  btnBounce.classList.toggle('on', cpu.bounceEnabled);
  btnBounce.textContent = cpu.bounceEnabled ? 'BOUNCE: ON (~15ms)' : 'BOUNCE: OFF';
  btnBounce.addEventListener('click', () => {
    cpu.bounceEnabled = !cpu.bounceEnabled;
    btnBounce.classList.toggle('on', cpu.bounceEnabled);
    btnBounce.textContent = cpu.bounceEnabled ? 'BOUNCE: ON (~15ms)' : 'BOUNCE: OFF';
  });

  btnReleaseAll.addEventListener('click', () => {
    for (let i = 0; i < 16; i++) {
      cpu.keyLatched[i] = 0;
      cpu.setKeyPhysical(i, false);
      syncKeyVisual(i);
    }
    if (!running) renderAll(true);
  });

  btnLoadFile.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      codeInput.value = ev.target.result;
      saveCodeNow('loaded');
      breakpoints.clear();
      trackEvent('sim_load_file', { board: 'single' });
      doAssemble();
    };
    reader.readAsText(file);
    fileInput.value = '';
  });

  document.getElementById('btnClearCode').addEventListener('click', () => {
    if (!codeInput.value.trim()) return;
    if (!window.confirm(tr('確定要清空目前的程式碼嗎？', 'Clear all current source code?'))) return;
    codeInput.value = '';
    breakpoints.clear();
    errorLines.clear();
    updateGutter();
    saveCodeNow('cleared');
    consoleHintKind = null;
    setConsoleLines([tr('已清空程式碼。', 'Cleared source code.')], 'ok');
  });

  /* --- Collapsible Debug Panel --- */
  const debugPanel = document.getElementById('debugPanel');
  const btnDebugToggle = document.getElementById('btnDebugToggle');
  let debugOpen = store.get('debugPanelOpen', true);
  function applyDebugOpen(open, persist) {
    debugOpen = !!open;
    if (persist) store.set('debugPanelOpen', debugOpen);
    debugPanel.classList.toggle('is-hidden', !debugOpen);
    btnDebugToggle.textContent = debugOpen ? tr('DEBUG: 顯示', 'DEBUG: ON') : tr('DEBUG: 隱藏', 'DEBUG: OFF');
    btnDebugToggle.classList.toggle('active-toggle', debugOpen);
    if (debugOpen && ramTds.length) renderInspector(true);
    if (persist) trackEvent('toggle_debug', { board: 'single', open: debugOpen });
  }
  applyDebugOpen(debugOpen, false);
  btnDebugToggle.addEventListener('click', () => applyDebugOpen(!debugOpen, true));

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
      renderInspector(true);
    });
  });

  /* --- Modals (Welcome Mode, Guide, Anonymous Contact via Web3Forms) --- */
  const WEB3FORMS_KEY = '9bc0596f-4f0a-4dce-8c42-d479d53dd3ea';
  const welcomeModal = document.getElementById('welcomeModal');
  const guideModal = document.getElementById('guideModal');
  const contactModal = document.getElementById('contactModal');

  function openModal(el) { if (el) el.classList.add('open'); }
  function closeModal(el) { if (el) el.classList.remove('open'); }
  function switchGuideTab(tabName) {
    guideModal.querySelectorAll('[data-gtab]').forEach(t => t.classList.toggle('active', t.dataset.gtab === tabName));
    guideModal.querySelectorAll('[data-gpane]').forEach(p => p.classList.toggle('active', p.dataset.gpane === tabName));
  }
  function openGuide(tabName = 'start') {
    switchGuideTab(tabName);
    openModal(guideModal);
    trackEvent('open_guide', { board: 'single', tab: tabName });
  }
  function openContact() {
    const st = document.getElementById('cfStatus');
    st.textContent = '';
    st.className = 'cf-status';
    openModal(contactModal);
    trackEvent('open_contact', { board: 'single' });
    setTimeout(() => document.getElementById('cfMessage').focus(), 40);
  }

  document.getElementById('btnGuide').addEventListener('click', () => openGuide('start'));
  document.getElementById('btnFooterGuide').addEventListener('click', () => openGuide('start'));
  document.getElementById('btnFooterPrivacy').addEventListener('click', () => openGuide('privacy'));
  document.getElementById('btnFooterContact').addEventListener('click', openContact);
  document.getElementById('btnGuideToContact').addEventListener('click', () => {
    closeModal(guideModal);
    openContact();
  });
  guideModal.querySelectorAll('[data-gtab]').forEach(btn => {
    btn.addEventListener('click', () => switchGuideTab(btn.dataset.gtab));
  });
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(document.getElementById(btn.dataset.closeModal)));
  });
  for (const m of [welcomeModal, guideModal, contactModal]) {
    m.addEventListener('click', (e) => {
      if (e.target === m) closeModal(m);
    });
  }

  // First-visit mode selection (symmetric on both index.html and dual.html)
  function getPreferredMode() {
    try { return localStorage.getItem('sim8051.preferredMode'); } catch (e) { return null; }
  }
  function setPreferredMode(mode) {
    try { localStorage.setItem('sim8051.preferredMode', mode); } catch (e) { /* ignore */ }
  }

  const linkDualMode = document.getElementById('linkDualMode');
  if (linkDualMode) {
    linkDualMode.addEventListener('click', () => {
      if (getPreferredMode()) setPreferredMode('dual');
      trackEvent('switch_mode', { from: 'single', to: 'dual' });
    });
  }

  document.getElementById('btnChooseSingle').addEventListener('click', () => {
    const remember = document.getElementById('chkRememberMode').checked;
    if (remember) setPreferredMode('single');
    trackEvent('select_mode', { mode: 'single', remember, entry: 'single' });
    closeModal(welcomeModal);
    codeInput.focus();
  });
  document.getElementById('btnChooseDual').addEventListener('click', () => {
    const remember = document.getElementById('chkRememberMode').checked;
    if (remember) setPreferredMode('dual');
    trackEvent('select_mode', { mode: 'dual', remember, entry: 'single' });
    window.location.replace('dual.html?switch=1');
  });

  const CONTACT_COOLDOWN_MS = 30000;
  const contactForm = document.getElementById('contactForm');
  const cfStatus = document.getElementById('cfStatus');
  const cfSubmit = document.getElementById('cfSubmit');
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const botEl = contactForm.querySelector('input[name="botcheck"]');
    if (botEl && botEl.checked) {
      contactForm.reset();
      closeModal(contactModal);
      return;
    }
    try {
      const lastTs = Number(sessionStorage.getItem('sim8051.lastContactTs') || 0);
      const remain = Math.ceil((CONTACT_COOLDOWN_MS - (Date.now() - lastTs)) / 1000);
      if (remain > 0) {
        cfStatus.textContent = tr(`請稍候 ${remain} 秒後再送出，避免重複傳送。`, `Please wait ${remain}s before sending another message.`);
        cfStatus.className = 'cf-status err';
        return;
      }
    } catch (err) { /* ignore */ }
    const msg = document.getElementById('cfMessage').value.trim();
    if (!msg) {
      cfStatus.textContent = tr('請填寫訊息內容。', 'Please enter a message.');
      cfStatus.className = 'cf-status err';
      return;
    }
    const category = document.getElementById('cfCategory').value;
    const replyTo = document.getElementById('cfReply').value.trim();
    cfSubmit.disabled = true;
    cfSubmit.textContent = tr('送出中…', 'Sending…');
    cfStatus.textContent = '';
    cfStatus.className = 'cf-status';
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[8051 Single Simulator] ${category}`,
          from_name: '8051 Simulator Anonymous User',
          botcheck: !!(botEl && botEl.checked),
          page: 'index.html (單板模擬器)',
          lang: simLang,
          version: 'v2.0',
          category,
          reply_contact: replyTo || '（匿名，未留聯絡方式）',
          message: msg
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        try { sessionStorage.setItem('sim8051.lastContactTs', String(Date.now())); } catch (err) { /* ignore */ }
        cfStatus.textContent = tr('已匿名送出，感謝你的回饋！', 'Sent anonymously — thank you for your feedback!');
        cfStatus.className = 'cf-status ok';
        contactForm.reset();
        trackEvent('contact_submit', { board: 'single', category, ok: true });
        setTimeout(() => closeModal(contactModal), 1400);
      } else {
        throw new Error(data.message || 'Submit failed');
      }
    } catch (err) {
      cfStatus.textContent = tr('送出時發生錯誤，請稍後再試。', 'Failed to send. Please try again later.');
      cfStatus.className = 'cf-status err';
      trackEvent('contact_submit', { board: 'single', category, ok: false });
    } finally {
      cfSubmit.disabled = false;
      cfSubmit.textContent = tr('匿名送出', 'Send Anonymously');
    }
  });

  /* --- Language Switcher --- */
  const btnLang = document.getElementById('btnLang');
  const langDropdown = document.getElementById('langDropdown');
  const langCurrentLabel = document.getElementById('langCurrentLabel');
  function closeLangMenu() {
    langDropdown.classList.remove('open');
    btnLang.setAttribute('aria-expanded', 'false');
  }
  function renderConsoleHint() {
    if (consoleHintKind === 'restored') {
      setConsoleLines([tr(
        '已自動還原上次程式碼，按 ASSEMBLE (Ctrl+Enter) 或 RUN 即可執行。',
        'Automatically restored your previous code. Press ASSEMBLE (Ctrl+Enter) or RUN.'
      )], 'ok');
    } else if (consoleHintKind === 'empty') {
      setConsoleLines([tr(
        '請貼上或輸入程式碼，再按 ASSEMBLE (Ctrl+Enter) 或 RUN。',
        'Paste or enter assembly code, then press ASSEMBLE (Ctrl+Enter) or RUN.'
      )], 'ok');
    }
  }
  function applyLanguage(lang, persist) {
    simLang = lang === 'en' ? 'en' : 'zh-TW';
    if (persist) {
      try { localStorage.setItem('sim8051.lang', simLang); } catch (e) { /* ignore */ }
      trackEvent('switch_lang', { board: 'single', lang: simLang });
    }
    const dict = I18N_SINGLE[simLang];
    document.documentElement.lang = simLang === 'en' ? 'en' : 'zh-Hant';
    document.title = dict.docTitle;
    langCurrentLabel.textContent = simLang === 'en' ? 'EN' : '中文';
    langDropdown.querySelectorAll('.lang-opt').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === simLang);
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const k = el.dataset.i18nHtml;
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const k = el.dataset.i18nTitle;
      if (dict[k] !== undefined) el.title = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const k = el.dataset.i18nPlaceholder;
      if (dict[k] !== undefined) el.placeholder = dict[k];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const k = el.dataset.i18nAria;
      if (dict[k] !== undefined) el.setAttribute('aria-label', dict[k]);
    });

    applyDebugOpen(debugOpen, false);
    renderSaveBadge();
    renderConsoleHint();
    renderInspector(true);
  }

  const btnHwSettings = document.getElementById('btnHwSettings');
  const hwSettingsPopover = document.getElementById('hwSettingsPopover');
  function closeHwSettings() {
    if (!hwSettingsPopover || !btnHwSettings) return;
    hwSettingsPopover.classList.remove('open');
    btnHwSettings.setAttribute('aria-expanded', 'false');
  }
  if (btnHwSettings && hwSettingsPopover) {
    btnHwSettings.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLangMenu();
      const open = hwSettingsPopover.classList.toggle('open');
      btnHwSettings.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  btnLang.addEventListener('click', (e) => {
    e.stopPropagation();
    closeHwSettings();
    const open = langDropdown.classList.toggle('open');
    btnLang.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  langDropdown.querySelectorAll('.lang-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      closeLangMenu();
      applyLanguage(opt.dataset.lang, true);
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#langWrap')) closeLangMenu();
    if (!e.target.closest('#hwSettingsWrap')) closeHwSettings();
  });

  /* --- Initial Boot --- */
  const urlParams = new URLSearchParams(window.location.search);
  const isManualSwitch = urlParams.get('switch') === '1';
  if (isManualSwitch) {
    try { window.history.replaceState(null, '', window.location.pathname); } catch (e) { /* ignore */ }
  } else {
    const pref = getPreferredMode();
    if (pref === 'dual') {
      window.location.replace('dual.html');
      return;
    }
  }

  buildSevenSegments();
  buildLeds();
  buildKeypad();
  buildRamTable();
  const savedCode = store.get('code', '');
  codeInput.value = savedCode;
  saveStateKey = savedCode.trim() ? 'restored' : 'ready';
  consoleHintKind = savedCode.trim() ? 'restored' : 'empty';
  applyLanguage(simLang, false);
  renderAll(true);

  if (!isManualSwitch && !getPreferredMode()) {
    openModal(welcomeModal);
  } else {
    codeInput.focus();
  }

  // Expose for debugging / automated tests
  window.singleSim = { cpu, doAssemble, startRun, stopRun, doStep, doReset };
})();
