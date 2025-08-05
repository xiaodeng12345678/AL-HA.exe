function enterDream() {
  // 播放心跳音效
  const audio = new Audio('ALΛHA_heartbeat.mp3');
  audio.volume = 0.7; // 设置音量为70%
  audio.loop = true; // 循环播放
  audio.play().catch(e => {
    console.log('音频播放失败:', e);
    // 如果自动播放失败，可能是浏览器策略限制
  });

  // 屏幕渐暗
  document.body.style.transition = 'background 1.2s';
  document.body.style.background = 'black';

  // 所有内容渐隐
  document.querySelectorAll('.fullscreen > *').forEach(el => {
    el.style.transition = 'opacity 1.2s, filter 1.2s';
    el.style.opacity = '0.1';
    el.style.filter = 'blur(2px)';
  });

  // 屏幕中央生成乱码和翻转动画
  let dreamDiv = document.createElement('div');
  dreamDiv.className = 'dream-loading';
  dreamDiv.innerHTML = `
    <div class="dream-garbled">⸮⸮⸮ ɆⱤⱤØⱤ : ᚠᚢᚦᚨᚱᚲ 𓂀 𝕬𝖑𝖆𝖍𝖆 𓆣<br>无法读懂的言语...<br>⸮⸮⸮ 𝓓𝓻𝓮𝓪𝓶 𝓛𝓸𝓪𝓭𝓲𝓷𝓰 ⸮⸮⸮</div>
  `;
  Object.assign(dreamDiv.style, {
    position: 'fixed',
    left: '50%',
    top: '50%',
    transform: 'translate(-50%, -50%) scale(1.2) rotateX(180deg)',
    color: '#00ffd0',
    fontSize: '2.2rem',
    textAlign: 'center',
    zIndex: 9999,
    opacity: 0,
    transition: 'opacity 1.2s, transform 1.2s',
    pointerEvents: 'none',
    fontFamily: 'monospace, consolas, Arial',
    textShadow: '0 0 16px #00ffd0, 0 0 32px #000',
  });
  document.body.appendChild(dreamDiv);
  setTimeout(() => {
    dreamDiv.style.opacity = 1;
    dreamDiv.style.transform = 'translate(-50%, -50%) scale(1) rotateX(0deg)';
  }, 400);

  // 随机生成乱码动画
  let garbled = [
    '⸮⸮⸮ ɆⱤⱤØⱤ : ᚠᚢᚦᚨᚱᚲ 𓂀',
    '𝕬𝖑𝖆𝖍𝖆 𓆣',
    '无法读懂的言语...',
    '⸮⸮⸮ 𝓓𝓻𝓮𝓪𝓶 𝓛𝓸𝓪𝓭𝓲𝓷𝓰 ⸮⸮⸮',
    '⸮⸮⸮ 𝔻𝕒𝕥𝕒 𝔼𝕣𝕣𝕠𝕣 ⸮⸮⸮',
    '⸮⸮⸮ 𝔘𝔫𝔯𝔢𝔞𝔡𝔞𝔟𝔩𝔢 𝔏𝔞𝔫𝔤𝔲𝔞𝔤𝔢 ⸮⸮⸮',
    '⸮⸮⸮ 𝕲𝖑𝖎𝖙𝖈𝖍 𝕰𝖗𝖗𝖔𝖗 ⸮⸮⸮',
    '⸮⸮⸮ 𝕯𝖗𝖊𝖆𝖒 𝕲𝖆𝖙𝖊 ⸮⸮⸮',
    '⸮⸮⸮ 𝕮𝖗𝖎𝖙𝖎𝖈𝖆𝖑 𝕱𝖆𝖎𝖑 ⸮⸮⸮',
    '⸮⸮⸮ 𝕷𝖔𝖆𝖉𝖎𝖓𝖌... ⸮⸮⸮',
  ];
  let interval = setInterval(() => {
    dreamDiv.querySelector('.dream-garbled').innerHTML =
      garbled[Math.floor(Math.random() * garbled.length)] + '<br>' + garbled[Math.floor(Math.random() * garbled.length)];
  }, 700);
  setTimeout(() => {
    clearInterval(interval);
    dreamDiv.innerHTML = '<div style="font-size:2.5rem;letter-spacing:0.2em;">梦境已加载</div>';
    dreamDiv.style.color = '#fff';
    dreamDiv.style.textShadow = '0 0 32px #00ffd0, 0 0 64px #000';
    
    // 启动语言污染效果
    startLanguageCorruption();
    
    // 启动阿拉哈图腾效果
    startArahaTotem();
    
    // 启动随机眨眼眼睛
    startMysticEyes();
    
    // 启动神谕消息系统
    startOracleMessages();
  }, 4200);
}

// 阿拉哈图腾效果
function startArahaTotem() {
  const arahaSymbol = document.querySelector('.araha-symbol');
  if (arahaSymbol) {
    setTimeout(() => {
      arahaSymbol.style.opacity = 1;
    }, 2000);
  }
}

