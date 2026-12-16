// Dark Mode by DcauazinXD, Claude AI (v1.0.0)
// Starry sky background + dark interface theme for Game Dev Tycoon. F7 toggles the theme, F8 inspects UI elements.
(function () {
	var STORE_KEY = 'DarkMode-DcauazinXD:uiTheme';

	// ---------- util ----------
	function addStyle(id, css) {
		var st = document.createElement('style');
		st.id = id;
		st.textContent = css;
		document.head.appendChild(st);
		return st;
	}

	function toast(text, ms) {
		var t = document.createElement('div');
		t.textContent = text;
		t.style.cssText = 'position:fixed;left:50%;bottom:20px;transform:translateX(-50%);' +
			'background:#000;color:#fff;padding:8px 14px;border-radius:6px;' +
			'font:14px sans-serif;z-index:2147483647;opacity:0.9;';
		(document.body || document.documentElement).appendChild(t);
		setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, ms);
	}

	// ---------- 1) Céu estrelado (fundo atrás do escritório) ----------
	function makeStars() {
		var W = Math.max((window.screen && window.screen.width) || 1920, 1280);
		var H = Math.max((window.screen && window.screen.height) || 1080, 720);
		var c = document.createElement('canvas');
		c.width = W; c.height = H;
		var g = c.getContext('2d');
		var seed = 12345;
		function rnd() { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }
		var count = Math.round(W * H / 5000);
		for (var i = 0; i < count; i++) {
			var x = rnd() * W, y = rnd() * H * 0.92;
			var big = rnd();
			var r = big < 0.08 ? 1.6 : (big < 0.4 ? 1.1 : 0.7);
			g.globalAlpha = 0.35 + rnd() * 0.65;
			g.fillStyle = rnd() < 0.15 ? '#cfe0ff' : '#ffffff';
			g.beginPath();
			g.arc(x, y, r, 0, Math.PI * 2);
			g.fill();
		}
		return c.toDataURL('image/png');
	}

	var starsUrl = '';
	try { starsUrl = makeStars(); } catch (e) { console.log('[Dark Mode] failed to generate stars', e); }

	addStyle('gdt-dark-sky',
		'html, body { background: #0b1020 !important; }\n' +
		'#mainBackground {\n' +
		'  background-color: #05070f !important;\n' +
		'  background-image: ' + (starsUrl ? 'url(' + starsUrl + '), ' : '') +
		'linear-gradient(to bottom, #03050d 0%, #0b1226 60%, #1a2442 100%) !important;\n' +
		'  background-size: cover !important;\n' +
		'  background-position: center !important;\n' +
		'  background-repeat: no-repeat !important;\n' +
		'}\n' +
		// Nota do jogo sobre a imagem da plataforma (Histórico de Jogos / Selecionar Jogo):
		// texto branco com contorno preto, quase opaco, para ler tanto sobre console branco quanto preto.
		// Fica fora do tema da interface, então continua valendo com o F7 desligado.
		'.gameAverageScoreOverview.gameAverageScoreOverview {\n' +
		'  color:#fff !important; opacity:0.95 !important; font-weight:600 !important;\n' +
		'  text-shadow:-2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000,' +
		' 0 -2px 0 #000, 0 2px 0 #000, -2px 0 0 #000, 2px 0 0 #000, 0 0 8px #000 !important;\n' +
		'}\n');

	// ---------- 2) Tema escuro da interface ----------
	// Regra: toda superfície escura recebe fundo E cor de texto juntos, para nunca ficar texto escuro em fundo escuro.
	var TXT = '#e8ebf7', S1 = '#151a2d', S2 = '#1d2440', S3 = '#262e52', BRD = '#3d4a7a';

	var uiCss = [
		// HUD (dinheiro/fãs, vendas)
		'.statusBar, .gameSalesCard { background-color:' + S1 + ' !important; color:' + TXT + ' !important; border-color:' + BRD + ' !important; }',
		'#trendContainer, #gameSalesContainer { color:' + TXT + ' !important; }',
		'#cashLogContainer { background-color:rgba(21,26,45,0.88) !important; color:' + TXT + ' !important; }',

		// Janelas e painéis grandes
		'.windowBorder, .staffInfoPanel, .selectionOverlayContainer, .featureSelectionPanel, .featureStaffAsignPanel,',
		'.closeDialogButton, .closeDialogButtonWin8, .notificationImageContainer, .characterPreviewArrowButton {',
		'  background-color:' + S1 + ' !important; color:' + TXT + ' !important; border-color:' + BRD + ' !important; }',
		'.windowTitle { color:' + TXT + ' !important; border-bottom-color:#6b7bb8 !important; }',
		'.featureSelectionItem, .gameAverageScoreOverview, .boostMultiplier { color:' + TXT + ' !important; }',
		'.ui-tabs, .ui-tabs .ui-tabs-panel, .ui-widget-content { background:none !important; color:' + TXT + ' !important; }',

		// Cartões translúcidos (notificações, projetos, treino, console, equipe)
		'.projectStatusCard, .sidebarNotificationItem, .consoleMainCard, .trainingInnerBorder, .trainingGain {',
		'  background-color:rgba(21,26,45,0.88) !important; color:' + TXT + ' !important; border-color:' + BRD + ' !important; }',
		'.staffItemBorder { background-color:rgba(29,36,64,0.92) !important; color:' + TXT + ' !important; border-color:' + BRD + ' !important; }',

		// Botões claros -> escuros (laranja, verde e vermelho continuam como são)
		'.whiteButton, .loadSaveButton, .hireStaffButtonBase, .boostButton, .contextMenuButton, .characterSexSelectionButton, .gameSizeButton {',
		'  background-image:none !important; background-color:' + S3 + ' !important; color:' + TXT + ' !important; border-color:' + BRD + ' !important; }',
		'.whiteButton:hover, .loadSaveButton:hover, .contextMenuButton:hover, .gameSizeButton:hover, .characterSexSelectionButton:hover { background-color:#323c6a !important; color:#fff !important; }',
		'.boostButton.enabled { background-color:deepskyblue !important; color:#000 !important; }',
		'.windowStepActionButton, .windowStepActionButtonDisabled {',
		'  background-image:none !important; background-color:#24507a !important; color:' + TXT + ' !important; border-color:' + BRD + ' !important; }',
		'.windowStepActionButton:hover { background-color:#2d6399 !important; }',
		'.windowStepActionButtonDisabled { background-color:#2a3050 !important; color:#8a90a8 !important; }',
		'.gameSizeButton.selected, .characterSexSelectionButton.selected { background-color:#c77a00 !important; color:#000 !important; }',

		// Itens selecionáveis (features, mods)
		'.selectableGameFeatureItem, .modsSelectionButton { background-color:' + S3 + ' !important; color:' + TXT + ' !important; border-color:' + BRD + ' !important; }',
		'.selectableGameFeatureItem.selectedFeature, .modsSelectionButton.activeMod { background-color:#1f5f86 !important; color:#fff !important; }',
		'.selectableGameFeatureItem.disabled, .modsSelectionButton.disabled { background-color:rgba(0,0,0,0.4) !important; color:#8a90a8 !important; }',
		'.modsSelectionButton.dependencyWrong { background-color:#8a3a2e !important; color:#fff !important; }',
		'.featureSelectionCategoryHeading { color:#212121 !important; }',
		'.featureProgressContainer, .gameFeatureProgressBackground { background:#2a3050 !important; }',

		// Tabela de mensagens
		'.messagesGrid .cell.odd { background:' + S2 + ' !important; color:' + TXT + ' !important; }',
		'.messagesGrid .cell.even { background:' + S3 + ' !important; border-color:' + S3 + ' !important; color:' + TXT + ' !important; }',

		// Mensagens de erro/aviso
		'.errorMessage.window { background-color:' + S2 + ' !important; color:' + TXT + ' !important; }',

		// Pontinhos da semana (ao lado de A8 M12 S1)
		'.weekProgress { background:' + TXT + ' !important; }',

		// Ícones do menu principal (Criar Novo Jogo..., Criar Engine... etc.) ficam claros
		'body .contextMenuItem .icon path { fill:' + TXT + ' !important; }',
		'body .contextMenuItem .icon.research rect { fill:' + TXT + ' !important; }',
		'body .contextMenuItem .icon.research circle { stroke:' + TXT + ' !important; }',

		// Títulos que eram pretos fixos (nome da plataforma, nome do jogo na tela "está pronto!")
		'.platformButton .platformTitle, .releaseGameNameDisplay { color:' + TXT + ' !important; }',

		// Botões desativados (ex.: "Próximo" em Conceito de jogo) seguem o padrão dos outros
		'.disabledButton:not(.orangeButton):not(.deleteButton):not(.whiteButton):not(.windowStepActionButton):not(.loadSaveButton):not(.mainMenuButton),',
		'.mainMenuButton.disabled, .mainMenuButton.disabled:hover, .mainMenuButton.disabled:active {',
		'  background-image:none !important; background-color:#2a3050 !important; color:#8a90a8 !important; border-color:' + BRD + ' !important; }',

		// Verde/vermelho mais claros para ler sobre fundo escuro
		'.green { color:#5fd16a !important; }',
		'.red, .contract.penalty, .contract.topicNotResearched, .contract.penalty.game { color:#ff6b6b !important; }',

		// Painéis com abas e setas (Equipe, Contratos, Marketing, Histórico...) - biblioteca RoyalSlider.
		// Aqui só cor de texto, setas e ícones. Os FUNDOS são resolvidos pela varredura, que pinta exatamente
		// os elementos que eram brancos no modo claro (assim a forma e o alinhamento ficam iguais ao original).
		'.royalSlider, .royalSlider .rsOverflow, .royalSlider .rsContainer, .royalSlider .rsSlide, .royalSlider .rsContent,',
		'.royalSlider .rsThumbs, .royalSlider .rsThumbsContainer, .royalSlider .rsThumb, .royalSlider .rsTabs, .royalSlider .rsTab, .royalSlider .rsNav { color:' + TXT + ' !important; }',
		'.sliderTabCaption { color:' + TXT + ' !important; }',
		'.royalSlider .rsArrow, .royalSlider .rsArrowIcn, .royalSlider .rsThumbsArrow, .royalSlider .rsThumbsArrowLeft, .royalSlider .rsThumbsArrowRight, .royalSlider .rsThumbsArrowIcn { background-color:transparent !important; }',
		'.royalSlider .rsArrowIcn, .royalSlider .rsThumbsArrowIcn { -webkit-filter:invert(1); filter:invert(1); }',

		// Ícones pretos dos projetos (Projeto Especial, Laboratório de P&D) ficam claros
		'.projectIcon { -webkit-filter:invert(1); filter:invert(1); }',

		// Caixas de confirmação (jQuery UI). Se a caixa já contém uma janela do jogo (ex.: cancelar projeto), ela fica sem moldura
		// própria (gdt-plain); se não contém (ex.: Adquirir licença), a varredura dá a moldura escura (gdt-dlg).
		'.ui-dialog .ui-dialog-titlebar, .ui-dialog .ui-dialog-content { background:none !important; color:' + TXT + ' !important; border-color:' + BRD + ' !important; }',
		'.ui-dialog.gdt-dlg { background-color:' + S1 + ' !important; color:' + TXT + ' !important; border:3px solid ' + BRD + ' !important; }',
		'.ui-dialog.gdt-plain { background:none !important; border:none !important; box-shadow:none !important; }',

		// Classes usadas pela varredura automática (abaixo)
		'.gdt-s1 { background-color:' + S1 + ' !important; color:' + TXT + ' !important; }',
		'.gdt-s2 { background-color:' + S2 + ' !important; color:' + TXT + ' !important; }',
		'.gdt-s3 { background-color:' + S3 + ' !important; color:' + TXT + ' !important; }',
		'.gdt-txt { color:' + TXT + ' !important; }',

		// Barras de rolagem
		'::-webkit-scrollbar-track { background:#1c2340 !important; }',
		'::-webkit-scrollbar-thumb { background:#4a5a9a !important; }'
	].join('\n');

	var uiStyle = null;
	function setUi(on) {
		if (on && !uiStyle) uiStyle = addStyle('gdt-dark-ui', uiCss);
		if (!on && uiStyle) { uiStyle.parentNode.removeChild(uiStyle); uiStyle = null; }
		try { window.localStorage.setItem(STORE_KEY, on ? '1' : '0'); } catch (e) { }
	}

	var uiOn = true;
	try { if (window.localStorage.getItem(STORE_KEY) === '0') uiOn = false; } catch (e) { }
	setUi(uiOn);

	toast('Dark Mode by DcauazinXD loaded. F7 toggles the interface theme.', 5000);

	// ---------- 2b) Varredura automática (rede de segurança) ----------
	// Dentro das janelas do jogo, acha fundos claros que o CSS acima não pegou e os escurece,
	// e clareia texto escuro que ficou sobre fundo escuro. Roda de tempos em tempos só se houver janela aberta.
	var SKIP = { input: 1, textarea: 1, select: 1, option: 1, canvas: 1, img: 1, svg: 1, path: 1, g: 1, rect: 1, circle: 1, use: 1, polygon: 1, line: 1, text: 1 };
	var scanId = 0;

	function rgba(str) {
		var m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s\/]+([\d.]+))?/.exec(str || '');
		if (!m) return null;
		return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
	}

	function skip(el) {
		if (SKIP[el.tagName.toLowerCase()]) return true;
		var cn = typeof el.className === 'string' ? el.className : '';
		return /ui-slider|handle/i.test(cn);
	}

	function hasOwnText(el) {
		for (var n = el.firstChild; n; n = n.nextSibling) {
			if (n.nodeType === 3 && /\S/.test(n.nodeValue)) return true;
		}
		return false;
	}

	function bgOf(el) {
		if (el._gdtScan === scanId) return el._gdtBg;
		var res, c = rgba(window.getComputedStyle(el).backgroundColor);
		if (c && c[3] > 0.6) res = c;
		else if (el.parentElement) res = bgOf(el.parentElement);
		else res = [255, 255, 255, 1];
		el._gdtScan = scanId;
		el._gdtBg = res;
		return res;
	}

	function clearScanClasses(root) {
		var found = root.querySelectorAll('.gdt-s1, .gdt-s2, .gdt-s3, .gdt-txt, .gdt-dlg, .gdt-plain');
		for (var i = 0; i < found.length; i++) {
			found[i].classList.remove('gdt-s1');
			found[i].classList.remove('gdt-s2');
			found[i].classList.remove('gdt-s3');
			found[i].classList.remove('gdt-txt');
			found[i].classList.remove('gdt-dlg');
			found[i].classList.remove('gdt-plain');
		}
	}

	function scanWindow(win) {
		clearScanClasses(win);
		var els = win.getElementsByTagName('*');
		var i, el, cs, c, r;

		// passo 1: fundos claros viram escuros
		for (i = 0; i < els.length; i++) {
			el = els[i];
			if (skip(el)) continue;
			cs = window.getComputedStyle(el);
			if (cs.backgroundImage && cs.backgroundImage !== 'none') continue;
			c = rgba(cs.backgroundColor);
			if (!c || c[3] < 0.35) continue;
			if (c[0] >= 200 && c[1] >= 200 && c[2] >= 200) {
				r = el.getBoundingClientRect();
				if (r.width * r.height < 600) continue;
				// creme exato da janela (opaco) -> mesma cor da janela escura (some, como no modo claro);
				// branco/quase branco (mesmo translúcido) -> painel; cinza -> aba/painel selecionado
				var isWindowCream = c[3] >= 0.9 && Math.abs(c[0] - 255) <= 3 && Math.abs(c[1] - 249) <= 4 && Math.abs(c[2] - 239) <= 5;
				if (isWindowCream) el.classList.add('gdt-s1');
				else el.classList.add(c[0] < 240 ? 'gdt-s3' : 'gdt-s2');
			}
		}

		// passo 2: texto escuro e sem cor própria sobre fundo escuro fica claro
		scanId++;
		for (i = 0; i < els.length; i++) {
			el = els[i];
			if (skip(el) || !hasOwnText(el)) continue;
			c = rgba(window.getComputedStyle(el).color);
			if (!c) continue;
			var mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]);
			if (mx < 110 && (mx - mn) < 45) {
				var bg = bgOf(el);
				if (bg[0] < 110 && bg[1] < 110 && bg[2] < 110) el.classList.add('gdt-txt');
			}
		}
	}

	var lastScan = 0;

	function setClass(el, name, on) {
		if (on) el.classList.add(name); else el.classList.remove(name);
	}

	function scanAll() {
		if (!uiOn || document.hidden) return;
		lastScan = Date.now();
		var wins = document.querySelectorAll('.windowBorder, .ui-dialog');
		for (var w = 0; w < wins.length; w++) {
			var el = wins[w];
			if (el.getClientRects().length === 0) continue;
			try {
				if (el.classList.contains('ui-dialog')) {
					// Só tiramos a moldura da caixa externa quando ELA não é a janela (não tem a classe windowBorder)
					// e existe uma janela interna com moldura própria cobrindo quase a mesma área (ex.: cancelar projeto).
					// Se a caixa externa é a própria janela (Contratos, Histórico, menu...), ela mantém a moldura.
					var plain = false, framed = false;
					if (el.classList.contains('windowBorder')) {
						framed = true; // moldura vem da regra de .windowBorder
					} else {
						var kids = el.querySelectorAll('.windowBorder');
						var wr = el.getBoundingClientRect();
						for (var k = 0; k < kids.length; k++) {
							var ir = kids[k].getBoundingClientRect();
							var bw = parseFloat(window.getComputedStyle(kids[k]).borderTopWidth) || 0;
							if (bw >= 2 && ir.width * ir.height >= 0.7 * wr.width * wr.height) { plain = true; break; }
						}
					}
					setClass(el, 'gdt-plain', plain);
					setClass(el, 'gdt-dlg', !plain && !framed);
					if (plain) continue; // a janela interna é varrida por conta própria
				}
				scanWindow(el);
			} catch (e) { console.log('[Dark Mode] scan error', e); }
		}
	}

	function clearAllScanClasses() { clearScanClasses(document); }

	// Varredura rápida quando uma janela aparece (evita o "flash" branco), com intervalo mínimo entre varreduras.
	var scanTimer = null;
	function scheduleScan() {
		if (scanTimer) return;
		var wait = Math.max(30, 120 - (Date.now() - lastScan));
		scanTimer = setTimeout(function () { scanTimer = null; scanAll(); }, wait);
	}

	function insideWindow(n) {
		for (var p = n; p && p.nodeType === 1; p = p.parentNode) {
			var cl = p.classList;
			if (cl && (cl.contains('windowBorder') || cl.contains('ui-dialog'))) return true;
		}
		return false;
	}

	if (window.MutationObserver) {
		new MutationObserver(function (muts) {
			for (var i = 0; i < muts.length && i < 40; i++) {
				var added = muts[i].addedNodes;
				for (var j = 0; j < added.length; j++) {
					var n = added[j];
					if (n.nodeType !== 1) continue;
					if (insideWindow(n) || (n.querySelector && n.querySelector('.windowBorder, .ui-dialog'))) { scheduleScan(); return; }
				}
			}
		}).observe(document.documentElement, { childList: true, subtree: true });
	}

	setInterval(scanAll, 700);
	document.addEventListener('click', function () {
		setTimeout(scanAll, 60);
		setTimeout(scanAll, 400);
	});

	// ---------- 3) Teclas ----------
	// F7 = liga/desliga o tema da interface (o céu estrelado fica sempre).
	// F8 = diagnóstico do que está embaixo do mouse (para achar elementos que ficaram claros).
	var mouseX = 200, mouseY = 200;
	document.addEventListener('mousemove', function (e) { mouseX = e.clientX; mouseY = e.clientY; });

	function describe(el) {
		var cs = window.getComputedStyle(el);
		var r = el.getBoundingClientRect();
		var cls = (typeof el.className === 'string' && el.className.trim()) ? '.' + el.className.trim().replace(/\s+/g, '.') : '';
		return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + cls +
			' | bg=' + cs.backgroundColor + ' | img=' + (cs.backgroundImage === 'none' ? 'nao' : 'sim') +
			' | cor=' + cs.color + ' | ' + Math.round(r.width) + 'x' + Math.round(r.height);
	}

	function stackAt(x, y) {
		if (document.elementsFromPoint) return Array.prototype.slice.call(document.elementsFromPoint(x, y));
		var out = [], saved = [], el;
		for (var n = 0; n < 30; n++) {
			el = document.elementFromPoint(x, y);
			if (!el || out.indexOf(el) !== -1) break;
			out.push(el);
			saved.push([el, el.style.getPropertyValue('pointer-events'), el.style.getPropertyPriority('pointer-events')]);
			el.style.setProperty('pointer-events', 'none', 'important');
			if (el === document.documentElement) break;
		}
		for (var i = 0; i < saved.length; i++) {
			if (saved[i][1]) saved[i][0].style.setProperty('pointer-events', saved[i][1], saved[i][2]);
			else saved[i][0].style.removeProperty('pointer-events');
		}
		return out;
	}

	function diagnose() {
		var old = document.getElementById('gdt-dark-overlay');
		if (old) { old.parentNode.removeChild(old); return; }
		var lines = ['INSPECTOR at mouse position ' + mouseX + ',' + mouseY + ' (press F8 again to close)', ''];
		var els = stackAt(mouseX, mouseY);
		for (var i = 0; i < els.length; i++) lines.push('  ' + describe(els[i]));
		var box = document.createElement('div');
		box.id = 'gdt-dark-overlay';
		box.textContent = lines.join('\n');
		box.style.cssText = 'position:fixed;right:10px;top:10px;max-width:60%;max-height:90%;overflow:auto;' +
			'background:#000;color:#0f0;font:12px monospace;white-space:pre;padding:10px;' +
			'z-index:2147483647;border:1px solid #0f0;pointer-events:none;';
		(document.body || document.documentElement).appendChild(box);
	}

	document.addEventListener('keydown', function (e) {
		try {
			if (e.keyCode === 118) { // F7
				uiOn = !uiOn;
				setUi(uiOn);
				if (!uiOn) clearAllScanClasses();
				toast('Interface theme: ' + (uiOn ? 'on' : 'off'), 2500);
			} else if (e.keyCode === 119) { // F8
				diagnose();
			}
		} catch (err) { toast('Error: ' + err, 6000); }
	});
})();
