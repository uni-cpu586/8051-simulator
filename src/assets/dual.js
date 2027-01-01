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
const isEn = () => simLang === 'en';
const tr = (zh, en) => (simLang === 'en' ? en : zh);

const I18N_DUAL = {
  'zh-TW': {
    docTitle: 'Dual 8051 Board Simulator · 雙板互連模擬器',
    modeSwitchAria: '模擬模式切換',
    modeSingle: '單板',
    modeSingleTitle: '切換到單板模擬器',
    modeDual: '雙板',
    tipAssembleAll: '組譯兩塊板子的程式並同時重置 (Ctrl+Enter)',
    tipRun: '兩塊板子同時執行 / 暫停',
    tipStep: '單步執行 (F10)：執行時脈落後的那塊板子的一個指令',
    tipReset: '同時重置兩塊板子',
    tipClock: '兩塊板子共用的震盪頻率 (12T 模式)',
    tipSpeed: '模擬速度倍率',
    tipTimerMode: 'IDEAL: 消除計時器中斷重載延遲（較精準）｜REAL: 模擬真實硬體 ISR 重載延遲',
    tipTheme: '切換 LED 與七段顯示器發光色',
    tipHwSettings: '模擬速度、計時器與顯示設定',
    lblSimSpeed: '模擬速度',
    lblTimerMode: '計時器模式',
    lblLedTheme: 'LED / 七段發光色',
    langAria: '切換語言',
    tipGuide: '板子操作與使用說明',
    btnGuideLabel: '使用說明',
    tabHw: 'HARDWARE · 硬體與接線',
    tabCodeSuffix: '· 程式碼',
    wirePanelTitle: 'WIRING · 接線面板',
    btnWireAdd: '+ 加入接線',
    btnWireSwap: 'A ⇄ B 對調',
    tipWireSwap: '把所有接線的 A / B 對調',
    btnWireClear: '清除全部',
    wireNoteHtml:
      '<b>接線規則</b>：所有線為開汲極 wired-AND，任一端輸出 0 整條線就是 0；兩塊板子 <b>GND 已共地</b>。<br>' +
      '<b>視覺接線</b>：點第一支腳會出現跟隨滑鼠的導引線，再點目標腳即完成連線並收起線條；按 <b>Esc</b>、右鍵或點空白處可取消。<br>' +
      '<b>拆除接線</b>：右鍵接腳或點擊清單右側 ✕ 即可移除。<br>' +
      '<b>常用腳位</b>：P3.0=RXD、P3.1=TXD、P3.2=INT0、P3.3=INT1、P3.4=T0、P3.5=T1。',
    tipBoardRename: '點擊可改名',
    tipKeyMode: '切換直連 16 鍵 (P2+P3) 或 P2 4x4 矩陣模式',
    tipBounce: '按鍵彈跳模擬 (~10ms)',
    tipRelease: '放開所有鎖定的按鍵',
    keypadHintRight: '左鍵=瞬時 · 右鍵/Shift=鎖定',
    pinHeaderTitle: 'PIN HEADER · 點擊接腳以接線',
    pinWiredLegend: '已接線',
    tipSaveBadge: '程式碼會自動儲存在此裝置的瀏覽器',
    tipDebugToggle: '顯示或隱藏暫存器、PC、記憶體等 Debug 面板',
    tipBtnAsm: '組譯此板程式 (兩塊板子會一起重置)',
    tipClearCode: '清空目前程式碼',
    btnClearCode: '清空',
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
    guideTitle: 'DUAL 8051 模擬器使用說明',
    gtabStart: '快速上手',
    gtabHw: '硬體與接線',
    gtabDebug: 'Debug 與快捷鍵',
    gtabPrivacy: '關於與隱私',
    gpaneStartHtml:
      '<ol class="guide-steps">' +
      '<li><b>撰寫或載入程式</b>：切換到上方 <b>BOARD A · 程式碼</b> 與 <b>BOARD B · 程式碼</b> 分頁，直接貼上 Keil A51 組合語言或按 <code>OPEN .ASM/.TXT</code> 載入。程式會自動儲存在目前裝置瀏覽器中。</li>' +
      '<li><b>完成雙板接線</b>：回到 <b>HARDWARE · 硬體與接線</b>，直接點板子上的兩支接腳（接線過程中會有跟隨滑鼠的導引線輔助），或用中間接線面板下拉選單加入。</li>' +
      '<li><b>組譯並執行</b>：按上方 <code>ASSEMBLE ALL</code> 組譯兩塊板子，再按 <code>RUN</code> 同步執行，或使用 <code>STEP</code> 單步追蹤。</li>' +
      '<li><b>切換單板模式</b>：若只需測試單一晶片，可隨時點擊左上角 <b>單板 / 雙板</b> 切換器。</li>' +
      '</ol>',
    gpaneHwHtml:
      '<div class="guide-card">' +
      '<b>板載周邊（低態動作 0 = ON，BIT0 = 左）</b><br>' +
      '• <b>4-DIGIT 7-SEG</b>：P0 控制段碼、P4 (0E8H) 控制掃描位數。<br>' +
      '• <b>8x LED</b>：對應 P1.0（左）至 P1.7（右）。<br>' +
      '• <b>16-KEY</b>：對應 P2 / P3，按下為 0；<b>左鍵</b>瞬時按下、<b>右鍵或 Shift+點擊</b>鎖定按住。' +
      '</div>' +
      '<div class="guide-card">' +
      '<b>視覺化接線與電氣規則</b><br>' +
      '• 所有連線皆採<b>開汲極 wired-AND</b>（任一端輸出 0 整條線即為 0），兩塊板子 GND 已共地。<br>' +
      '• 點一支腳會出現跟隨滑鼠的導引線，點另一支腳完成後線條會自動收起（接線標記保留於接腳色框與中間清單）；按 <span class="kbd">Esc</span>、右鍵或點空白處可取消。<br>' +
      '• <b>右鍵點擊接腳</b>或按清單右側 <code>✕</code> 可快速拆除接線。' +
      '</div>',
    gpaneDebugHtml:
      '<div class="guide-card">' +
      '<b>可收合 Debug 面板</b><br>' +
      '在程式碼分頁右上角點擊 <code>DEBUG: 顯示 / 隱藏</code>，即可展開或收合右側的暫存器、PC、旗標、RAM 與反組譯檢視區（預設隱藏，讓程式碼區維持全寬）。偏好設定會自動記憶。' +
      '</div>' +
      '<div class="guide-card">' +
      '<b>常用操作與快捷鍵</b><br>' +
      '• <span class="kbd">Ctrl</span> + <span class="kbd">Enter</span>：組譯目前分頁（硬體頁則組譯全部）。<br>' +
      '• <span class="kbd">F10</span>：單步執行下一個指令。<br>' +
      '• <span class="kbd">Esc</span>：取消接線選取或關閉彈窗。<br>' +
      '• <b>設定斷點</b>：點擊程式碼左側行號即可切換紅點斷點。' +
      '</div>',
    gpanePrivacyHtml:
      '<div class="guide-card">' +
      '<b>非官方教學與練習工具</b><br>' +
      '本網站為個人製作之 8051 / MPC82G516 網頁模擬器，僅供學習與實作練習使用；MPC82G516、Keil A51 等相關名稱與規格之權利歸原權利人所有。' +
      '</div>' +
      '<div class="guide-card">' +
      '<b>資料儲存與匿名分析</b><br>' +
      '• 你撰寫的程式碼、接線與介面偏好僅儲存在本機瀏覽器的 <code>localStorage</code>，不會上傳至任何伺服器。<br>' +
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
    cfSubmit: '匿名送出',
    btnUartMonitor: 'UART 監控',
    tipUartMonitor: '展開或收合 UART 序列埠即時監控視窗',
    uartDrawerTitle: 'UART SERIAL MONITOR',
    uartFilterAll: '全部',
    uartClear: '清除',
    uartEmpty: '尚無 UART 傳輸資料。連接 P3.1 (TXD) 與 P3.0 (RXD) 並按下 RUN 執行 UART 程式後，即可即時檢視 TX / RX 位元組流。'
  },
  en: {
    docTitle: 'Dual 8051 Board Simulator · Pin-to-Pin Interconnect',
    modeSwitchAria: 'Simulation Mode Switcher',
    modeSingle: 'Single',
    modeSingleTitle: 'Switch to Single-Board Simulator',
    modeDual: 'Dual',
    tipAssembleAll: 'Assemble both boards and reset synchronously (Ctrl+Enter)',
    tipRun: 'Run / Pause both boards synchronously',
    tipStep: 'Single-step (F10): execute one instruction on the lagging board',
    tipReset: 'Reset both boards synchronously',
    tipClock: 'Shared oscillator frequency for both boards (12T mode)',
    tipSpeed: 'Simulation speed multiplier',
    tipTimerMode: 'IDEAL: compensate ISR reload latency | REAL: hardware ISR reload delay',
    tipTheme: 'Toggle LED & 7-segment display color',
    tipHwSettings: 'Simulation speed, timer & LED settings',
    lblSimSpeed: 'Sim Speed',
    lblTimerMode: 'Timer Mode',
    lblLedTheme: 'LED / 7-Seg Color',
    langAria: 'Switch Language',
    tipGuide: 'Board operation & user guide',
    btnGuideLabel: 'Guide',
    tabHw: 'HARDWARE & WIRING',
    tabCodeSuffix: '· CODE',
    wirePanelTitle: 'WIRING PANEL',
    btnWireAdd: '+ Add Wire',
    btnWireSwap: 'Swap A ⇄ B',
    tipWireSwap: 'Swap Board A / B on all wires',
    btnWireClear: 'Clear All',
    wireNoteHtml:
      '<b>Electrical Rule</b>: Open-drain wired-AND — if any connected pin drives 0, the whole net is 0. Both boards share <b>common GND</b>.<br>' +
      '<b>Visual Wiring</b>: Click a pin to pull a live guide wire with your cursor, then click the target pin to connect (line hides after connecting). Press <b>Esc</b>, right-click, or click blank space to cancel.<br>' +
      '<b>Remove Wire</b>: Right-click a wired pin or click ✕ in the list.<br>' +
      '<b>Common Pins</b>: P3.0=RXD, P3.1=TXD, P3.2=INT0, P3.3=INT1, P3.4=T0, P3.5=T1.',
    tipBoardRename: 'Click to rename',
    tipKeyMode: 'Toggle Direct 16-key (P2+P3) or 4x4 Matrix (P2)',
    tipBounce: 'Simulate switch bounce (~10ms)',
    tipRelease: 'Release all latched keys',
    keypadHintRight: 'Left-click=Momentary · Right/Shift=Latch',
    pinHeaderTitle: 'PIN HEADER · CLICK PINS TO WIRE',
    pinWiredLegend: 'WIRED',
    tipSaveBadge: 'Code is automatically saved in this browser',
    tipDebugToggle: 'Show or hide Registers, PC, RAM & Disassembly panel',
    tipBtnAsm: 'Assemble this board (resets both boards together)',
    tipClearCode: 'Clear current source code',
    btnClearCode: 'CLEAR',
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
    guideTitle: 'DUAL 8051 SIMULATOR GUIDE',
    gtabStart: 'Quick Start',
    gtabHw: 'Hardware & Wiring',
    gtabDebug: 'Debug & Shortcuts',
    gtabPrivacy: 'About & Privacy',
    gpaneStartHtml:
      '<ol class="guide-steps">' +
      '<li><b>Write or Load Code</b>: Open the <b>BOARD A · CODE</b> and <b>BOARD B · CODE</b> tabs to paste Keil A51 assembly or click <code>OPEN .ASM/.TXT</code>. Your code is auto-saved locally in your browser.</li>' +
      '<li><b>Wire the Boards</b>: On <b>HARDWARE & WIRING</b>, click any two pins (a live guide wire follows your mouse while connecting) or add wires via the center dropdowns.</li>' +
      '<li><b>Assemble & Run</b>: Click <code>ASSEMBLE ALL</code>, then press <code>RUN</code> for real-time lock-step execution or <code>STEP</code> to trace instruction-by-instruction.</li>' +
      '<li><b>Switch Mode</b>: Use the top-left <b>Single / Dual</b> toggle anytime if you only need one MCU.</li>' +
      '</ol>',
    gpaneHwHtml:
      '<div class="guide-card">' +
      '<b>On-Board Peripherals (Active-Low 0 = ON, BIT0 = Left)</b><br>' +
      '• <b>4-DIGIT 7-SEG</b>: P0 drives segments; P4 (0E8H) selects digit scan.<br>' +
      '• <b>8x LED</b>: Mapped to P1.0 (left) through P1.7 (right).<br>' +
      '• <b>16-KEY</b>: Mapped to P2 / P3 (pressed = 0). <b>Left-click</b> for momentary press; <b>Right-click or Shift+click</b> to latch.' +
      '</div>' +
      '<div class="guide-card">' +
      '<b>Visual Wiring & Electrical Rules</b><br>' +
      '• Connections behave as <b>open-drain wired-AND</b> (any pin driving 0 pulls the net to 0) with shared GND.<br>' +
      '• Click a pin to start a cursor-following guide line, then click the target pin to lock it in (the guide line disappears once connected). Press <span class="kbd">Esc</span>, right-click, or click blank space to cancel.<br>' +
      '• <b>Right-click a pin</b> or click <code>✕</code> in the wire list to remove wires.' +
      '</div>',
    gpaneDebugHtml:
      '<div class="guide-card">' +
      '<b>Collapsible Debug Panel</b><br>' +
      'Click <code>DEBUG: ON / OFF</code> in the code toolbar to expand or hide Registers, PC, Flags, RAM, and Disassembly (hidden by default so the code editor stays full-width). Your preference is saved automatically.' +
      '</div>' +
      '<div class="guide-card">' +
      '<b>Keyboard Shortcuts & Breakpoints</b><br>' +
      '• <span class="kbd">Ctrl</span> + <span class="kbd">Enter</span>: Assemble active board (or both on Hardware view).<br>' +
      '• <span class="kbd">F10</span>: Step one instruction.<br>' +
      '• <span class="kbd">Esc</span>: Cancel active pin selection or close modal.<br>' +
      '• <b>Breakpoints</b>: Click any line number in the editor gutter to toggle a breakpoint.' +
      '</div>',
    gpanePrivacyHtml:
      '<div class="guide-card">' +
      '<b>Unofficial Educational Tool</b><br>' +
      'This web simulator is an independent personal project created for learning and practicing 8051 / MPC82G516 programming. All product names and trademarks belong to their respective owners.' +
      '</div>' +
      '<div class="guide-card">' +
      '<b>Local Storage & Anonymous Analytics</b><br>' +
      '• Your assembly source code, wires, and UI settings are stored strictly in your browser\'s local <code>localStorage</code> and never uploaded.<br>' +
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
    cfSubmit: 'Send Anonymously',
    btnUartMonitor: 'UART Monitor',
    tipUartMonitor: 'Toggle live UART serial monitor drawer',
    uartDrawerTitle: 'UART SERIAL MONITOR',
    uartFilterAll: 'ALL',
    uartClear: 'CLEAR',
    uartEmpty: 'No UART traffic yet. Wire P3.1 (TXD) to P3.0 (RXD) and press RUN on a UART program to inspect live TX / RX bytes.'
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
  // while Timers 0/1 & UART remain on default SYSCLK/12 (T0X12=0, T1X12=0) timebase.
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
   DUAL-BOARD EXTENSIONS
   - External pin inputs (wired-AND / open-drain bus between boards)
   - Timer/Counter mode (C/T = 1): counts 1->0 transitions on T0 (P3.4) / T1 (P3.5)
   - All ports P0..P4 read the PIN level (latch AND external)
   ============================================================================ */
const PORT_OFFS = [0x00, 0x10, 0x20, 0x30, 0x68]; // SFR offsets of P0, P1, P2, P3, P4(E8H)
const PORT_NAMES = ['P0', 'P1', 'P2', 'P3', 'P4'];

class BoardCPU extends CPU8051 {
  constructor() {
    super();
    this.extIn = new Uint8Array(5).fill(0xFF); // level forced by external wires (1 = released)
    this.idealTimer = true; // compensate Mode 0/1 ISR reload latency
    this._anyKey = false;
    this.onUartEvent = null;
  }

  reset() {
    super.reset();
    this.t0OvfAt = -1; this.t0StopAt = -1; this.t0Reloaded = false;
    this.t1OvfAt = -1; this.t1StopAt = -1; this.t1Reloaded = false;
    // UART (SCON/SBUF/PCON.SMOD -> TXD=P3.1, RXD=P3.0)
    this.sbufRx = 0;
    this.sbufTx = 0;
    this.uartTxCurrentVal = 0;
    this.uartTxPin = 1;       // P3.1 output from UART (1 = released/idle)
    this.uartRxPinDrive = 1;  // P3.0 output from UART in Mode 0 TX (1 = released)
    this.uartDiv2 = 0;
    this.uartTxActive = false;
    this.uartTxShift = 0;
    this.uartTxBits = 0;
    this.uartTxTick = 0;
    this.uartTxPending = false;
    this.uartTxPendingVal = 0;
    this.uartRxActive = false;
    this.uartRxShift = 0;
    this.uartRxBit = 0;
    this.uartRxTick = 0;
    this.uartRxSample = 0;
    this.uartRxBit9 = 0;
    this.uartRxPrev = 1;
  }

  _uartStartTx(val) {
    const scon = this.sfr[this.SCON];
    const mode = (scon >> 6) & 3;
    if (this.uartTxActive) {
      this.uartTxPending = true;
      this.uartTxPendingVal = val & 0xFF;
      return;
    }
    this._uartLoadTxFrame(val & 0xFF, mode, scon);
  }

  _uartLoadTxFrame(val, mode, scon) {
    this.uartTxActive = true;
    this.uartTxTick = 0;
    this.uartTxCurrentVal = val & 0xFF;
    if (mode === 0) {
      this.uartTxShift = val;
      this.uartTxBits = 8;
      this.uartRxPinDrive = val & 1;
      this.uartTxPin = 0;
    } else if (mode === 1) {
      // 10-bit frame: Start(0) + 8 data bits (LSB first) + Stop(1)
      this.uartTxShift = (1 << 9) | (val << 1);
      this.uartTxBits = 10;
      this.uartTxPin = 0;
    } else {
      // Mode 2 & 3: 11-bit frame: Start(0) + 8 data bits + TB8 + Stop(1)
      const tb8 = (scon >> 3) & 1;
      this.uartTxShift = (1 << 10) | (tb8 << 9) | (val << 1);
      this.uartTxBits = 11;
      this.uartTxPin = 0;
    }
  }

  _uartTick16(mode, scon, rxd) {
    if (this.uartTxActive) {
      this.uartTxTick++;
      if (this.uartTxTick >= 16) {
        this.uartTxTick = 0;
        this.uartTxBits--;
        this.uartTxShift >>= 1;
        if (this.uartTxBits > 1) {
          this.uartTxPin = this.uartTxShift & 1;
        } else if (this.uartTxBits === 1) {
          // Stop bit begins: drive line HIGH and set TI
          this.uartTxPin = 1;
          this.sfr[this.SCON] |= 0x02;
          if (this.onUartEvent) this.onUartEvent('TX', this.uartTxCurrentVal, mode);
        } else {
          // Stop bit finished: send queued byte or return idle
          if (this.uartTxPending) {
            const nv = this.uartTxPendingVal;
            this.uartTxPending = false;
            this._uartLoadTxFrame(nv, mode, this.sfr[this.SCON]);
          } else {
            this.uartTxActive = false;
            this.uartTxPin = 1;
          }
        }
      }
    }
    if (!this.uartRxActive) {
      if ((scon & 0x10) && this.uartRxPrev && !rxd) {
        this.uartRxActive = true;
        this.uartRxTick = 0;
        this.uartRxBit = 0;
        this.uartRxShift = 0;
        this.uartRxSample = 0;
        this.uartRxBit9 = 0;
      }
      this.uartRxPrev = rxd;
    } else {
      this.uartRxTick++;
      if (this.uartRxTick >= 7 && this.uartRxTick <= 9) this.uartRxSample += rxd;
      if (this.uartRxTick === 9) {
        const bitVal = this.uartRxSample >= 2 ? 1 : 0;
        this.uartRxSample = 0;
        if (this.uartRxBit === 0) {
          if (bitVal !== 0) {
            this.uartRxActive = false;
            this.uartRxPrev = rxd;
            return;
          }
        } else if (this.uartRxBit <= 8) {
          this.uartRxShift |= (bitVal << (this.uartRxBit - 1));
        } else if (mode !== 1 && this.uartRxBit === 9) {
          this.uartRxBit9 = bitVal;
        } else {
          const curScon = this.sfr[this.SCON];
          const ri = curScon & 0x01;
          const sm2 = curScon & 0x20;
          if (!ri && (!sm2 || (mode === 1 ? bitVal === 1 : this.uartRxBit9 === 1))) {
            this.sbufRx = this.uartRxShift & 0xFF;
            const rb8 = (mode === 1) ? bitVal : this.uartRxBit9;
            if (rb8) this.sfr[this.SCON] |= 0x04;
            else this.sfr[this.SCON] &= ~0x04;
            this.sfr[this.SCON] |= 0x01; // RI = 1
            if (this.onUartEvent) this.onUartEvent('RX', this.sbufRx, mode);
          }
          this.uartRxActive = false;
          this.uartRxPrev = rxd;
          return;
        }
      }
      if (this.uartRxTick >= 16) {
        this.uartRxTick = 0;
        this.uartRxBit++;
      }
    }
  }

  _compensateTimer(n) {
    if (!this.idealTimer) return;
    const tmod = this.sfr[this.TMOD];
    const isCnt = n ? (tmod & 0x40) : (tmod & 0x04);
    const mode = n ? ((tmod >> 4) & 3) : (tmod & 3);
    if (isCnt || (mode !== 0 && mode !== 1)) return;
    const ovfAt = n ? this.t1OvfAt : this.t0OvfAt;
    const stopAt = n ? this.t1StopAt : this.t0StopAt;
    const reloaded = n ? this.t1Reloaded : this.t0Reloaded;
    if (ovfAt < 0) return;
    const ref = reloaded ? ovfAt : (stopAt >= 0 ? stopAt : -1);
    if (n) { this.t1OvfAt = -1; this.t1StopAt = -1; this.t1Reloaded = false; }
    else { this.t0OvfAt = -1; this.t0StopAt = -1; this.t0Reloaded = false; }
    if (ref < 0) return;
    const lost = this.cycles - ref;
    if (lost <= 0 || lost >= 256) return;
    const th = n ? this.TH1 : this.TH0;
    const tl = n ? this.TL1 : this.TL0;
    const tfMask = n ? 0x80 : 0x20;
    if (mode === 0) {
      let v = ((this.sfr[th] << 5) | (this.sfr[tl] & 0x1F)) + lost;
      if (v >= 8192) { v &= 8191; this.sfr[this.TCON] |= tfMask; }
      this.sfr[th] = (v >> 5) & 0xFF;
      this.sfr[tl] = v & 0x1F;
    } else {
      let v = ((this.sfr[th] << 8) | this.sfr[tl]) + lost;
      if (v >= 65536) { v &= 0xFFFF; this.sfr[this.TCON] |= tfMask; }
      this.sfr[th] = (v >> 8) & 0xFF;
      this.sfr[tl] = v & 0xFF;
    }
  }

  _onTrChange(oldTcon, newTcon) {
    if (!this.idealTimer) return;
    if ((oldTcon & 0x10) && !(newTcon & 0x10)) this.t0StopAt = this.cycles;
    else if (!(oldTcon & 0x10) && (newTcon & 0x10)) this._compensateTimer(0);
    if ((oldTcon & 0x40) && !(newTcon & 0x40)) this.t1StopAt = this.cycles;
    else if (!(oldTcon & 0x40) && (newTcon & 0x40)) this._compensateTimer(1);
  }

  writeDirect(addr, val) {
    addr &= 0xFF;
    if (addr === 0x99) { // SBUF write -> TX shift register (keeps sbufRx intact)
      this.sbufTx = val & 0xFF;
      this._uartStartTx(this.sbufTx);
      return;
    }
    const oldTcon = this.sfr[this.TCON];
    super.writeDirect(addr, val);
    if (addr === 0x98) { // SCON
      if (!(val & 0x10)) this.uartRxActive = false;
      if ((val & 0xC0) !== 0) this.uartRxPinDrive = 1;
    }
    if (!this.idealTimer || addr < 0x80) return;
    const off = addr - 0x80;
    if (off === this.TCON) this._onTrChange(oldTcon, this.sfr[this.TCON]);
    else if (off === this.TH0 || off === this.TL0) {
      if (this.t0OvfAt >= 0) {
        this.t0Reloaded = true;
        if (off === this.TL0 && (this.sfr[this.TCON] & 0x10)) this._compensateTimer(0);
      }
    } else if (off === this.TH1 || off === this.TL1) {
      if (this.t1OvfAt >= 0) {
        this.t1Reloaded = true;
        if (off === this.TL1 && (this.sfr[this.TCON] & 0x40)) this._compensateTimer(1);
      }
    }
  }

  writeBit(bitAddr, bitVal) {
    const oldTcon = this.sfr[this.TCON];
    super.writeBit(bitAddr, bitVal);
    if ((bitAddr & 0xF8) === 0x88) this._onTrChange(oldTcon, this.sfr[this.TCON]);
    else if (bitAddr === 0x9C && !bitVal) this.uartRxActive = false; // CLR REN
  }

  portIndex(off) {
    return (off >= 0 && off < 128) ? BoardCPU.PIDX[off] : -1;
  }

  // ---- Fast paths (performance: two CPUs must run in lock-step in real time) ----
  setKeyPhysical(idx, pressed, minHoldCycles = 0) {
    super.setKeyPhysical(idx, pressed, minHoldCycles);
    this._anyKey = true;
  }
  keysIdle() {
    if (!this._anyKey) return true;
    let any = false;
    for (let i = 0; i < 16; i++) {
      const rel = this.keyReleaseAtCycle[i];
      if (rel > 0 && this.cycles >= rel) {
        this.keyReleaseAtCycle[i] = 0;
        super.setKeyPhysical(i, false, 0);
      }
      if (this.keyPhysical[i] || this.keyBounceEvents[i].length) { any = true; break; }
    }
    this._anyKey = any;
    return !any;
  }
  checkInterrupts() {
    const ie = this.sfr[this.IE];
    if ((ie & 0x80) === 0) return false;
    const tcon = this.sfr[this.TCON];
    if (!(((tcon & 0x02) && (ie & 0x01)) || ((tcon & 0x20) && (ie & 0x02)) ||
          ((tcon & 0x08) && (ie & 0x04)) || ((tcon & 0x80) && (ie & 0x08)) ||
          ((this.sfr[this.SCON] & 0x03) && (ie & 0x10)))) return false;
    return super.checkInterrupts();
  }

  // What this board itself drives onto the pin (port latch AND its own keys)
  getPortDrive(off) { return super.getPortPins(off); }

  // Fast per-bit version of getPortDrive (used every step by the wiring engine)
  getPinDrive(pi, bit) {
    const off = PORT_OFFS[pi];
    if (((this.sfr[off] >> bit) & 1) === 0) return 0;
    if (pi === 3) {
      if (bit === 1 && !this.uartTxPin) return 0;
      if (bit === 0 && !this.uartRxPinDrive) return 0;
      if (this.keysIdle()) return 1;
      if (this.keyMode === 'direct') return this.getEffectiveKey(8 + bit) ? 0 : 1;
      return 1;
    }
    if (pi !== 2 || this.keysIdle()) return 1;
    if (this.keyMode === 'direct') return this.getEffectiveKey(bit) ? 0 : 1;
    return (super.getPortPins(off) >> bit) & 1;
  }

  // Actual level on the pin = own drive AND external wire level
  getPortPins(off) {
    const i = (off >= 0 && off < 128) ? BoardCPU.PIDX[off] : -1;
    if (i < 0) return this.sfr[off];
    let d = (i === 2 || i === 3) && !this.keysIdle() ? super.getPortPins(off) : this.sfr[off];
    if (i === 3) {
      if (!this.uartTxPin) d &= ~0x02;
      if (!this.uartRxPinDrive) d &= ~0x01;
    }
    return this.extIn ? (d & this.extIn[i]) : d;
  }

  readDirect(addr) {
    addr &= 0xFF;
    if (addr < 0x80) return this.iram[addr];
    const off = addr - 0x80;
    if (off === this.SBUF) return this.sbufRx;
    if (off === this.P0 || off === this.P1 || off === this.P2 || off === this.P3 || off === this.P4) {
      return this.getPortPins(off);
    }
    return this.sfr[off];
  }

  readDirectRMW(addr) {
    addr &= 0xFF;
    if (addr < 0x80) return this.iram[addr];
    const off = addr - 0x80;
    if (off === this.SBUF) return this.sbufRx;
    return this.sfr[off];
  }

  advanceHardware(mc) {
    this.cycles += mc;

    // 1. POV accumulation (uses real pin levels)
    const p1 = this.getPortPins(this.P1);
    for (let i = 0; i < 8; i++) {
      if ((p1 & (1 << i)) === 0) this.ledOnCycles[i] += mc;
    }
    const p4 = this.getPortPins(this.P4);
    const p0 = this.getPortPins(this.P0);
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

    // 2. External interrupts INT0 (P3.2) & INT1 (P3.3)
    const p3Now = this.getPortPins(this.P3);
    const prev = this.prevP3;
    const tcon = this.sfr[this.TCON];
    if (tcon & 0x01) {
      if ((prev & 0x04) && !(p3Now & 0x04)) this.sfr[this.TCON] |= 0x02;
    } else {
      if (!(p3Now & 0x04)) this.sfr[this.TCON] |= 0x02;
      else this.sfr[this.TCON] &= ~0x02;
    }
    if (tcon & 0x04) {
      if ((prev & 0x08) && !(p3Now & 0x08)) this.sfr[this.TCON] |= 0x08;
    } else {
      if (!(p3Now & 0x08)) this.sfr[this.TCON] |= 0x08;
      else this.sfr[this.TCON] &= ~0x08;
    }
    // Counter inputs: falling edges on T0 (P3.4) / T1 (P3.5)
    const t0Fall = ((prev & 0x10) && !(p3Now & 0x10)) ? 1 : 0;
    const t1Fall = ((prev & 0x20) && !(p3Now & 0x20)) ? 1 : 0;
    this.prevP3 = p3Now;

    // 3. Timers / Counters
    const tmod = this.sfr[this.TMOD];
    const t0Mode = tmod & 0x03;
    const t1Mode = (tmod >> 4) & 0x03;

    // Timer/Counter 0
    if (this.sfr[this.TCON] & 0x10) { // TR0
      const gate0Ok = !(tmod & 0x08) || ((p3Now & 0x04) !== 0);
      const inc = (tmod & 0x04) ? t0Fall : mc;
      if (gate0Ok && inc) {
        if (t0Mode === 0) {
          let v = (this.sfr[this.TH0] << 5) | (this.sfr[this.TL0] & 0x1F);
          v += inc;
          if (v >= 8192) {
            v &= 8191; this.sfr[this.TCON] |= 0x20;
            if (!(tmod & 0x04)) { this.t0OvfAt = this.cycles - v; this.t0Reloaded = false; this.t0StopAt = -1; }
          }
          this.sfr[this.TH0] = (v >> 5) & 0xFF;
          this.sfr[this.TL0] = v & 0x1F;
        } else if (t0Mode === 1) {
          let v = (this.sfr[this.TH0] << 8) | this.sfr[this.TL0];
          v += inc;
          if (v >= 65536) {
            v &= 0xFFFF; this.sfr[this.TCON] |= 0x20;
            if (!(tmod & 0x04)) { this.t0OvfAt = this.cycles - v; this.t0Reloaded = false; this.t0StopAt = -1; }
          }
          this.sfr[this.TH0] = (v >> 8) & 0xFF;
          this.sfr[this.TL0] = v & 0xFF;
        } else if (t0Mode === 2) {
          let v = this.sfr[this.TL0] + inc;
          if (v >= 256) {
            this.sfr[this.TCON] |= 0x20;
            const reload = this.sfr[this.TH0];
            const period = 256 - reload;
            v = reload + ((v - 256) % (period || 256));
          }
          this.sfr[this.TL0] = v & 0xFF;
        } else {
          let v = this.sfr[this.TL0] + inc;
          if (v >= 256) { v &= 0xFF; this.sfr[this.TCON] |= 0x20; }
          this.sfr[this.TL0] = v;
        }
      }
    }
    if (t0Mode === 3 && (this.sfr[this.TCON] & 0x40)) { // TH0 uses TR1/TF1 (timer only)
      let v = this.sfr[this.TH0] + mc;
      if (v >= 256) { v &= 0xFF; this.sfr[this.TCON] |= 0x80; }
      this.sfr[this.TH0] = v;
    }

    // Timer/Counter 1
    let t1Ovf = 0;
    if (t1Mode !== 3 && (this.sfr[this.TCON] & 0x40)) { // TR1
      const gate1Ok = !(tmod & 0x80) || ((p3Now & 0x08) !== 0);
      const inc = (tmod & 0x40) ? t1Fall : mc;
      if (gate1Ok && inc) {
        if (t1Mode === 0) {
          let v = (this.sfr[this.TH1] << 5) | (this.sfr[this.TL1] & 0x1F);
          v += inc;
          if (v >= 8192) {
            t1Ovf = 1;
            v &= 8191; this.sfr[this.TCON] |= 0x80;
            if (!(tmod & 0x40)) { this.t1OvfAt = this.cycles - v; this.t1Reloaded = false; this.t1StopAt = -1; }
          }
          this.sfr[this.TH1] = (v >> 5) & 0xFF;
          this.sfr[this.TL1] = v & 0x1F;
        } else if (t1Mode === 1) {
          let v = (this.sfr[this.TH1] << 8) | this.sfr[this.TL1];
          v += inc;
          if (v >= 65536) {
            t1Ovf = 1;
            v &= 0xFFFF; this.sfr[this.TCON] |= 0x80;
            if (!(tmod & 0x40)) { this.t1OvfAt = this.cycles - v; this.t1Reloaded = false; this.t1StopAt = -1; }
          }
          this.sfr[this.TH1] = (v >> 8) & 0xFF;
          this.sfr[this.TL1] = v & 0xFF;
        } else if (t1Mode === 2) {
          let v = this.sfr[this.TL1] + inc;
          if (v >= 256) {
            this.sfr[this.TCON] |= 0x80;
            const reload = this.sfr[this.TH1];
            const period = 256 - reload;
            t1Ovf = 1 + Math.floor((v - 256) / period);
            v = reload + ((v - 256) % period);
          }
          this.sfr[this.TL1] = v & 0xFF;
        }
      }
    }

    // 4. UART (SCON / SBUF / PCON.SMOD -> TXD=P3.1, RXD=P3.0)
    const scon = this.sfr[this.SCON];
    if (scon || this.uartTxActive || this.uartRxActive) {
      const uMode = (scon >> 6) & 3;
      const rxd = p3Now & 1;
      if (uMode === 0) {
        // Mode 0: 8-bit synchronous shift register, 1 bit / MC
        for (let k = 0; k < mc; k++) {
          if (this.uartTxActive) {
            this.uartTxBits--;
            this.uartTxShift >>= 1;
            if (this.uartTxBits > 0) {
              this.uartRxPinDrive = this.uartTxShift & 1;
              this.uartTxPin ^= 1;
            } else {
              this.sfr[this.SCON] |= 0x02; // TI
              if (this.onUartEvent) this.onUartEvent('TX', this.uartTxCurrentVal, 0);
              if (this.uartTxPending) {
                const nv = this.uartTxPendingVal;
                this.uartTxPending = false;
                this._uartLoadTxFrame(nv, 0, this.sfr[this.SCON]);
              } else {
                this.uartTxActive = false;
                this.uartRxPinDrive = 1;
                this.uartTxPin = 1;
              }
            }
          } else if ((scon & 0x10) && !(this.sfr[this.SCON] & 0x01)) {
            if (!this.uartRxActive) { this.uartRxActive = true; this.uartRxBit = 0; this.uartRxShift = 0; }
            this.uartRxShift |= (rxd << this.uartRxBit);
            this.uartRxBit++;
            this.uartTxPin ^= 1;
            if (this.uartRxBit >= 8) {
              this.sbufRx = this.uartRxShift & 0xFF;
              this.sfr[this.SCON] |= 0x01; // RI
              if (this.onUartEvent) this.onUartEvent('RX', this.sbufRx, 0);
              this.uartRxActive = false;
              this.uartTxPin = 1;
            }
          }
        }
      } else {
        const smod = (this.sfr[this.PCON] & 0x80) !== 0;
        let ticks = 0;
        if (uMode === 2) {
          // Mode 2: fosc/64 (SMOD=0 -> 3 ticks/MC) or fosc/32 (SMOD=1 -> 6 ticks/MC)
          ticks = mc * (smod ? 6 : 3);
        } else if (t1Ovf > 0) {
          // Mode 1 & 3: Timer 1 overflow / 32 (SMOD=0) or / 16 (SMOD=1)
          if (smod) {
            ticks = t1Ovf;
          } else {
            const sum = this.uartDiv2 + t1Ovf;
            ticks = sum >> 1;
            this.uartDiv2 = sum & 1;
          }
        }
        for (let k = 0; k < ticks; k++) this._uartTick16(uMode, scon, rxd);
      }
    }
  }
}

BoardCPU.PIDX = (() => { const a = new Int8Array(128).fill(-1); PORT_OFFS.forEach((o, i) => { a[o] = i; }); return a; })();

/* ============================================================================
   WIRING ENGINE: pin-to-pin connections, open-drain wired-AND nets
   endpoint = { b: boardIndex, p: portIndex(0..4), bit: 0..7 }
   ============================================================================ */
const WIRE_COLORS = ['#f59e0b', '#22d3ee', '#a3e635', '#f472b6', '#818cf8', '#fb7185', '#34d399', '#facc15', '#60a5fa', '#c084fc'];

class WiringEngine {
  constructor(cpus) {
    this.cpus = cpus;
    this.wires = [];
    this.nets = [];
    this.pinInfo = new Map(); // key -> { color, nums: [] }
    this.colorIdx = 0;
  }
  static key(e) { return `${e.b}.${e.p}.${e.bit}`; }
  static label(e) { return `${'AB'[e.b]}.${PORT_NAMES[e.p]}.${e.bit}`; }

  nextColor() {
    const used = new Set(this.wires.map(w => w.color));
    for (let step = 0; step < WIRE_COLORS.length; step++) {
      const c = WIRE_COLORS[(this.colorIdx + step) % WIRE_COLORS.length];
      if (!used.has(c)) return c;
    }
    return WIRE_COLORS[this.colorIdx % WIRE_COLORS.length];
  }

  add(a, b) {
    const ka = WiringEngine.key(a), kb = WiringEngine.key(b);
    if (ka === kb) return tr('兩端不能是同一支接腳', 'Cannot connect a pin to itself');
    for (const w of this.wires) {
      const wa = WiringEngine.key(w.a), wb = WiringEngine.key(w.b);
      if ((wa === ka && wb === kb) || (wa === kb && wb === ka)) return tr('這條線已經存在', 'This wire already exists');
    }
    const color = this.nextColor();
    this.colorIdx = (WIRE_COLORS.indexOf(color) + 1) % WIRE_COLORS.length;
    this.wires.push({ a: { ...a }, b: { ...b }, color });
    this.rebuild();
    return null;
  }
  remove(i) { this.wires.splice(i, 1); this.rebuild(); }
  removeAtPin(e) {
    const k = WiringEngine.key(e);
    const before = this.wires.length;
    this.wires = this.wires.filter(w => WiringEngine.key(w.a) !== k && WiringEngine.key(w.b) !== k);
    this.rebuild();
    return before - this.wires.length;
  }
  clear() { this.wires = []; this.colorIdx = 0; this.rebuild(); }

  rebuild() {
    for (const c of this.cpus) c.extIn.fill(0xFF);
    const parent = new Map();
    const find = (k) => {
      while (parent.get(k) !== k) { parent.set(k, parent.get(parent.get(k))); k = parent.get(k); }
      return k;
    };
    const ensure = (k) => { if (!parent.has(k)) parent.set(k, k); };
    for (const w of this.wires) {
      const ka = WiringEngine.key(w.a), kb = WiringEngine.key(w.b);
      ensure(ka); ensure(kb);
      const ra = find(ka), rb = find(kb);
      if (ra !== rb) parent.set(ra, rb);
    }
    const groups = new Map();
    for (const k of parent.keys()) {
      const r = find(k);
      if (!groups.has(r)) groups.set(r, []);
      groups.get(r).push(k);
    }
    this.nets = [];
    const netOfKey = new Map();
    for (const keys of groups.values()) {
      const net = { level: 1, members: keys.map(k => {
        const [b, p, bit] = k.split('.').map(Number);
        return { cpu: this.cpus[b], pi: p, bit, mask: 1 << bit };
      }) };
      this.nets.push(net);
      for (const k of keys) netOfKey.set(k, net);
    }
    this.pinInfo = new Map();
    this.wires.forEach((w, i) => {
      w.net = netOfKey.get(WiringEngine.key(w.a));
      for (const e of [w.a, w.b]) {
        const k = WiringEngine.key(e);
        if (!this.pinInfo.has(k)) this.pinInfo.set(k, { color: w.color, nums: [] });
        this.pinInfo.get(k).nums.push(i + 1);
      }
    });
    this.apply();
  }

  // Called before every CPU step: resolve each net (any member driving 0 pulls the net low)
  apply() {
    const nets = this.nets;
    for (let n = 0; n < nets.length; n++) {
      const net = nets[n];
      const ms = net.members;
      let lvl = 1;
      for (let i = 0; i < ms.length; i++) {
        if (!ms[i].cpu.getPinDrive(ms[i].pi, ms[i].bit)) { lvl = 0; break; }
      }
      net.level = lvl;
      for (let i = 0; i < ms.length; i++) {
        const m = ms[i];
        if (lvl) m.cpu.extIn[m.pi] |= m.mask;
        else m.cpu.extIn[m.pi] &= ~m.mask;
      }
    }
  }

  serialize() { return this.wires.map(w => ({ a: w.a, b: w.b })); }
  load(list) {
    this.wires = [];
    this.colorIdx = 0;
    if (Array.isArray(list)) {
      for (const w of list) {
        const ok = e => e && [0, 1].includes(e.b) && e.p >= 0 && e.p <= 4 && e.bit >= 0 && e.bit <= 7;
        if (ok(w.a) && ok(w.b)) this.wires.push({ a: w.a, b: w.b, color: WIRE_COLORS[this.colorIdx++ % WIRE_COLORS.length] });
      }
    }
    this.rebuild();
  }
}


/* ============================================================================
   DUAL-BOARD UI CONTROLLER
   ============================================================================ */
(function initDualApp() {
  const asm = new Assembler8051();
  const $ = (id) => document.getElementById(id);
  const hex2 = v => (v & 0xFF).toString(16).toUpperCase().padStart(2, '0');
  const hex4 = v => (v & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
  const bin8 = v => (v & 0xFF).toString(2).padStart(8, '0');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  function setConsoleLines(box, lines, cls) {
    const frag = document.createDocumentFragment();
    for (const text of lines) {
      const div = document.createElement('div');
      if (cls) div.className = cls;
      div.textContent = text;
      frag.appendChild(div);
    }
    box.replaceChildren(frag);
  }

  const LS_PREFIX = 'dual8051.';
  const store = {
    get(k, d) { try { const v = localStorage.getItem(LS_PREFIX + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(LS_PREFIX + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };

  const selClock = $('selClock');
  const selSpeed = $('selSpeed');
  const btnRun = $('btnRun');
  const statusPill = $('statusPill');
  const stateDot = $('stateDot');
  const stState = $('stState');

  let running = false;
  let rafId = null;
  let lastFrameTs = 0;
  let frameCounter = 0;
  let activeView = 'hw';
  let wiring = null;   // WiringEngine
  let wireUI = null;   // wiring panel controller

  const SEG_POLYS = [
    '14,6 56,6 50,14 20,14',
    '58,8 64,14 60,57 54,60 50,54 53,16',
    '54,65 59,69 55,112 49,118 45,110 49,71',
    '12,118 47,118 43,110 17,110',
    '10,69 16,65 20,71 16,109 10,116 6,110',
    '15,14 21,16 17,54 11,60 7,56 11,18',
    '14,62 20,58 50,58 55,62 49,66 19,66'
  ];

  function getLedRgbString() {
    return document.body.classList.contains('mono-leds') ? '255, 255, 255' : '239, 68, 68';
  }

  /* Diff-only DOM sync helpers for Debugger / Inspector (avoids 60fps innerHTML rebuilds) */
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

  /* ------------------------------------------------------------------------
     Board: one MCU + its hardware panel + its code/inspector view
     ------------------------------------------------------------------------ */
  class Board {
    constructor(idx, letter, defaultName) {
      this.idx = idx;
      this.letter = letter;
      this.cpu = new BoardCPU();
      this.assembled = null;
      this.breakpoints = new Set();
      this.errorLines = new Set();
      this.segBrightness = new Float32Array(32);
      this.digitBrightness = new Float32Array(4);
      this.ledBrightness = new Float32Array(8);
      this.segQ = new Int16Array(32).fill(-1);
      this.ledQ = new Int16Array(8).fill(-1);
      this.segEls = [];
      this.digitDots = [];
      this.ledEls = [];
      this.keyEls = [];
      this.keyPulseTimers = new Array(16).fill(null);
      this.pinEls = [];      // [pi][bit]
      this.pinCache = [];    // cached class state
      this.ramTds = [];
      this.ramPrevVals = new Int16Array(128).fill(-1);
      this.ramPrevSp = -1;
      this.coreRegNodes = [];
      this.flagNodes = [];
      this.bankRegNodes = [];
      this.timerRegNodes = [];
      this.watchSig = '';
      this.watchRowNodes = [];
      this.lastBankNum = -1;
      this.name = store.get('name' + letter, defaultName);
      this.buildHardware($('hwHost' + letter));
      this.buildCodeView($('view-' + letter));
    }

    q(root, role) { return root.querySelector(`[data-role="${role}"]`); }

    /* ---------- Hardware panel ---------- */
    buildHardware(host) {
      host.innerHTML = `
        <div class="panel board-panel" data-board="${this.letter}">
          <div class="panel-header">
            <span class="board-name"><b class="board-badge" data-board="${this.letter}">${this.letter}</b><input class="name-input" data-role="name" maxlength="24" data-i18n-title="tipBoardRename" title="點擊可改名"></span>
            <span class="hw-port-readout" style="color:var(--ink-muted)" data-role="hdrStatus">NO PROGRAM</span>
          </div>
          <div class="board-body">
            <div class="hw-module">
              <div class="hw-module-head">
                <span class="title">4-DIGIT 7-SEG (P0 / P4)</span>
              </div>
              <div class="seg-rack" data-role="segRack"></div>
            </div>
            <div class="hw-module">
              <div class="hw-module-head">
                <span class="title">8x LED (P1.0 &rarr; P1.7)</span>
              </div>
              <div class="led-bar" data-role="ledBar"></div>
            </div>
            <div class="hw-module">
              <div class="hw-module-head">
                <span class="title">16-KEY (P2 &amp; P3, PRESS = 0)</span>
                <div class="keypad-controls">
                  <button class="hw-btn-mini" data-role="btnKeyMode" data-i18n-title="tipKeyMode" title="切換直連 16 鍵 (P2+P3) 或 P2 4x4 矩陣模式">DIRECT</button>
                  <button class="hw-btn-mini on" data-role="btnBounce" data-i18n-title="tipBounce" title="真實微動開關機械彈跳模擬 (~10-22ms)">BOUNCE: ON</button>
                  <button class="hw-btn-mini" data-role="btnRelease" data-i18n-title="tipRelease" title="放開所有鎖定的按鍵">RELEASE</button>
                </div>
              </div>
              <div class="keypad-grid" data-role="keypad"></div>
              <div class="keypad-hint"><span data-i18n="keypadHintRight">左鍵=瞬時 · 右鍵/Shift=鎖定</span></div>
            </div>
            <div class="hw-module">
              <div class="hw-module-head">
                <span class="title" data-i18n="pinHeaderTitle">PIN HEADER · 點擊接腳以接線</span>
              </div>
              <div class="pin-grid" data-role="pins"></div>
              <div class="pin-legend">
                <span><i style="background:#45536a"></i>HIGH (1)</span>
                <span><i style="background:#151b25"></i>LOW (0)</span>
                <span><i style="box-shadow:inset 0 0 0 2px #f59e0b"></i><span data-i18n="pinWiredLegend">已接線</span></span>
              </div>
            </div>
          </div>
        </div>`;
      const root = host;
      this.hwRoot = root;
      this.segRack = this.q(root, 'segRack');
      this.ledBar = this.q(root, 'ledBar');
      this.keypadGrid = this.q(root, 'keypad');
      this.pinGrid = this.q(root, 'pins');
      this.hdrStatus = this.q(root, 'hdrStatus');
      this.nameInput = this.q(root, 'name');
      this.nameInput.value = this.name;
      this.nameInput.addEventListener('input', () => {
        this.name = this.nameInput.value || ('BOARD ' + this.letter);
        store.set('name' + this.letter, this.name);
        this.syncNames();
      });

      const btnKeyMode = this.q(root, 'btnKeyMode');
      btnKeyMode.addEventListener('click', () => {
        this.cpu.keyMode = this.cpu.keyMode === 'direct' ? 'matrix' : 'direct';
        btnKeyMode.textContent = this.cpu.keyMode === 'direct' ? 'DIRECT' : '4x4 MATRIX';
        for (let i = 0; i < 16; i++) { this.cpu.keyLatched[i] = 0; this.cpu.setKeyPhysical(i, false); }
        this.buildKeypad();
        if (!running) renderAll(true);
      });
      const btnBounce = this.q(root, 'btnBounce');
      btnBounce.addEventListener('click', () => {
        this.cpu.bounceEnabled = !this.cpu.bounceEnabled;
        btnBounce.classList.toggle('on', this.cpu.bounceEnabled);
        btnBounce.textContent = this.cpu.bounceEnabled ? 'BOUNCE: ON' : 'BOUNCE: OFF';
      });
      this.q(root, 'btnRelease').addEventListener('click', () => {
        for (let i = 0; i < 16; i++) {
          this.cpu.keyLatched[i] = 0;
          this.cpu.setKeyPhysical(i, false);
          this.syncKeyVisual(i);
        }
        if (!running) renderAll(true);
      });

      this.buildSevenSegments();
      this.buildLeds();
      this.buildKeypad();
      this.buildPins();
    }

    buildSevenSegments() {
      const svgNS = 'http://www.w3.org/2000/svg';
      this.segRack.innerHTML = '';
      this.segEls.length = 0;
      this.digitDots.length = 0;
      for (let d = 0; d < 4; d++) {
        const unit = document.createElement('div');
        unit.className = 'seg-unit';
        const box = document.createElement('div');
        box.className = 'seg-box';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 76 126');
        svg.classList.add('seg-svg');
        for (let s = 0; s < 7; s++) {
          const p = document.createElementNS(svgNS, 'polygon');
          p.setAttribute('points', SEG_POLYS[s]);
          p.classList.add('seg-poly');
          svg.appendChild(p);
          this.segEls.push(p);
        }
        const dp = document.createElementNS(svgNS, 'circle');
        dp.setAttribute('cx', '68');
        dp.setAttribute('cy', '114');
        dp.setAttribute('r', '4.8');
        dp.classList.add('seg-dp');
        svg.appendChild(dp);
        this.segEls.push(dp);
        box.appendChild(svg);
        unit.appendChild(box);
        const lbl = document.createElement('div');
        lbl.className = 'seg-label';
        const dot = document.createElement('span');
        dot.className = 'digit-en-dot';
        this.digitDots.push(dot);
        lbl.appendChild(dot);
        lbl.appendChild(document.createTextNode(`P4.${d}`));
        unit.appendChild(lbl);
        this.segRack.appendChild(unit);
      }
    }

    buildLeds() {
      this.ledBar.innerHTML = '';
      this.ledEls.length = 0;
      for (let i = 0; i < 8; i++) {
        const cell = document.createElement('div');
        cell.className = 'led-cell';
        const lamp = document.createElement('div');
        lamp.className = 'led-lamp';
        this.ledEls.push(lamp);
        const pin = document.createElement('div');
        pin.className = 'led-pin';
        pin.textContent = `P1.${i}`;
        cell.appendChild(lamp);
        cell.appendChild(pin);
        this.ledBar.appendChild(cell);
      }
    }

    flashKeyFeedback(i) {
      const el = this.keyEls[i];
      if (el && !this.cpu.keyLatched[i]) {
        if (this.keyPulseTimers[i]) clearTimeout(this.keyPulseTimers[i]);
        el.classList.add('key-pulse');
        this.keyPulseTimers[i] = setTimeout(() => {
          el.classList.remove('key-pulse');
          this.keyPulseTimers[i] = null;
        }, 165);
      }
    }

    buildKeypad() {
      const cpu = this.cpu;
      for (let j = 0; j < 16; j++) {
        if (this.keyPulseTimers[j]) { clearTimeout(this.keyPulseTimers[j]); this.keyPulseTimers[j] = null; }
      }
      this.keypadGrid.innerHTML = '';
      this.keyEls.length = 0;
      this.keypadGrid.className = cpu.keyMode === 'matrix' ? 'keypad-grid matrix-4x4' : 'keypad-grid';
      for (let i = 0; i < 16; i++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'key-cap';
        const main = document.createElement('span');
        main.className = 'k-main';
        if (cpu.keyMode === 'direct') {
          main.textContent = `${i < 8 ? 'P2' : 'P3'}.${i % 8}`;
          btn.appendChild(main);
        } else {
          const sub = document.createElement('span');
          sub.className = 'k-sub';
          main.textContent = `K${i.toString(16).toUpperCase()}`;
          sub.textContent = `R${Math.floor(i / 4)}·C${i % 4}`;
          btn.appendChild(main);
          btn.appendChild(sub);
        }
        const pressStart = (e) => {
          if (e.button === 2 || e.shiftKey) return;
          e.preventDefault();
          try { btn.setPointerCapture(e.pointerId); } catch (_) {}
          if (!cpu.keyLatched[i]) {
            // Release any other key still finishing its deferred minimum-hold pulse to avoid key overlap
            for (let j = 0; j < 16; j++) {
              if (j !== i && cpu.keyReleaseAtCycle[j] > 0) {
                cpu.setKeyPhysical(j, false, 0);
                this.syncKeyVisual(j);
              }
            }
            cpu.setKeyPhysical(i, true);
            this.syncKeyVisual(i);
            if (running) wiring.apply();
            else renderAll(true);
          }
        };
        const pressEnd = (e) => {
          if (e.button === 2) return;
          try { if (btn.hasPointerCapture && btn.hasPointerCapture(e.pointerId)) btn.releasePointerCapture(e.pointerId); } catch (_) {}
          if (!cpu.keyLatched[i]) {
            let minHold = 0;
            if (running) {
              const fosc = parseInt(selClock.value, 10);
              const speed = parseFloat(selSpeed.value);
              // Realistic minimum finger-tap contact (~90ms simulated, capped in slow-mo)
              // while holding longer keeps the key pressed for the full physical hold duration
              minHold = Math.max(2000, Math.round((fosc / 12) * Math.min(0.090, 0.15 * speed)));
            }
            cpu.setKeyPhysical(i, false, minHold);
            this.syncKeyVisual(i);
            if (!running) renderAll(true);
          }
        };
        btn.addEventListener('pointerdown', pressStart);
        btn.addEventListener('pointerup', pressEnd);
        btn.addEventListener('pointercancel', pressEnd);
        btn.addEventListener('click', (e) => {
          if (e.shiftKey) {
            this.toggleKeyLatch(i);
            return;
          }
          this.flashKeyFeedback(i);
        });
        btn.addEventListener('contextmenu', (e) => { e.preventDefault(); this.toggleKeyLatch(i); });
        this.keypadGrid.appendChild(btn);
        this.keyEls.push(btn);
        this.syncKeyVisual(i);
      }
    }

    toggleKeyLatch(i) {
      this.cpu.keyLatched[i] = this.cpu.keyLatched[i] ? 0 : 1;
      this.cpu.setKeyPhysical(i, this.cpu.keyLatched[i] === 1);
      this.syncKeyVisual(i);
      if (!running) renderAll(true);
    }

    syncKeyVisual(i) {
      const el = this.keyEls[i];
      if (!el) return;
      const visuallyPressed = this.cpu.keyLatched[i] === 1 || (this.cpu.keyPhysical[i] === 1 && this.cpu.keyReleaseAtCycle[i] === 0);
      el.classList.toggle('pressed', visuallyPressed);
      el.classList.toggle('latched', this.cpu.keyLatched[i] === 1);
    }

    buildPins() {
      this.pinGrid.innerHTML = '';
      this.pinEls = [];
      this.pinCache = [];
      for (let pi = 0; pi < 5; pi++) {
        const row = document.createElement('div');
        row.className = 'pin-row';
        const nm = document.createElement('span');
        nm.className = 'pr-name';
        nm.textContent = PORT_NAMES[pi];
        row.appendChild(nm);
        this.pinEls[pi] = [];
        this.pinCache[pi] = [];
        for (let bit = 0; bit < 8; bit++) {
          const el = document.createElement('button');
          el.type = 'button';
          el.className = 'pin';
          el.title = `${this.letter}.${PORT_NAMES[pi]}.${bit}`;
          el.innerHTML = `<span class="pl">.${bit}</span>`;
          el.addEventListener('click', () => wireUI.pinClicked({ b: this.idx, p: pi, bit }));
          el.addEventListener('contextmenu', (e) => { e.preventDefault(); wireUI.pinRightClicked({ b: this.idx, p: pi, bit }); });
          el.addEventListener('mouseenter', () => wireUI.pinHoverEnter({ b: this.idx, p: pi, bit }));
          el.addEventListener('mouseleave', () => wireUI.pinHoverLeave());
          row.appendChild(el);
          this.pinEls[pi][bit] = el;
          this.pinCache[pi][bit] = -1;
        }
        this.pinGrid.appendChild(row);
      }
    }

    // Wire decorations on the pin header (called when wiring changes)
    decoratePins(pinInfo, pending) {
      for (let pi = 0; pi < 5; pi++) {
        for (let bit = 0; bit < 8; bit++) {
          const el = this.pinEls[pi][bit];
          const info = pinInfo.get(`${this.idx}.${pi}.${bit}`);
          el.classList.toggle('wired', !!info);
          let tag = el.querySelector('.wn');
          if (info) {
            el.style.setProperty('--wc', info.color);
            if (!tag) { tag = document.createElement('span'); tag.className = 'wn'; el.appendChild(tag); }
            tag.textContent = info.nums.join(',');
          } else {
            el.style.removeProperty('--wc');
            if (tag) tag.remove();
          }
          el.classList.toggle('pending', !!pending && pending.b === this.idx && pending.p === pi && pending.bit === bit);
        }
      }
    }

    /* ---------- Code + inspector view ---------- */
    buildCodeView(host) {
      const otherL = this.letter === 'A' ? 'B' : 'A';
      host.innerHTML = `
        <main class="workspace" data-role="workspace">
          <section class="panel editor-panel" data-board="${this.letter}">
            <div class="panel-header">
              <span><b class="board-badge" data-board="${this.letter}">${this.letter}</b> <span data-role="codeTitle"></span> · KEIL A51 SOURCE</span>
              <div class="panel-header-actions">
                <span class="save-badge" data-role="saveBadge" data-i18n-title="tipSaveBadge" title="程式碼會自動儲存在此裝置的瀏覽器">已自動儲存</span>
                <button class="btn-ed-secondary" data-role="btnDebugToggle" data-i18n-title="tipDebugToggle" title="顯示或隱藏暫存器、PC、記憶體等 Debug 面板">DEBUG: 隱藏</button>
                <button class="btn-ed-primary" data-role="btnAsm" data-i18n-title="tipBtnAsm" title="組譯此板程式 (兩塊板子會一起重置)">ASSEMBLE ${this.letter}</button>
                <button class="btn-ed-secondary" data-role="btnCopyToOther">COPY TO ${otherL}</button>
                <button class="btn-ed-secondary" data-role="btnLoad">OPEN .ASM/.TXT</button>
                <button class="btn-ed-danger" data-role="btnClearCode" data-i18n="btnClearCode" data-i18n-title="tipClearCode" title="清空目前程式碼">清空</button>
                <input type="file" data-role="file" accept=".asm,.a51,.txt,.inc" style="display:none">
              </div>
            </div>
            <div class="editor-wrap">
              <div class="gutter" data-role="gutter"></div>
              <div class="code-scroller">
                <div class="pc-highlight-bar" data-role="pcBar"></div>
                <textarea class="code-input" data-role="code" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"></textarea>
              </div>
            </div>
            <div class="console-box" data-role="console"></div>
          </section>
          <section class="right-col">
            <div class="panel debug-panel">
              <div class="tab-bar">
                <button class="tab-btn active" data-tab="regs">REGISTERS &amp; TIMERS</button>
                <button class="tab-btn" data-tab="ram">RAM &amp; WATCH</button>
                <button class="tab-btn" data-tab="disasm">ROM / DISASM</button>
              </div>
              <div class="tab-body">
                <div class="tab-pane active" data-pane="regs">
                  <div class="sec-label" style="margin-top:0">CORE &amp; PORTS (PIN LEVEL)</div>
                  <div class="reg-grid" data-role="coreRegs"></div>
                  <div class="sec-label">PSW FLAGS &amp; INTERRUPTS (IE / TCON)</div>
                  <div class="flags-row" data-role="flags"></div>
                  <div class="sec-label">WORKING REGISTERS (BANK <span data-role="bankNum">0</span>)</div>
                  <div class="reg-grid" data-role="bankRegs"></div>
                  <div class="sec-label">TIMERS / COUNTERS &amp; SFRs</div>
                  <div class="reg-grid" data-role="timerRegs"></div>
                </div>
                <div class="tab-pane" data-pane="ram">
                  <div class="sec-label" style="margin-top:0">EQU SYMBOL WATCH (00H–7FH)</div>
                  <table class="watch-table">
                    <thead><tr><th>SYMBOL</th><th>ADDR</th><th>HEX</th><th>DEC</th><th>BIN</th></tr></thead>
                    <tbody data-role="watch"></tbody>
                  </table>
                  <div class="sec-label">INTERNAL RAM (00H–7FH) · DARK CELL = SP</div>
                  <table class="ram-table" data-role="ram"></table>
                </div>
                <div class="tab-pane" data-pane="disasm">
                  <div class="disasm-list" data-role="disasm"></div>
                </div>
              </div>
            </div>
          </section>
        </main>`;
      const root = host;
      this.codeRoot = root;
      this.workspaceEl = this.q(root, 'workspace');
      this.btnDebugToggle = this.q(root, 'btnDebugToggle');
      this.btnCopyToOtherEl = this.q(root, 'btnCopyToOther');
      this.saveBadge = this.q(root, 'saveBadge');
      this.codeInput = this.q(root, 'code');
      this.gutter = this.q(root, 'gutter');
      this.pcBar = this.q(root, 'pcBar');
      this.consoleBox = this.q(root, 'console');
      this.codeTitle = this.q(root, 'codeTitle');
      this.coreRegsGrid = this.q(root, 'coreRegs');
      this.flagsRow = this.q(root, 'flags');
      this.bankNum = this.q(root, 'bankNum');
      this.bankRegsGrid = this.q(root, 'bankRegs');
      this.timerRegsGrid = this.q(root, 'timerRegs');
      this.watchTbody = this.q(root, 'watch');
      this.ramTable = this.q(root, 'ram');
      this.disasmList = this.q(root, 'disasm');

      const SAVE_LABELS = {
        ready: ['自動儲存就緒', 'Auto-save ready'],
        restored: ['已載入上次程式', 'Restored last code'],
        saving: ['儲存中…', 'Saving…'],
        saved: ['已自動儲存', 'Auto-saved'],
        cleared: ['已清空並儲存', 'Cleared & saved'],
        synced: ['已同步儲存', 'Synced & saved'],
        loaded: ['已載入並儲存', 'Loaded & saved']
      };
      const restored = store.get('code' + this.letter, '');
      this.codeInput.value = restored;
      this.saveStateKey = restored.trim() ? 'restored' : 'ready';
      this.consoleIsHint = true;
      this.renderSaveBadge = () => {
        const pair = SAVE_LABELS[this.saveStateKey] || SAVE_LABELS.saved;
        this.saveBadge.textContent = tr(pair[0], pair[1]);
      };
      this.syncLocaleTexts = () => {
        this.renderSaveBadge();
        this.codeInput.placeholder = tr(
          `在此貼上 BOARD ${this.letter} 的 Keil A51 程式碼...`,
          `Paste Keil A51 assembly for BOARD ${this.letter} here...`
        );
        if (this.btnCopyToOtherEl) {
          this.btnCopyToOtherEl.title = tr(
            `將 BOARD ${this.letter} 的程式碼直接複製到 BOARD ${otherL} 並自動 ASSEMBLE ALL`,
            `Copy BOARD ${this.letter} code to BOARD ${otherL} and ASSEMBLE ALL`
          );
        }
        if (this.consoleIsHint) {
          setConsoleLines(this.consoleBox, [tr(
            `貼上或開啟 BOARD ${this.letter} 的程式，按 ASSEMBLE ${this.letter} 或上方 ASSEMBLE ALL / RUN。`,
            `Paste or open BOARD ${this.letter} code, then press ASSEMBLE ${this.letter} or ASSEMBLE ALL / RUN.`
          )], 'ok');
        }
      };

      let saveTimer = null;
      let badgeTimer = null;
      this.saveCodeNow = (stateKey = 'saved') => {
        clearTimeout(saveTimer);
        store.set('code' + this.letter, this.codeInput.value);
        this.saveStateKey = stateKey;
        this.renderSaveBadge();
        this.saveBadge.className = 'save-badge saved';
        clearTimeout(badgeTimer);
        badgeTimer = setTimeout(() => { this.saveBadge.className = 'save-badge'; }, 1600);
      };
      const scheduleSave = () => {
        this.saveStateKey = 'saving';
        this.renderSaveBadge();
        this.saveBadge.className = 'save-badge saving';
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => this.saveCodeNow('saved'), 450);
      };

      this.codeInput.addEventListener('input', () => {
        this.errorLines.clear();
        this.updateGutter();
        scheduleSave();
      });
      this.codeInput.addEventListener('scroll', () => {
        this.gutter.scrollTop = this.codeInput.scrollTop;
        this.updatePcHighlightBar(this.currentLine());
      });
      this.codeInput.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          e.preventDefault();
          const s = this.codeInput.selectionStart, end = this.codeInput.selectionEnd;
          this.codeInput.value = this.codeInput.value.slice(0, s) + '    ' + this.codeInput.value.slice(end);
          this.codeInput.selectionStart = this.codeInput.selectionEnd = s + 4;
          scheduleSave();
        }
      });
      this.gutter.addEventListener('click', (e) => {
        const div = e.target.closest('.gutter-line');
        if (!div) return;
        const ln = parseInt(div.dataset.line, 10);
        if (this.breakpoints.has(ln)) this.breakpoints.delete(ln);
        else this.breakpoints.add(ln);
        this.updateGutter();
      });

      this.btnDebugToggle.addEventListener('click', () => {
        applyDebugOpen(!debugOpen, true);
      });

      this.q(root, 'btnClearCode').addEventListener('click', () => {
        if (!this.codeInput.value.trim()) return;
        if (!window.confirm(tr(`確定要清空 BOARD ${this.letter} 的程式碼嗎？`, `Clear all code on BOARD ${this.letter}?`))) return;
        this.codeInput.value = '';
        this.breakpoints.clear();
        this.errorLines.clear();
        this.updateGutter();
        this.saveCodeNow('cleared');
        this.consoleIsHint = false;
        setConsoleLines(this.consoleBox, [tr(`已清空 BOARD ${this.letter} 程式碼。`, `Cleared BOARD ${this.letter} code.`)], 'ok');
      });

      this.q(root, 'btnAsm').addEventListener('click', () => assembleBoards([this]));
      const btnCopyToOther = this.btnCopyToOtherEl;
      if (btnCopyToOther) {
        const otherIdx = 1 - this.idx;
        const otherLetter = otherL;
        let copyTimer = null;
        btnCopyToOther.addEventListener('click', () => {
          const src = this.codeInput.value;
          if (!src.trim()) {
            this.consoleIsHint = false;
            setConsoleLines(this.consoleBox, [tr(`BOARD ${this.letter} 目前沒有程式碼可複製。`, `BOARD ${this.letter} has no code to copy.`)], '');
            return;
          }
          const target = boards[otherIdx];
          target.codeInput.value = src;
          target.saveCodeNow('synced');
          target.breakpoints.clear();
          target.errorLines.clear();
          target.updateGutter();
          trackEvent('sim_copy_board', { board: 'dual', from: this.letter, to: otherLetter });
          const ok = assembleBoards(boards);
          if (ok) {
            this.consoleIsHint = false;
            setConsoleLines(this.consoleBox, [tr(
              `已將 BOARD ${this.letter} 的程式碼複製到 BOARD ${otherLetter}，並完成 ASSEMBLE ALL。`,
              `Copied BOARD ${this.letter} code to BOARD ${otherLetter} and ran ASSEMBLE ALL.`
            )], 'ok');
          }
          btnCopyToOther.textContent = 'COPIED ✓';
          clearTimeout(copyTimer);
          copyTimer = setTimeout(() => { btnCopyToOther.textContent = `COPY TO ${otherLetter}`; }, 1200);
        });
      }
      const fileInput = this.q(root, 'file');
      this.q(root, 'btnLoad').addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          this.codeInput.value = ev.target.result;
          this.saveCodeNow('loaded');
          this.breakpoints.clear();
          trackEvent('sim_load_file', { board: 'dual', slot: this.letter });
          assembleBoards([this]);
        };
        reader.readAsText(file);
        fileInput.value = '';
      });

      root.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          root.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
          root.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
          btn.classList.add('active');
          root.querySelector(`[data-pane="${btn.dataset.tab}"]`).classList.add('active');
          this.renderInspector(true);
        });
      });

      // RAM table
      let html = '<thead><tr><th>ADDR</th>';
      for (let c = 0; c < 16; c++) html += `<th>+${c.toString(16).toUpperCase()}</th>`;
      html += '</tr></thead><tbody>';
      for (let r = 0; r < 8; r++) {
        html += `<tr><td class="addr-col">${hex2(r * 16)}H</td>`;
        for (let c = 0; c < 16; c++) html += `<td data-ram="${r * 16 + c}">00</td>`;
        html += '</tr>';
      }
      html += '</tbody>';
      this.ramTable.innerHTML = html;
      this.ramTds = Array.from(this.ramTable.querySelectorAll('td[data-ram]'));

      this.syncLocaleTexts();
    }

    syncNames() {
      $('vtName' + this.letter).textContent = this.name;
      this.codeTitle.textContent = this.name;
    }

    currentLine() {
      return (!running && this.assembled) ? (this.assembled.pcToLine[this.cpu.pc] || -1) : -1;
    }

    updateGutter() {
      const lines = this.codeInput.value.split('\n').length;
      const curLine = this.currentLine();
      let html = '';
      for (let i = 1; i <= lines; i++) {
        let cls = 'gutter-line';
        if (this.breakpoints.has(i)) cls += ' bp';
        if (i === curLine) cls += ' pc-line';
        if (this.errorLines.has(i)) cls += ' err-line';
        html += `<div class="${cls}" data-line="${i}">${i}</div>`;
      }
      this.gutter.innerHTML = html;
      this.gutter.scrollTop = this.codeInput.scrollTop;
      this.updatePcHighlightBar(curLine);
    }

    updatePcHighlightBar(curLine) {
      if (curLine > 0 && !running) {
        this.pcBar.style.top = `${8 + (curLine - 1) * 20 - this.codeInput.scrollTop}px`;
        this.pcBar.style.display = 'block';
      } else {
        this.pcBar.style.display = 'none';
      }
    }

    scrollToCurrentLine() {
      const curLine = this.currentLine();
      if (curLine <= 0) return;
      const vh = this.codeInput.clientHeight;
      if (vh <= 0) return;
      const lineTop = 8 + (curLine - 1) * 20;
      const margin = Math.min(40, Math.floor(vh * 0.2));
      if (lineTop < this.codeInput.scrollTop + margin || lineTop + 20 > this.codeInput.scrollTop + vh - margin) {
        const maxScroll = Math.max(0, this.codeInput.scrollHeight - vh);
        this.codeInput.scrollTop = Math.max(0, Math.min(maxScroll, Math.round(lineTop - vh * 0.4)));
      }
      this.gutter.scrollTop = this.codeInput.scrollTop;
      this.updatePcHighlightBar(curLine);
    }

    assemble() {
      this.errorLines.clear();
      this.consoleIsHint = false;
      const src = this.codeInput.value;
      if (!src.trim()) {
        this.assembled = null;
        this.cpu.rom.fill(0);
        this.cpu.reset();
        setConsoleLines(this.consoleBox, [tr(
          `BOARD ${this.letter} 沒有程式碼：此板子保持閒置 (所有接腳 = 1)。`,
          `BOARD ${this.letter} has no program: board stays idle (all pins = 1).`
        )], '');
        this.setDot('');
        this.renderDisasm();
        return null;
      }
      const res = asm.assemble(src);
      if (!res.ok) {
        this.assembled = null;
        this.cpu.rom.fill(0);
        this.cpu.reset();
        for (const err of res.errors) this.errorLines.add(err.line);
        setConsoleLines(this.consoleBox, res.errors.map(e => e.message), 'err');
        this.setDot('err');
        this.renderDisasm();
        this.updateGutter();
        return false;
      }
      this.assembled = res;
      this.cpu.rom.fill(0);
      this.cpu.loadROM(res.rom);
      this.renderDisasm();
      setConsoleLines(this.consoleBox, [
        `ASSEMBLE OK · ${res.totalBytes} bytes · ${res.userRamSymbols.length} RAM watch symbols · ${tr('兩塊板子已同步重置', 'Both boards reset synchronously')}`
      ], 'ok');
      this.setDot('ok');
      return true;
    }

    setDot(cls) { $('vtDot' + this.letter).className = 'vt-dot' + (cls ? ' ' + cls : ''); }

    resetVisuals() {
      this.segBrightness.fill(0);
      this.digitBrightness.fill(0);
      this.ledBrightness.fill(0);
      this.segQ.fill(-1);
      this.ledQ.fill(-1);
    }

    renderHardware(useInstant) {
      const cpu = this.cpu;
      const rgb = getLedRgbString();
      const total = cpu.frameCycles;
      const instant = useInstant || total === 0;
      const p0 = cpu.getPortPins(cpu.P0);
      const p4 = cpu.getPortPins(cpu.P4);

      for (let d = 0; d < 4; d++) {
        if (instant) {
          this.digitBrightness[d] = ((p4 & (1 << d)) === 0) ? 1 : 0;
        } else {
          const duty = cpu.digitOnCycles[d] / total;
          const t = duty > 0 ? Math.min(1, Math.pow(duty * 4.2, 0.5)) : 0;
          this.digitBrightness[d] = this.digitBrightness[d] * 0.45 + t * 0.55;
        }
        this.digitDots[d].classList.toggle('on', this.digitBrightness[d] > 0.08);
        for (let s = 0; s < 8; s++) {
          const idx = d * 8 + s;
          let b;
          if (instant) {
            b = (((p4 & (1 << d)) === 0) && ((p0 & (1 << s)) === 0)) ? 1 : 0;
            this.segBrightness[idx] = b;
          } else {
            const duty = cpu.segOnCycles[idx] / total;
            const t = duty > 0 ? Math.min(1, Math.pow(duty * 4.2, 0.5)) : 0;
            this.segBrightness[idx] = this.segBrightness[idx] * 0.45 + t * 0.55;
            if (this.segBrightness[idx] < 0.015) this.segBrightness[idx] = 0;
            b = this.segBrightness[idx];
          }
          const el = this.segEls[idx];
          const q = Math.round(b * 24); // quantize -> stable, fewer repaints
          if (this.segQ[idx] !== q) {
            this.segQ[idx] = q;
            const bq = q / 24;
            if (q > 0) {
              el.style.fill = `rgba(${rgb}, ${(0.18 + 0.82 * bq).toFixed(3)})`;
              el.style.filter = bq > 0.35 ? `drop-shadow(0 0 ${(bq * 4).toFixed(1)}px rgba(${rgb}, ${(bq * 0.65).toFixed(2)}))` : 'none';
            } else {
              el.style.fill = '';
              el.style.filter = 'none';
            }
          }
        }
      }

      const p1 = cpu.getPortPins(cpu.P1);
      for (let i = 0; i < 8; i++) {
        let b;
        if (instant) {
          b = ((p1 & (1 << i)) === 0) ? 1 : 0;
          this.ledBrightness[i] = b;
        } else {
          const duty = cpu.ledOnCycles[i] / total;
          const t = duty > 0 ? Math.min(1, Math.pow(duty * 1.4, 0.55)) : 0;
          this.ledBrightness[i] = this.ledBrightness[i] * 0.35 + t * 0.65;
          if (this.ledBrightness[i] < 0.015) this.ledBrightness[i] = 0;
          b = this.ledBrightness[i];
        }
        const el = this.ledEls[i];
        const q = Math.round(b * 24);
        if (this.ledQ[i] === q) continue;
        this.ledQ[i] = q;
        b = q / 24;
        if (q > 0) {
          el.style.background = `rgba(${rgb}, ${(0.25 + 0.75 * b).toFixed(3)})`;
          el.style.borderColor = `rgba(${rgb}, ${Math.min(1, 0.4 + b).toFixed(2)})`;
          el.style.boxShadow = `0 0 ${(10 * b).toFixed(1)}px rgba(${rgb}, ${(0.7 * b).toFixed(2)}), inset 0 1px 2px rgba(255,255,255,${(0.45 * b).toFixed(2)})`;
        } else {
          el.style.background = '';
          el.style.borderColor = '';
          el.style.boxShadow = '';
        }
      }

      const p2 = cpu.getPortPins(cpu.P2);
      const p3 = cpu.getPortPins(cpu.P3);

      // Pin header levels
      const ports = [p0, p1, p2, p3, p4];
      for (let pi = 0; pi < 5; pi++) {
        const v = ports[pi];
        for (let bit = 0; bit < 8; bit++) {
          const lvl = (v >> bit) & 1;
          if (this.pinCache[pi][bit] !== lvl) {
            this.pinCache[pi][bit] = lvl;
            this.pinEls[pi][bit].classList.toggle('high', lvl === 1);
          }
        }
      }

      if (!this.assembled) this.hdrStatus.textContent = 'NO PROGRAM · IDLE';
      else this.hdrStatus.textContent = `PC=${hex4(cpu.pc)}H · ${running ? 'RUN' : 'HALT'}`;

      cpu.clearFrameAccum();
    }

    renderInspector(fullRam) {
      if (!debugOpen) return;
      const cpu = this.cpu;
      const dptr = (cpu.sfr[cpu.DPH] << 8) | cpu.sfr[cpu.DPL];
      const coreList = [
        ['A (ACC)', `${hex2(cpu.sfr[cpu.ACC])}H`],
        ['B', `${hex2(cpu.sfr[cpu.B])}H`],
        ['DPTR', `${hex4(dptr)}H`],
        ['SP', `${hex2(cpu.sfr[cpu.SP])}H`],
        ['PSW', `${hex2(cpu.sfr[cpu.PSW])}H`],
        ['PC', `${hex4(cpu.pc)}H`],
        ['P0', `${hex2(cpu.getPortPins(cpu.P0))}H`],
        ['P1', `${hex2(cpu.getPortPins(cpu.P1))}H`],
        ['P2', `${hex2(cpu.getPortPins(cpu.P2))}H`],
        ['P3', `${hex2(cpu.getPortPins(cpu.P3))}H`],
        ['P4 (E8H)', `${hex2(cpu.getPortPins(cpu.P4))}H`]
      ];
      syncRegCards(this.coreRegsGrid, this.coreRegNodes, coreList);

      const psw = cpu.sfr[cpu.PSW];
      const ie = cpu.sfr[cpu.IE];
      const tcon = cpu.sfr[cpu.TCON];
      const scon = cpu.sfr[cpu.SCON];
      const pcon = cpu.sfr[cpu.PCON];
      const flags = [
        ['CY', (psw >> 7) & 1], ['AC', (psw >> 6) & 1], ['F0', (psw >> 5) & 1], ['OV', (psw >> 2) & 1], ['P', psw & 1],
        ['EA', (ie >> 7) & 1], ['ES', (ie >> 4) & 1], ['ET1', (ie >> 3) & 1], ['EX1', (ie >> 2) & 1], ['ET0', (ie >> 1) & 1], ['EX0', ie & 1],
        ['TR1', (tcon >> 6) & 1], ['TF1', (tcon >> 7) & 1], ['TR0', (tcon >> 4) & 1], ['TF0', (tcon >> 5) & 1],
        ['IT1', (tcon >> 2) & 1], ['IE1', (tcon >> 3) & 1], ['IT0', tcon & 1], ['IE0', (tcon >> 1) & 1],
        ['REN', (scon >> 4) & 1], ['TI', (scon >> 1) & 1], ['RI', scon & 1], ['TB8', (scon >> 3) & 1], ['RB8', (scon >> 2) & 1], ['SM2', (scon >> 5) & 1]
      ];
      syncFlagChips(this.flagsRow, this.flagNodes, flags);

      const bank = (psw >> 3) & 3;
      if (bank !== this.lastBankNum) {
        this.bankNum.textContent = bank;
        this.lastBankNum = bank;
      }
      const bankList = [];
      for (let i = 0; i < 8; i++) {
        const val = cpu.iram[bank * 8 + i];
        bankList.push([`R${i}`, `${hex2(val)}H (${val})`]);
      }
      syncRegCards(this.bankRegsGrid, this.bankRegNodes, bankList);

      const tmod = cpu.sfr[cpu.TMOD];
      const tmodDesc = (n) => {
        const v = n ? (tmod >> 4) : tmod;
        return `${(v & 4) ? 'CNT' : 'TMR'} M${v & 3}${(v & 8) ? ' G' : ''}`;
      };
      const uMode = (scon >> 6) & 3;
      const smod = (pcon >> 7) & 1;
      const fosc = parseInt(selClock.value, 10);
      let uartDesc = `M${uMode}`;
      if (uMode === 0) uartDesc = `M0 ${Math.round(fosc / 12000)}k`;
      else if (uMode === 2) uartDesc = `M2 ${Math.round(fosc / (smod ? 32 : 64))}`;
      else if ((tcon & 0x40) && (tmod & 0x70) === 0x20) {
        const baud = Math.round((fosc / 12) / ((256 - cpu.sfr[cpu.TH1]) * (smod ? 16 : 32)));
        uartDesc = `M${uMode} ${baud}`;
      } else {
        uartDesc = `M${uMode} T1?`;
      }
      const timerList = [
        ['TMOD', `${hex2(tmod)}H`],
        ['TCON', `${hex2(tcon)}H`],
        ['T0', tmodDesc(0)],
        ['T1', tmodDesc(1)],
        ['TH0:TL0', `${hex2(cpu.sfr[cpu.TH0])}${hex2(cpu.sfr[cpu.TL0])}H`],
        ['TH1:TL1', `${hex2(cpu.sfr[cpu.TH1])}${hex2(cpu.sfr[cpu.TL1])}H`],
        ['SCON', `${hex2(scon)}H`],
        ['SBUF TX/RX', `${hex2(cpu.sbufTx)}/${hex2(cpu.sbufRx)}`],
        ['PCON', `${hex2(pcon)}H`],
        ['UART', uartDesc],
        ['IE', `${hex2(ie)}H`],
        ['IP', `${hex2(cpu.sfr[cpu.IP])}H`],
        ['ISR LVL', cpu.isrStack.length ? `L${cpu.isrStack[cpu.isrStack.length - 1]}` : 'MAIN']
      ];
      syncRegCards(this.timerRegsGrid, this.timerRegNodes, timerList);

      if (fullRam) {
        const syms = (this.assembled && this.assembled.userRamSymbols.length > 0) ? this.assembled.userRamSymbols : null;
        const nextSig = syms ? syms.map(s => `${s.name}:${s.addr}`).join(',') : `EMPTY:${simLang}`;
        if (nextSig !== this.watchSig) {
          this.watchSig = nextSig;
          this.watchRowNodes.length = 0;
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
              this.watchRowNodes.push({ addr: sym.addr, tdHex, tdDec, tdBin, lastVal: val });
            }
            this.watchTbody.replaceChildren(frag);
          } else {
            const trEl = document.createElement('tr');
            const tdEl = document.createElement('td');
            tdEl.colSpan = 5;
            tdEl.style.color = 'var(--ink-faint)';
            tdEl.textContent = tr('尚無 00H–7FH 區段的 EQU 變數', 'No EQU symbols in 00H–7FH');
            trEl.appendChild(tdEl);
            this.watchTbody.replaceChildren(trEl);
          }
        } else if (syms) {
          for (let i = 0; i < this.watchRowNodes.length; i++) {
            const row = this.watchRowNodes[i];
            const val = cpu.iram[row.addr];
            if (val !== row.lastVal) {
              row.lastVal = val;
              row.tdHex.textContent = `${hex2(val)}H`;
              row.tdDec.textContent = String(val);
              row.tdBin.textContent = `${bin8(val)}B`;
            }
          }
        }

        const sp = cpu.sfr[cpu.SP];
        for (let i = 0; i < 128; i++) {
          const td = this.ramTds[i];
          const val = cpu.iram[i];
          const prev = this.ramPrevVals[i];
          const spChanged = (i === sp || i === this.ramPrevSp) && sp !== this.ramPrevSp;
          if (val !== prev || spChanged) {
            if (val !== prev) {
              td.textContent = hex2(val);
              this.ramPrevVals[i] = val;
            }
            td.className = (i === sp) ? 'sp-cell' : (val !== 0 ? 'nonzero' : '');
          }
        }
        this.ramPrevSp = sp;

        if (!running) {
          for (const r of this.disasmList.querySelectorAll('.disasm-row')) {
            r.classList.toggle('current', parseInt(r.dataset.addr, 10) === cpu.pc);
          }
        }
      }
    }

    renderDisasm() {
      if (!this.assembled) { this.disasmList.innerHTML = ''; return; }
      this.disasmList.innerHTML = this.assembled.listing.map(item => {
        const bStr = item.bytes.slice(0, 4).map(hex2).join(' ') + (item.bytes.length > 4 ? ' ..' : '');
        return `<div class="disasm-row" data-addr="${item.addr}"><span class="da-addr">${hex4(item.addr)}H</span><span class="da-bytes">${bStr}</span><span>${esc(item.text)}</span></div>`;
      }).join('');
    }
  }

  /* ------------------------------------------------------------------------
     Wiring panel controller + Visual SVG Preview Wire (active only while wiring)
     ------------------------------------------------------------------------ */
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs) => {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  };

  class WirePanel {
    constructor(engine) {
      this.engine = engine;
      this.pending = null;
      this.list = $('wireList');
      this.msg = $('wireMsg');
      this.count = $('wireCount');
      this.hwStage = $('hwStage');
      this.svg = $('wireSvg');
      this.levelEls = [];
      this.previewGroup = null;
      this.previewCasing = null;
      this.previewCore = null;
      this.previewStartDot = null;
      this.previewEndDot = null;
      this.hoverGroup = null;
      this.hoverWireIndices = [];
      this.hoverHighlightedPins = [];
      this.hoverHighlightedRows = [];
      this.mouseClient = null;
      this.previewRaf = null;

      for (const id of ['wfP', 'wtP']) {
        $(id).innerHTML = PORT_NAMES.map((n, i) => `<option value="${i}">${n}</option>`).join('');
      }
      for (const id of ['wfBit', 'wtBit']) {
        $(id).innerHTML = [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<option value="${i}">.${i}</option>`).join('');
      }
      $('wfP').value = '1'; $('wfBit').value = '0';
      $('wtP').value = '3'; $('wtBit').value = '3';

      $('btnWireAdd').addEventListener('click', () => {
        const a = { b: +$('wfB').value, p: +$('wfP').value, bit: +$('wfBit').value };
        const b = { b: +$('wtB').value, p: +$('wtP').value, bit: +$('wtBit').value };
        this.tryAdd(a, b);
      });
      $('btnWireSwap').addEventListener('click', () => {
        this.cancelPending();
        this.clearHover();
        const list = this.engine.serialize().map(w => ({ a: { ...w.a, b: 1 - w.a.b }, b: { ...w.b, b: 1 - w.b.b } }));
        this.engine.load(list);
        this.msgIsDefault = false;
        this.changed(tr('已將所有接線的 A / B 對調', 'Swapped Board A / B on all wires'), 'ok');
      });
      $('btnWireClear').addEventListener('click', () => {
        this.cancelPending();
        this.clearHover();
        this.engine.clear();
        this.msgIsDefault = false;
        this.changed(tr('已清除所有接線', 'Cleared all wires'), 'ok');
      });
      this.list.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-del]');
        if (!btn) return;
        this.clearHover();
        this.engine.remove(+btn.dataset.del);
        this.msgIsDefault = false;
        this.changed(tr('已移除接線', 'Wire removed'), 'ok');
      });
      this.list.addEventListener('mouseover', (e) => {
        if (this.pending || activeView !== 'hw') return;
        const row = e.target.closest('.wire-row[data-wire-idx]');
        if (!row) return;
        const idx = +row.dataset.wireIdx;
        if (this.hoverWireIndices.length === 1 && this.hoverWireIndices[0] === idx) return;
        this.showHoverWires([idx]);
      });
      this.list.addEventListener('mouseleave', () => {
        this.clearHover();
      });
      window.addEventListener('resize', () => {
        if (this.hoverWireIndices.length && activeView === 'hw') this.redrawHoverSvg();
      }, { passive: true });

      // Mouse-following preview wire while selecting target pin (throttled via rAF)
      document.addEventListener('mousemove', (e) => {
        if (!this.pending || activeView !== 'hw') return;
        this.mouseClient = { x: e.clientX, y: e.clientY };
        if (this.previewRaf !== null) return;
        this.previewRaf = requestAnimationFrame(() => {
          this.previewRaf = null;
          this.updatePreviewPath();
        });
      }, { passive: true });

      // Click empty space or right-click cancels pending wire
      $('view-hw').addEventListener('click', (e) => {
        if (!this.pending) return;
        if (e.target.closest('.pin')) return;
        this.cancelPending(tr('已取消接線選取', 'Cancelled pin selection'));
      });
      $('view-hw').addEventListener('contextmenu', (e) => {
        if (!this.pending) return;
        if (e.target.closest('.pin')) return;
        e.preventDefault();
        this.cancelPending(tr('已取消接線選取', 'Cancelled pin selection'));
      });
      this.msgIsDefault = true;
    }

    getPinCenter(ep) {
      const b = boards[ep.b];
      if (!b || !b.pinEls[ep.p] || !b.pinEls[ep.p][ep.bit]) return null;
      const pinEl = b.pinEls[ep.p][ep.bit];
      const stageRect = this.hwStage.getBoundingClientRect();
      const pinRect = pinEl.getBoundingClientRect();
      if (pinRect.width === 0 && pinRect.height === 0) return null;
      return {
        x: (pinRect.left + pinRect.width / 2) - stageRect.left,
        y: (pinRect.top + pinRect.height / 2) - stageRect.top
      };
    }

    buildBezierD(p1, p2) {
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const dist = Math.hypot(dx, dy);
      const arch = Math.min(72, Math.max(24, dist * 0.16));
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2;
      const cy = my + arch * 0.55;
      const cx = mx + (Math.abs(dx) < 40 ? 28 : 0);
      return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }

    ensurePreviewGroup() {
      if (this.previewGroup) return;
      const c = this.pendingColor || this.engine.nextColor();
      const g = svgEl('g', { class: 'wire-preview-group' });
      const casing = svgEl('path', { class: 'wire-preview-casing', d: '' });
      const core = svgEl('path', { class: 'wire-preview-core', d: '', stroke: c });
      const startDot = svgEl('circle', { class: 'wire-dot', r: '4.2', fill: c });
      const endDot = svgEl('circle', { class: 'wire-dot', r: '3.8', fill: c });
      g.appendChild(casing);
      g.appendChild(core);
      g.appendChild(startDot);
      g.appendChild(endDot);
      this.svg.appendChild(g);
      this.previewGroup = g;
      this.previewCasing = casing;
      this.previewCore = core;
      this.previewStartDot = startDot;
      this.previewEndDot = endDot;
    }

    updatePreviewPath() {
      if (!this.pending || !this.mouseClient || activeView !== 'hw') return;
      const p1 = this.getPinCenter(this.pending);
      if (!p1) return;
      const stageRect = this.hwStage.getBoundingClientRect();
      const p2 = {
        x: this.mouseClient.x - stageRect.left,
        y: this.mouseClient.y - stageRect.top
      };
      this.ensurePreviewGroup();
      const d = this.buildBezierD(p1, p2);
      this.previewCasing.setAttribute('d', d);
      this.previewCore.setAttribute('d', d);
      this.previewStartDot.setAttribute('cx', p1.x.toFixed(1));
      this.previewStartDot.setAttribute('cy', p1.y.toFixed(1));
      this.previewEndDot.setAttribute('cx', p2.x.toFixed(1));
      this.previewEndDot.setAttribute('cy', p2.y.toFixed(1));
    }

    clearPreview() {
      if (this.previewRaf !== null) {
        cancelAnimationFrame(this.previewRaf);
        this.previewRaf = null;
      }
      if (this.previewGroup && this.previewGroup.parentNode) {
        this.previewGroup.parentNode.removeChild(this.previewGroup);
      }
      this.previewGroup = null;
      this.previewCasing = null;
      this.previewCore = null;
      this.previewStartDot = null;
      this.previewEndDot = null;
      this.hwStage.classList.remove('wiring-pending');
    }

    buildHoverCurve(p1, p2, fanIndex, total) {
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const dist = Math.hypot(dx, dy);
      const fanShift = total > 1 ? (fanIndex - (total - 1) / 2) * 18 : 0;
      const arch = Math.min(86, Math.max(28, dist * 0.17)) + fanShift;
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2;
      const cx = mx + (Math.abs(dx) < 40 ? (28 + fanShift * 0.5) : 0);
      const cy = my - arch * 0.58;
      const d = `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
      const bx = 0.25 * p1.x + 0.5 * cx + 0.25 * p2.x;
      const by = 0.25 * p1.y + 0.5 * cy + 0.25 * p2.y;
      return { d, bx, by };
    }

    pinHoverEnter(ep) {
      if (this.pending || activeView !== 'hw') return;
      const k = WiringEngine.key(ep);
      const indices = [];
      this.engine.wires.forEach((w, i) => {
        if (WiringEngine.key(w.a) === k || WiringEngine.key(w.b) === k) indices.push(i);
      });
      if (!indices.length) {
        this.clearHover();
        return;
      }
      this.showHoverWires(indices);
    }

    pinHoverLeave() {
      this.clearHover();
    }

    showHoverWires(indices) {
      this.clearHover();
      if (this.pending || activeView !== 'hw' || !indices.length) return;
      const ws = this.engine.wires;
      const valid = indices.filter(i => i >= 0 && i < ws.length);
      if (!valid.length) return;
      this.hoverWireIndices = valid;

      for (const idx of valid) {
        const w = ws[idx];
        const rowEl = this.list.querySelector(`.wire-row[data-wire-idx="${idx}"]`);
        if (rowEl) {
          rowEl.classList.add('wire-hover-active');
          this.hoverHighlightedRows.push(rowEl);
        }
        for (const ep of [w.a, w.b]) {
          const b = boards[ep.b];
          const pinEl = b && b.pinEls[ep.p] && b.pinEls[ep.p][ep.bit];
          if (pinEl) {
            pinEl.style.setProperty('--hl-color', w.color);
            pinEl.classList.add('pin-hover-hl');
            this.hoverHighlightedPins.push(pinEl);
          }
        }
      }
      this.redrawHoverSvg();
    }

    redrawHoverSvg() {
      if (this.hoverGroup && this.hoverGroup.parentNode) {
        this.hoverGroup.parentNode.removeChild(this.hoverGroup);
      }
      this.hoverGroup = null;
      if (!this.hoverWireIndices.length || this.pending || activeView !== 'hw') return;

      const ws = this.engine.wires;
      const g = svgEl('g', { class: 'wire-hover-group' });
      const total = this.hoverWireIndices.length;

      this.hoverWireIndices.forEach((idx, fanIndex) => {
        const w = ws[idx];
        if (!w) return;
        const p1 = this.getPinCenter(w.a);
        const p2 = this.getPinCenter(w.b);
        if (!p1 || !p2) return;
        const { d, bx, by } = this.buildHoverCurve(p1, p2, fanIndex, total);

        g.appendChild(svgEl('path', { class: 'wire-hover-halo', d, stroke: w.color }));
        g.appendChild(svgEl('path', { class: 'wire-hover-casing', d }));
        g.appendChild(svgEl('path', { class: 'wire-hover-core', d, stroke: w.color }));
        g.appendChild(svgEl('circle', { class: 'wire-dot', cx: p1.x.toFixed(1), cy: p1.y.toFixed(1), r: '4.5', fill: w.color }));
        g.appendChild(svgEl('circle', { class: 'wire-dot', cx: p2.x.toFixed(1), cy: p2.y.toFixed(1), r: '4.5', fill: w.color }));

        const badgeBg = svgEl('circle', {
          class: 'wire-hover-badge-bg',
          cx: bx.toFixed(1),
          cy: by.toFixed(1),
          r: '9',
          fill: w.color
        });
        const badgeTxt = svgEl('text', {
          class: 'wire-hover-badge-text',
          x: bx.toFixed(1),
          y: by.toFixed(1)
        });
        badgeTxt.textContent = String(idx + 1);
        g.appendChild(badgeBg);
        g.appendChild(badgeTxt);
      });

      this.svg.appendChild(g);
      this.hoverGroup = g;
    }

    clearHover() {
      for (const el of this.hoverHighlightedPins) {
        el.classList.remove('pin-hover-hl');
        el.style.removeProperty('--hl-color');
      }
      this.hoverHighlightedPins = [];
      for (const row of this.hoverHighlightedRows) {
        row.classList.remove('wire-hover-active');
      }
      this.hoverHighlightedRows = [];
      if (this.hoverGroup && this.hoverGroup.parentNode) {
        this.hoverGroup.parentNode.removeChild(this.hoverGroup);
      }
      this.hoverGroup = null;
      this.hoverWireIndices = [];
    }

    cancelPending(msg) {
      if (!this.pending) return;
      this.pending = null;
      this.pendingColor = null;
      this.clearPreview();
      if (msg) this.say(msg, '');
      this.decorate();
    }

    tryAdd(a, b) {
      this.msgIsDefault = false;
      const err = this.engine.add(a, b);
      if (err) this.say(err, 'err');
      else {
        this.changed(tr(`已接線：${WiringEngine.label(a)} ↔ ${WiringEngine.label(b)}`, `Connected: ${WiringEngine.label(a)} ↔ ${WiringEngine.label(b)}`), 'ok');
        trackEvent('wire_add', { board: 'dual', wire_count: this.engine.wires.length });
      }
    }

    pinClicked(e) {
      this.msgIsDefault = false;
      this.clearHover();
      if (!this.pending) {
        this.pending = e;
        this.pendingColor = this.engine.nextColor();
        this.hwStage.style.setProperty('--pending-color', this.pendingColor);
        this.hwStage.classList.add('wiring-pending');
        this.say(tr(
          `已選取 ${WiringEngine.label(e)}，移動滑鼠並點擊目標接腳完成接線（Esc 或點空白處取消）`,
          `Selected ${WiringEngine.label(e)} — click target pin to connect (Esc or click blank space to cancel)`
        ), '');
        this.decorate();
        if (this.mouseClient) this.updatePreviewPath();
        return;
      }
      const a = this.pending;
      this.pending = null;
      this.pendingColor = null;
      this.clearPreview();
      if (WiringEngine.key(a) === WiringEngine.key(e)) {
        this.say(tr('已取消接線選取', 'Cancelled pin selection'), '');
        this.decorate();
        return;
      }
      this.tryAdd(a, e);
      this.decorate();
    }

    pinRightClicked(e) {
      this.msgIsDefault = false;
      this.pending = null;
      this.pendingColor = null;
      this.clearPreview();
      this.clearHover();
      const n = this.engine.removeAtPin(e);
      this.changed(
        n
          ? tr(`已移除 ${WiringEngine.label(e)} 上的 ${n} 條接線`, `Removed ${n} wire(s) on ${WiringEngine.label(e)}`)
          : tr(`${WiringEngine.label(e)} 沒有接線`, `No wires on ${WiringEngine.label(e)}`),
        n ? 'ok' : ''
      );
    }

    say(text, cls) {
      this.msg.textContent = text;
      this.msg.className = 'wp-msg' + (cls ? ' ' + cls : '');
    }

    syncDefaultMsg() {
      if (!this.msgIsDefault) return;
      if (this.engine.wires.length === 0) {
        this.say(tr('尚未接線：直接點兩塊板子上的接腳即可完成接線。', 'No wires yet: click pins on both boards directly to connect.'), '');
      } else {
        this.say(tr('也可以直接點兩塊板子上的接腳來接線。', 'You can also click pins on both boards directly to wire them.'), '');
      }
    }

    changed(text, cls) {
      this.clearHover();
      store.set('wires', this.engine.serialize());
      if (text) this.say(text, cls);
      this.renderList();
      this.decorate();
      if (!running) renderAll(true);
    }

    decorate() {
      for (const b of boards) b.decoratePins(this.engine.pinInfo, this.pending);
    }

    renderList() {
      this.clearHover();
      const ws = this.engine.wires;
      this.count.textContent = `${ws.length} WIRE${ws.length === 1 ? '' : 'S'}`;
      if (!ws.length) {
        this.list.innerHTML = `<div class="wire-empty">${tr('尚未接線', 'No wires connected')}</div>`;
        this.levelEls = [];
        return;
      }
      const delTip = tr('移除這條線', 'Remove wire');
      this.list.innerHTML = ws.map((w, i) => `
        <div class="wire-row" data-wire-idx="${i}" style="--wc:${w.color}">
          <span class="sw" style="background:${w.color}">${i + 1}</span>
          <span>${WiringEngine.label(w.a)} ↔ ${WiringEngine.label(w.b)}</span>
          <span class="lvl" data-lvl="${i}">-</span>
          <button class="del" data-del="${i}" title="${delTip}">✕</button>
        </div>`).join('');
      this.levelEls = Array.from(this.list.querySelectorAll('[data-lvl]'));
    }

    renderLevels() {
      const ws = this.engine.wires;
      for (let i = 0; i < ws.length; i++) {
        const el = this.levelEls[i];
        if (!el) continue;
        const lvl = ws[i].net ? ws[i].net.level : 1;
        const txt = lvl ? 'H' : 'L';
        if (el.textContent !== txt) {
          el.textContent = txt;
          el.classList.toggle('h', lvl === 1);
          el.classList.toggle('l', lvl === 0);
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     System (both boards in lock-step on a shared clock)
     ------------------------------------------------------------------------ */
  let debugOpen = store.get('debugPanelOpen', false);
  function applyDebugOpen(open, persist) {
    debugOpen = !!open;
    if (persist) store.set('debugPanelOpen', debugOpen);
    for (const b of boards) {
      if (b.workspaceEl) b.workspaceEl.classList.toggle('debug-collapsed', !debugOpen);
      if (b.btnDebugToggle) {
        b.btnDebugToggle.textContent = debugOpen ? tr('DEBUG: 顯示', 'DEBUG: ON') : tr('DEBUG: 隱藏', 'DEBUG: OFF');
        b.btnDebugToggle.classList.toggle('active-toggle', debugOpen);
      }
      if (debugOpen && activeView === b.letter) b.renderInspector(true);
    }
    if (persist) trackEvent('toggle_debug', { board: 'dual', open: debugOpen });
  }

  const boards = [new Board(0, 'A', 'BOARD A (TX)'), new Board(1, 'B', 'BOARD B (RX)')];
  applyDebugOpen(debugOpen, false);
  wiring = new WiringEngine(boards.map(b => b.cpu));
  wireUI = new WirePanel(wiring);
  wiring.load(store.get('wires', []));
  boards.forEach(b => b.syncNames());

  const activeBoards = () => boards.filter(b => b.assembled);
  const sysCycles = () => {
    const act = activeBoards();
    if (!act.length) return 0;
    return Math.min(...act.map(b => b.cpu.cycles));
  };

  function setStatus(text, mode) {
    stState.textContent = text;
    stateDot.className = 'state-dot' + (mode ? ' ' + mode : '');
    if (statusPill) statusPill.className = 'status-pill' + (mode ? ' ' + mode : '');
  }

  // Prominent, auto-dismissing hint (used when RUN/STEP can't start)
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
    const tabs = document.querySelector('.view-tabs');
    const anchor = (tabs || topbar);
    toastEl.style.top = anchor ? `${Math.round(anchor.getBoundingClientRect().bottom + 10)}px` : '';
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
    const bad = boards.find(b => b.errorLines.size);
    if (bad) {
      showToast(
        tr(`BOARD ${bad.letter} 組譯失敗，請先修正紅色標示的錯誤行再執行。`, `BOARD ${bad.letter} failed to assemble — fix the highlighted lines first.`),
        'error'
      );
    } else {
      setStatus('NO PROGRAM', 'warn');
      showToast(
        tr(`還沒有程式可以執行：請先到 BOARD A / B 程式碼分頁貼上或開啟 .ASM，再按 ${verb}。`, `No program to run yet: paste or open an .ASM file in the BOARD A / B code tab, then press ${verb}.`),
        'warn',
        { label: tr('前往 BOARD A 程式碼', 'Go to BOARD A code'), fn: () => { switchView('A'); boards[0].codeInput.focus(); } }
      );
    }
    flashStatus();
  }

  function renderStatus() {
    const fosc = parseInt(selClock.value, 10);
    const ms = (sysCycles() * 12 / fosc) * 1000;
    const stTime = $('stTime');
    if (stTime) stTime.textContent = ms >= 10000 ? `${(ms / 1000).toFixed(2)} s` : `${ms.toFixed(2)} ms`;
    const stPcA = $('stPcA');
    if (stPcA) stPcA.textContent = boards[0].assembled ? `${hex4(boards[0].cpu.pc)}H` : '----';
    const stPcB = $('stPcB');
    if (stPcB) stPcB.textContent = boards[1].assembled ? `${hex4(boards[1].cpu.pc)}H` : '----';
    if (typeof uartMonitor !== 'undefined' && uartMonitor) uartMonitor.flush();
  }

  function renderAll(useInstant = true) {
    wiring.apply();
    for (const b of boards) {
      b.renderHardware(useInstant);
      if (activeView === b.letter) {
        b.renderInspector(true);
        b.updateGutter();
      }
    }
    wireUI.renderLevels();
    renderStatus();
  }

  function systemReset() {
    for (const b of boards) {
      b.cpu.reset();
      b.resetVisuals();
    }
    wiring.apply();
    if (typeof uartMonitor !== 'undefined' && uartMonitor) uartMonitor.onReset();
  }

  function trackEvent(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
  }

  function assembleBoards(list) {
    stopRun(null);
    let ok = true;
    for (const b of list) {
      const r = b.assemble();
      if (r === false) ok = false;
    }
    systemReset();
    if (!ok) setStatus('ASM ERROR', 'error');
    else if (!activeBoards().length) setStatus('NO PROGRAM', '');
    else setStatus('READY', '');
    renderAll(true);
    for (const b of boards) b.updateGutter();
    if (list.some(b => b.codeInput.value.trim())) {
      trackEvent('sim_assemble', { board: 'dual', ok, count: list.length });
    }
    return ok;
  }

  function ensureAssembled() {
    if (activeBoards().length) return true;
    const ok = assembleBoards(boards);
    if (!ok) {
      const bad = boards.find(b => b.errorLines.size);
      if (bad) switchView(bad.letter);
      return false;
    }
    return activeBoards().length > 0;
  }

  // Step the viewed board (when on Code A/B) or the behind board (on Hardware),
  // keeping the other active board caught up in lock-step so every STEP press advances 1 instruction
  function stepOnce() {
    const act = activeBoards();
    const clk = (x) => x.cpu.cycles * 12 + x.cpu._clkRem;
    let primary = act.find(x => x.letter === activeView) || act[0];
    if (activeView === 'hw' && act.length > 1 && clk(act[1]) < clk(act[0])) {
      primary = act[1];
    }
    wiring.apply();
    primary.cpu.step();
    if (act.length > 1) {
      const other = act.find(x => x !== primary);
      const targetClk = clk(primary);
      let guard = 0;
      while (clk(other) < targetClk && guard++ < 8) {
        wiring.apply();
        other.cpu.step();
      }
    }
    return primary;
  }

  function startRun() {
    if (!ensureAssembled()) {
      warnCannotStart();
      return;
    }
    hideToast();
    running = true;
    btnRun.textContent = 'PAUSE';
    btnRun.classList.add('is-running');
    setStatus('RUNNING', 'running');
    for (const b of boards) b.updateGutter();
    trackEvent('sim_run', { board: 'dual', wire_count: wiring.wires.length });
    lastFrameTs = performance.now();
    rafId = requestAnimationFrame(runLoop);
  }

  function stopRun(statusText = 'PAUSED') {
    const wasRunning = running;
    running = false;
    if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    for (const b of boards) {
      for (let i = 0; i < 16; i++) {
        if (b.cpu.keyReleaseAtCycle[i] > 0) {
          b.cpu.setKeyPhysical(i, false, 0);
          b.syncKeyVisual(i);
        }
      }
    }
    btnRun.textContent = 'RUN';
    btnRun.classList.remove('is-running');
    if (statusText && (wasRunning || statusText !== 'PAUSED')) {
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
    const target = Math.max(1, Math.round(dt * (fosc / 12) * speed));

    const act = activeBoards();
    const endT = sysCycles() + target;
    const hasBp = act.some(b => b.breakpoints.size > 0);
    const hasNets = wiring.nets.length > 0;
    const t0 = performance.now();
    let hit = null;
    let n = 0;

    for (;;) {
      let b = act[0];
      if (act.length > 1 && (act[1].cpu.cycles * 12 + act[1].cpu._clkRem) < (b.cpu.cycles * 12 + b.cpu._clkRem)) b = act[1];
      if (b.cpu.cycles >= endT) break;
      if (hasNets) wiring.apply();
      b.cpu.step();
      if (hasBp && b.breakpoints.size) {
        const ln = b.assembled.pcToLine[b.cpu.pc];
        if (ln > 0 && b.breakpoints.has(ln)) { hit = b; break; }
      }
      // Safety valve: keep real-time throughput while preserving responsive interactions (low INP)
      if ((++n & 8191) === 0 && performance.now() - t0 > 14) break;
    }

    frameCounter++;
    wiring.apply();
    for (const b of boards) {
      b.renderHardware(false);
      if (debugOpen && activeView === b.letter && (frameCounter & 3) === 0) {
        b.renderInspector((frameCounter & 7) === 0);
      }
    }
    wireUI.renderLevels();
    renderStatus();

    if (hit) {
      switchView(hit.letter);
      stopRun(`BREAK ${hit.letter} @ L${hit.assembled.pcToLine[hit.cpu.pc]}`);
      hit.scrollToCurrentLine();
      return;
    }
    rafId = requestAnimationFrame(runLoop);
  }

  function doStep() {
    if (running) stopRun();
    if (!ensureAssembled()) { warnCannotStart('STEP'); return; }
    const b = stepOnce();
    setStatus(`STEP ${b.letter}`, 'step');
    renderAll(true);
    const viewed = boards.find(x => x.letter === activeView);
    if (viewed) viewed.scrollToCurrentLine();
  }

  function doReset() {
    stopRun(null);
    if (!activeBoards().length) { assembleBoards(boards); return; }
    systemReset();
    setStatus('RESET', '');
    renderAll(true);
  }

  function switchView(v) {
    activeView = v;
    document.querySelectorAll('.view-tab').forEach(t => t.classList.toggle('active', t.dataset.view === v));
    document.querySelectorAll('.view').forEach(el => el.classList.toggle('active', el.id === 'view-' + v));
    if (v !== 'hw') {
      wireUI.cancelPending();
      wireUI.clearHover();
      const b = boards.find(x => x.letter === v);
      if (b) {
        b.renderInspector(true);
        b.updateGutter();
      }
    }
  }

  /* --- Modals (Welcome Mode, Guide & Anonymous Contact via Web3Forms) --- */
  const WEB3FORMS_KEY = '9bc0596f-4f0a-4dce-8c42-d479d53dd3ea';
  const welcomeModal = $('welcomeModal');
  const guideModal = $('guideModal');
  const contactModal = $('contactModal');

  function openModal(el) {
    if (!el) return;
    el.classList.add('open');
  }
  function closeModal(el) {
    if (!el) return;
    el.classList.remove('open');
  }
  function closeAnyModal() {
    let closed = false;
    for (const m of [contactModal, guideModal, welcomeModal]) {
      if (m && m.classList.contains('open')) {
        closeModal(m);
        closed = true;
      }
    }
    return closed;
  }
  function switchGuideTab(tabName) {
    guideModal.querySelectorAll('[data-gtab]').forEach(t => t.classList.toggle('active', t.dataset.gtab === tabName));
    guideModal.querySelectorAll('[data-gpane]').forEach(p => p.classList.toggle('active', p.dataset.gpane === tabName));
  }
  function openGuide(tabName = 'start') {
    switchGuideTab(tabName);
    openModal(guideModal);
    trackEvent('open_guide', { board: 'dual', tab: tabName });
  }
  function openContact() {
    $('cfStatus').textContent = '';
    $('cfStatus').className = 'cf-status';
    openModal(contactModal);
    trackEvent('open_contact', { board: 'dual' });
    setTimeout(() => $('cfMessage').focus(), 40);
  }

  $('btnGuide').addEventListener('click', () => openGuide('start'));
  $('btnFooterGuide').addEventListener('click', () => openGuide('start'));
  $('btnFooterPrivacy').addEventListener('click', () => openGuide('privacy'));
  $('btnFooterContact').addEventListener('click', openContact);
  $('btnGuideToContact').addEventListener('click', () => {
    closeModal(guideModal);
    openContact();
  });
  guideModal.querySelectorAll('[data-gtab]').forEach(btn => {
    btn.addEventListener('click', () => switchGuideTab(btn.dataset.gtab));
  });
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModal($(btn.dataset.closeModal)));
  });
  for (const m of [welcomeModal, guideModal, contactModal]) {
    m.addEventListener('click', (e) => {
      if (e.target === m) closeModal(m);
    });
  }

  function getPreferredMode() {
    try { return localStorage.getItem('sim8051.preferredMode'); } catch (e) { return null; }
  }
  function setPreferredMode(mode) {
    try { localStorage.setItem('sim8051.preferredMode', mode); } catch (e) { /* ignore */ }
  }

  $('btnChooseSingle').addEventListener('click', () => {
    const remember = $('chkRememberMode').checked;
    if (remember) setPreferredMode('single');
    trackEvent('select_mode', { mode: 'single', remember, entry: 'dual' });
    window.location.replace('index.html?switch=1');
  });
  $('btnChooseDual').addEventListener('click', () => {
    const remember = $('chkRememberMode').checked;
    if (remember) setPreferredMode('dual');
    trackEvent('select_mode', { mode: 'dual', remember, entry: 'dual' });
    closeModal(welcomeModal);
  });

  const linkSingleMode = $('linkSingleMode');
  if (linkSingleMode) {
    linkSingleMode.addEventListener('click', () => {
      if (getPreferredMode()) setPreferredMode('single');
      trackEvent('switch_mode', { from: 'dual', to: 'single' });
    });
  }

  const CONTACT_COOLDOWN_MS = 30000;
  const contactForm = $('contactForm');
  const cfStatus = $('cfStatus');
  const cfSubmit = $('cfSubmit');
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
    const msg = $('cfMessage').value.trim();
    if (!msg) {
      cfStatus.textContent = tr('請填寫訊息內容。', 'Please enter a message.');
      cfStatus.className = 'cf-status err';
      return;
    }
    const category = $('cfCategory').value;
    const replyTo = $('cfReply').value.trim();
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
          subject: `[8051 Dual Simulator] ${category}`,
          from_name: '8051 Simulator Anonymous User',
          botcheck: !!(botEl && botEl.checked),
          page: 'dual.html (雙板模擬器)',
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
        trackEvent('contact_submit', { board: 'dual', category, ok: true });
        setTimeout(() => closeModal(contactModal), 1400);
      } else {
        throw new Error(data.message || 'Submit failed');
      }
    } catch (err) {
      cfStatus.textContent = tr('送出時發生錯誤，請稍後再試。', 'Failed to send. Please try again later.');
      cfStatus.className = 'cf-status err';
      trackEvent('contact_submit', { board: 'dual', category, ok: false });
    } finally {
      cfSubmit.disabled = false;
      cfSubmit.textContent = tr('匿名送出', 'Send Anonymously');
    }
  });

  /* --- Language Switcher --- */
  const btnLang = $('btnLang');
  const langDropdown = $('langDropdown');
  const langCurrentLabel = $('langCurrentLabel');
  function closeLangMenu() {
    langDropdown.classList.remove('open');
    btnLang.setAttribute('aria-expanded', 'false');
  }
  function applyLanguage(lang, persist) {
    simLang = lang === 'en' ? 'en' : 'zh-TW';
    if (persist) {
      try { localStorage.setItem('sim8051.lang', simLang); } catch (e) { /* ignore */ }
      trackEvent('switch_lang', { board: 'dual', lang: simLang });
    }
    const dict = I18N_DUAL[simLang];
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
    for (const b of boards) {
      b.syncLocaleTexts();
      b.renderInspector(true);
    }
    wireUI.renderList();
    wireUI.renderLevels();
    wireUI.syncDefaultMsg();
    if (typeof uartMonitor !== 'undefined' && uartMonitor) uartMonitor.syncLocale();
  }

  const btnHwSettings = $('btnHwSettings');
  const hwSettingsPopover = $('hwSettingsPopover');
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

  /* ==========================================================================
     STAGE 3: COLLAPSIBLE UART SERIAL MONITOR
     ========================================================================== */
  /* --- Collapsible UART Serial Monitor --- */
  const uartMonitor = (() => {
    const drawer = $('uartDrawer');
    const btnToggle = $('btnUartMonitor');
    const countBadge = $('uartCountBadge');
    const liveDot = $('uartLiveDot');
    const baudSummary = $('uartBaudSummary');
    const streamATx = $('uartStreamATx');
    const streamBTx = $('uartStreamBTx');
    const logEl = $('uartLog');
    const emptyEl = $('uartEmpty');
    const MAX_EVENTS = 300;
    const MAX_STREAM_CHARS = 72;

    let open = false;
    let filter = 'all';
    let fmt = 'both';
    let events = [];
    let totalCount = 0;
    let dirty = false;
    let streamText = { A: '', B: '' };

    function formatAsciiToken(byte) {
      if (byte >= 0x20 && byte <= 0x7E) return { text: String.fromCharCode(byte), ctrl: false };
      if (byte === 0x0D) return { text: '<CR>', ctrl: true };
      if (byte === 0x0A) return { text: '<LF>', ctrl: true };
      if (byte === 0x09) return { text: '<TAB>', ctrl: true };
      if (byte === 0x00) return { text: '<NUL>', ctrl: true };
      return { text: `<${hex2(byte)}>`, ctrl: true };
    }

    function appendStreamChar(letter, byte) {
      let ch = '';
      if (byte >= 0x20 && byte <= 0x7E) ch = String.fromCharCode(byte);
      else if (byte === 0x0A) ch = '↵ ';
      else if (byte === 0x0D) return;
      else ch = '·';
      streamText[letter] = (streamText[letter] + ch).slice(-MAX_STREAM_CHARS);
    }

    function computeBaudLabel(cpu) {
      const scon = cpu.sfr[cpu.SCON];
      const mode = (scon >> 6) & 3;
      const ren = (scon & 0x10) !== 0;
      const fosc = parseInt(selClock.value, 10);
      if (mode === 0 && !ren && !cpu.uartTxActive && !cpu.uartRxActive) return 'OFF';
      const smod = (cpu.sfr[cpu.PCON] & 0x80) !== 0;
      if (mode === 0) return `M0 ${(fosc / 12000).toFixed(0)}k`;
      if (mode === 2) return `M2 ${Math.round(fosc / (smod ? 32 : 64))} bps`;
      const t1Mode = (cpu.sfr[cpu.TMOD] >> 4) & 3;
      const tr1 = (cpu.sfr[cpu.TCON] & 0x40) !== 0;
      if (!tr1 || t1Mode !== 2) return `M${mode} (T1 idle)`;
      const period = 256 - cpu.sfr[cpu.TH1];
      const baud = Math.round(((smod ? 2 : 1) * fosc) / (32 * 12 * (period || 256)));
      return `M${mode} ${baud} bps`;
    }

    function record(boardLetter, dir, val, mode) {
      const fosc = parseInt(selClock.value, 10);
      const b = boardLetter === 'A' ? boards[0] : boards[1];
      const ms = (b.cpu.cycles * 12 / fosc) * 1000;
      events.push({ ts: ms, board: boardLetter, dir, val: val & 0xFF, mode });
      if (events.length > MAX_EVENTS) events.shift();
      totalCount++;
      if (dir === 'TX') appendStreamChar(boardLetter, val & 0xFF);
      dirty = true;
    }

    function updateBadgeAndBaud() {
      if (btnToggle) btnToggle.classList.toggle('has-traffic', totalCount > 0);
      if (countBadge) {
        countBadge.hidden = totalCount === 0;
        countBadge.textContent = totalCount > 999 ? '999+' : String(totalCount);
      }
      if (liveDot) liveDot.classList.toggle('active', totalCount > 0);
      if (baudSummary && open) {
        baudSummary.textContent = `A: ${computeBaudLabel(boards[0].cpu)} · B: ${computeBaudLabel(boards[1].cpu)}`;
      }
    }

    function renderLog() {
      if (!logEl) return;
      if (streamATx) streamATx.textContent = streamText.A || '—';
      if (streamBTx) streamBTx.textContent = streamText.B || '—';
      const filtered = filter === 'all' ? events : events.filter(ev => ev.board === filter);
      if (!filtered.length) {
        logEl.replaceChildren(emptyEl);
        if (emptyEl) emptyEl.hidden = false;
        return;
      }
      const frag = document.createDocumentFragment();
      for (const ev of filtered) {
        const row = document.createElement('div');
        row.className = 'uart-row';
        const ts = document.createElement('span');
        ts.className = 'u-ts';
        ts.textContent = ev.ts >= 10000 ? `${(ev.ts / 1000).toFixed(2)}s` : `${ev.ts.toFixed(2)}ms`;
        const brd = document.createElement('span');
        brd.className = `u-brd ${ev.board === 'A' ? 'u-a' : 'u-b'}`;
        brd.textContent = ev.board;
        const dir = document.createElement('span');
        dir.className = `u-dir ${ev.dir === 'TX' ? 'u-tx' : 'u-rx'}`;
        dir.textContent = ev.dir;
        const data = document.createElement('span');
        data.className = 'u-data';
        if (fmt === 'both' || fmt === 'hex') {
          const hx = document.createElement('span');
          hx.className = 'u-hex';
          hx.textContent = `${hex2(ev.val)}H`;
          data.appendChild(hx);
        }
        if (fmt === 'both' || fmt === 'ascii') {
          const tok = formatAsciiToken(ev.val);
          const asc = document.createElement('span');
          asc.className = tok.ctrl ? 'u-ctrl' : 'u-ascii';
          asc.textContent = tok.ctrl ? tok.text : `'${tok.text}'`;
          data.appendChild(asc);
        }
        row.append(ts, brd, dir, data);
        frag.appendChild(row);
      }
      logEl.replaceChildren(frag);
      logEl.scrollTop = logEl.scrollHeight;
    }

    function setOpen(next) {
      open = !!next;
      if (drawer) drawer.hidden = !open;
      if (btnToggle) {
        btnToggle.classList.toggle('active', open);
        btnToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      if (open) {
        updateBadgeAndBaud();
        renderLog();
      }
    }

    function clear() {
      events = [];
      totalCount = 0;
      streamText = { A: '', B: '' };
      dirty = false;
      updateBadgeAndBaud();
      if (open) renderLog();
    }

    function flush() {
      updateBadgeAndBaud();
      if (dirty && open) {
        dirty = false;
        renderLog();
      }
    }

    function syncLocale() {
      if (emptyEl && I18N_DUAL[simLang] && I18N_DUAL[simLang].uartEmpty) {
        emptyEl.textContent = I18N_DUAL[simLang].uartEmpty;
      }
    }

    // Attach CPU UART event hooks
    boards[0].cpu.onUartEvent = (dir, val, mode) => record('A', dir, val, mode);
    boards[1].cpu.onUartEvent = (dir, val, mode) => record('B', dir, val, mode);

    if (btnToggle) btnToggle.addEventListener('click', () => setOpen(!open));
    const btnClose = $('btnUartClose');
    if (btnClose) btnClose.addEventListener('click', () => setOpen(false));
    const btnClear = $('btnUartClear');
    if (btnClear) btnClear.addEventListener('click', clear);

    if (drawer) {
      drawer.querySelectorAll('[data-uart-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          filter = btn.dataset.uartFilter;
          drawer.querySelectorAll('[data-uart-filter]').forEach(b => b.classList.toggle('active', b === btn));
          renderLog();
        });
      });
      drawer.querySelectorAll('[data-uart-fmt]').forEach(btn => {
        btn.addEventListener('click', () => {
          fmt = btn.dataset.uartFmt;
          drawer.querySelectorAll('[data-uart-fmt]').forEach(b => b.classList.toggle('active', b === btn));
          renderLog();
        });
      });
    }

    return {
      setOpen,
      isOpen: () => open,
      clear,
      onReset: clear,
      flush,
      syncLocale,
      getStats: () => ({
        total: totalCount,
        txCount: events.filter(e => e.dir === 'TX').length,
        rxCount: events.filter(e => e.dir === 'RX').length,
        streamA: streamText.A,
        streamB: streamText.B
      })
    };
  })();

  /* --- Wire up global controls --- */
  $('btnAssembleAll').addEventListener('click', () => assembleBoards(boards));
  btnRun.addEventListener('click', () => running ? stopRun() : startRun());
  $('btnStep').addEventListener('click', doStep);
  $('btnReset').addEventListener('click', doReset);
  const btnTimerMode = $('btnTimerMode');
  const applyTimerMode = (ideal) => {
    for (const b of boards) b.cpu.idealTimer = ideal;
    btnTimerMode.textContent = ideal ? 'TIMER: IDEAL' : 'TIMER: REAL';
    btnTimerMode.classList.toggle('active-toggle', ideal);
    store.set('idealTimer', ideal);
  };
  applyTimerMode(store.get('idealTimer', true));
  btnTimerMode.addEventListener('click', () => applyTimerMode(!boards[0].cpu.idealTimer));

  $('btnTheme').addEventListener('click', () => {
    const mono = document.body.classList.toggle('mono-leds');
    $('btnTheme').textContent = mono ? 'LED: MONO' : 'LED: RED';
    for (const b of boards) { b.segQ.fill(-1); b.ledQ.fill(-1); }
    if (!running) renderAll(true);
  });
  const syncBoardsClock = () => {
    const cpm = parseInt(selClock.value, 10) / 12000;
    for (const b of boards) b.cpu.cyclesPerMs = cpm;
  };
  syncBoardsClock();
  selClock.addEventListener('change', () => { syncBoardsClock(); renderStatus(); });
  document.querySelectorAll('.view-tab').forEach(t => t.addEventListener('click', () => switchView(t.dataset.view)));

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (langDropdown.classList.contains('open')) {
        closeLangMenu();
        return;
      }
      if (hwSettingsPopover && hwSettingsPopover.classList.contains('open')) {
        closeHwSettings();
        return;
      }
      if (closeAnyModal()) return;
      if (wireUI.pending) {
        wireUI.cancelPending(tr('已取消接線選取', 'Cancelled pin selection'));
        return;
      }
    }
    if (welcomeModal.classList.contains('open') || guideModal.classList.contains('open') || contactModal.classList.contains('open')) return;
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      const b = boards.find(x => x.letter === activeView);
      assembleBoards(b ? [b] : boards);
      return;
    }
    if (e.key === 'F10') {
      e.preventDefault();
      doStep();
    }
  });

  /* --- Boot --- */
  const urlParams = new URLSearchParams(window.location.search);
  const isManualSwitch = urlParams.get('switch') === '1';
  if (isManualSwitch) {
    try { window.history.replaceState(null, '', window.location.pathname); } catch (e) { /* ignore */ }
  } else {
    const pref = getPreferredMode();
    if (pref === 'single') {
      window.location.replace('index.html');
      return;
    }
  }

  wireUI.renderList();
  wireUI.decorate();
  applyLanguage(simLang, false);
  wireUI.syncDefaultMsg();
  renderAll(true);
  for (const b of boards) b.updateGutter();
  setStatus(boards.some(b => b.codeInput.value.trim()) ? 'READY' : 'NO PROGRAM', '');

  if (!isManualSwitch && !getPreferredMode()) {
    openModal(welcomeModal);
  }

  // Expose for debugging / automated tests
  window.dualSim = {
    boards,
    wiring,
    assembleBoards,
    startRun,
    stopRun,
    doStep,
    doReset,
    switchView,
    uartMonitor
  };
})();