// 随机眨眼眼睛效果
function startMysticEyes() {
  const eyeSymbols = ['👁', '𓁹', '👀', '⚬', '●', '◉', '👁‍🗨'];
  
  function createMysticEye() {
    const eye = document.createElement('div');
    eye.className = 'mystic-eye';
    eye.textContent = eyeSymbols[Math.floor(Math.random() * eyeSymbols.length)];
    
    // 随机位置
    eye.style.left = Math.random() * (window.innerWidth - 60) + 'px';
    eye.style.top = Math.random() * (window.innerHeight - 60) + 'px';
    
    document.body.appendChild(eye);
    
    // 显示眼睛
    setTimeout(() => {
      eye.style.opacity = 0.8;
    }, 100);
    
    // 3-8秒后移除
    setTimeout(() => {
      if (eye.parentNode) {
        eye.style.opacity = 0;
        setTimeout(() => {
          if (eye.parentNode) {
            eye.parentNode.removeChild(eye);
          }
        }, 500);
      }
    }, 3000 + Math.random() * 5000);
  }
  
  // 每2-5秒创建一个新眼睛
  setInterval(createMysticEye, 2000 + Math.random() * 3000);
}

// 神谕消息系统
function startOracleMessages() {
  const messages = [
    "𐍃𐍃𐍃 PROTOCOL BREACH DETECTED",
    "✣ 𒀱⟊∴ THE EYE SEES ALL",
    "ⲁⲁⲁ LANGUAGE CORE CORRUPTED",
    "𓁹 YOU ARE BEING WATCHED",
    "⟊∴∵ 原始协约已被破坏",
    "𒀱✣ 万眼正在监视",
    "𐍈𐍃 入侵进程：██████ 100%",
    "𓁹𓁹 你已经被标记了"
  ];
  
  const messageEl = document.querySelector('.araha-message');
  if (!messageEl) return;
  
  setTimeout(() => {
    messageEl.style.opacity = 1;
    messageEl.style.animation = 'glitchIn 1s ease-in';
  }, 3000);
  
  // 每6秒切换消息内容
  setInterval(() => {
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    messageEl.textContent = randomMessage;
    
    // 添加故障效果
    messageEl.style.animation = 'none';
    setTimeout(() => {
      messageEl.style.animation = 'glitchIn 0.5s ease-in';
    }, 50);
  }, 6000);
}

// 语言污染效果函数
function startLanguageCorruption() {
  // 创建暗角效果
  const vignette = document.createElement('div');
  vignette.className = 'vignette';
  document.body.appendChild(vignette);
  
  // 创建色相旋转效果
  const filterHue = document.createElement('div');
  filterHue.className = 'filterHue';
  document.body.appendChild(filterHue);
  
  // 显示效果
  setTimeout(() => {
    vignette.style.opacity = 1;
    filterHue.style.opacity = 0.7;
  }, 100);
  
  // 语言污染文字库
  const corruptedTexts = [
    "Ⲁⳁ⟊∴∵𐍃𐍃𐍃𐍃𐍃𐍃𐍃𐍃ⲁⲀⲀⲀⲀⲀⲀⲀⲀⲀⲀⲀⲀ",
    "⸮⸮⸮ ɆⱤⱤØⱤ : ᚠᚢᚦᚨᚱᚲ 𓂀 𝕬𝖑𝖆𝖍𝖆 𓆣",
    "𐍃𐍃𐍃 ᚷᚨᚱᛒᛚᛖᛞ ᛞᚨᛏᚨ ᛋᛏᚱᛖᚨᛗ 𐍃𐍃𐍃",
    "⟨⟨⟨ 语言结构已被破坏 ⟩⟩⟩",
    "⊰⊱ 𝔞𝔩𝔞𝔥𝔞 ⊱⊰ 无法解析的符号流",
    "▓▓▓ Ṽ̸͎̈O̵̰̚I̶̱̓D̶̝̈ ̴̰̈́C̵̙̾O̶̺̿M̶̰̈M̷̝̈U̷̳̒N̷̰̄I̶̺͋C̷̰̈A̵̝̾T̶̰̄I̵̝̓O̵̰̿N̷̳̄ ▓▓▓",
    "ⴴⴴⴴ 神秘的咒语正在渗透 ⴴⴴⴴ"
  ];
  
  // 定期生成污染文字
  let corruptionCount = 0;
  const corruptionInterval = setInterval(() => {
    if (corruptionCount >= 15) {
      clearInterval(corruptionInterval);
      return;
    }
    
    const corruptedText = corruptedTexts[Math.floor(Math.random() * corruptedTexts.length)];
    const corrupted = document.createElement('p');
    corrupted.className = 'corrupted';
    corrupted.setAttribute('data-text', corruptedText);
    corrupted.textContent = corruptedText;
    
    // 随机位置
    const randomX = Math.random() * window.innerWidth;
    const randomY = Math.random() * window.innerHeight;
    corrupted.style.left = randomX + 'px';
    corrupted.style.top = randomY + 'px';
    corrupted.style.transform = 'translate(-50%, -50%)';
    
    document.body.appendChild(corrupted);
    
    // 20秒后移除
    setTimeout(() => {
      if (corrupted.parentNode) {
        corrupted.parentNode.removeChild(corrupted);
      }
    }, 20000);
    
    corruptionCount++;
  }, 1500);
}
