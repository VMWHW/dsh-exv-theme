window.__ModuleLoader__.load({
  id: 'dsh-exv-parallax-bg',
  factory(require) {
    const ASSETS = {
      background: 'data:image/webp;base64,__BACKGROUND__',
      logo: 'data:image/webp;base64,__LOGO__',
      wordmark: 'data:image/webp;base64,__WORDMARK__',
      vv: 'data:image/webp;base64,__VV__',
      chips: 'data:image/webp;base64,__CHIPS__',
      cyberpunk: 'data:image/webp;base64,__CYBERPUNK__',
      starsky: 'data:image/webp;base64,__STARSKY__',
      frankfurt: 'data:image/webp;base64,__FRANKFURT__',
      cityflight: 'data:image/webp;base64,__BG_CITYFLIGHT__',
      cz5: 'data:image/webp;base64,__BG_CZ5__',
      deltaheavy: 'data:image/webp;base64,__BG_DELTAHEAVY__',
      overtheclouds: 'data:image/webp;base64,__BG_OVERTHECLOUDS__',
      planetshine: 'data:image/webp;base64,__BG_PLANETSHINE__',
      solar: 'data:image/webp;base64,__BG_SOLAR__',
      spacex: 'data:image/webp;base64,__BG_SPACEX__',
      spacexr: 'data:image/webp;base64,__BG_SPACEXR__',
      sunofbeach: 'data:image/webp;base64,__BG_SUNOFBEACH__',
      vvScarh: 'data:image/webp;base64,__VV_SCARH__',
      vvHk416: 'data:image/webp;base64,__VV_HK416__',
      vvScarl: 'data:image/webp;base64,__VV_SCARL__',
      vvUmp45: 'data:image/webp;base64,__VV_UMP45__',
      vvVector: 'data:image/webp;base64,__VV_VECTOR__',
      vvAk12: 'data:image/webp;base64,__VV_AK12__',
      vvM200: 'data:image/webp;base64,__VV_M200__',
      vvAk74m: 'data:image/webp;base64,__VV_AK74M__',
    };
    /* 预设缩略图的首次预渲染要用同一份素材：把已经装载好的 data URL 暴露到全局，
       cyan-theme 打开预设页时据此在本机画一次缩略图（不额外占包体积）。 */
    try {
      window.__DSH_EXV_ART__ = ASSETS;
    } catch (error) {
      /* 非浏览器环境 */
    }

    const THEME_CONFIG_KEY = 'dsh-exv-theme.config.v1';
    const THEME_VERSION = 3;
    const LIVE2D_DEFAULTS = {"ar15_4508":{"scale":180,"x":-9,"y":52},"ar15mod_n":{"scale":150,"x":1,"y":59},"hk416_3401_n":{"scale":143,"x":3,"y":45},"hk416_3401_d":{"scale":148,"x":0,"y":33},"hk416_805":{"scale":135,"x":1,"y":37},"hk416mod_n":{"scale":155,"x":2,"y":8},"m4_sopmod_ii_4507_n":{"scale":165,"x":1,"y":53},"m4_sopmod_ii_4507_d":{"scale":114,"x":4,"y":0},"m4_sopmod_iimod":{"scale":135,"x":-1,"y":39},"m4a1mod":{"scale":142,"x":2,"y":49},"ro635_4504":{"scale":139,"x":3,"y":37},"ro635mod":{"scale":146,"x":3,"y":49},"ump45mod_n":{"scale":139,"x":0,"y":40},"vector_1901":{"scale":153,"x":16,"y":60},"vector_6701_n":{"scale":170,"x":5,"y":26}};
    /* 主色（2.5.2）：与 cyan 共用配置字段 theme.accent；画布是逐帧画的，
       所以这里缓存当前主色，颜色字符串按需拼，不在每帧做解析。 */
    const ACCENT_DEFAULT = '#00FFF0';
    const FULLBODY_LIVE2D_DEFAULTS = {ar15_4508:[103,0,1],ar15mod_n:[106,0,3],hk416_3401_n:[112,0,6],hk416_3401_d:[139,0,17],hk416_805:[110,0,5],hk416mod_n:[159,0,-2],m4_sopmod_ii_4507_n:[103,0,1],m4_sopmod_ii_4507_d:[131,0,32],m4_sopmod_iimod:[106,0,3],m4a1mod:[106,0,0],ro635_4504:[116,0,8],ro635mod:[104,0,4],ump45mod_n:[109,0,1],vector_1901:[103,0,3],vector_6701_n:[126,0,-2]};
    const accentHexOf = (cfg) => {
      const value = cfg && cfg.theme && cfg.theme.accent;
      return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value) ? value.toUpperCase() : ACCENT_DEFAULT;
    };
    const SOLID_BG_DEFAULT = '#151517';
    const solidColorOf = (value) => (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value) ? value.toUpperCase() : SOLID_BG_DEFAULT);
    /* 2.9.2：本地素材引用（cyan-theme 把 objectURL 注册表挂在 window 上，这里只读） */
    const LOCAL_ID_RE = /^loc-[a-z0-9]{4,32}$/i;
    const localArtEntry = (id) => {
      if (!id || !LOCAL_ID_RE.test(String(id))) return null;
      const reg = window.__DSH_EXV_LOCAL_ART__;
      const row = reg && reg[id];
      return row && row.url ? row : null;
    };
    let accentHexNow = ACCENT_DEFAULT;
    let accentCacheHex = '';
    let accentCacheRgb = [0, 255, 240];
    const accentRgbNow = () => {
      if (accentCacheHex !== accentHexNow) {
        accentCacheHex = accentHexNow;
        accentCacheRgb = [
          parseInt(accentCacheHex.slice(1, 3), 16),
          parseInt(accentCacheHex.slice(3, 5), 16),
          parseInt(accentCacheHex.slice(5, 7), 16),
        ];
      }
      return accentCacheRgb;
    };
    const accentRgba = (alpha) => {
      const [r, g, b] = accentRgbNow();
      return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
    };
    /* 2.7.1：格子大小没存过时的初值（按界面比例给），调过之后以存的为准 */
    const CELL_SIZE_BY_SCALE = { '1k': 13, '2k': 16, '4k': 21 };
const THEME_DEFAULTS = {
      version: THEME_VERSION,
      theme: { accent: ACCENT_DEFAULT },
      /* 2.7.1：界面比例（1K / 2K / 4K）。启动常量，和主色一样重启生效。 */
      ui: { scale: '2k' },
      background: { preset: 'default', solidColor: SOLID_BG_DEFAULT, brightness: 100, local: { id: '', fit: 'cover', scale: 100, x: 0, y: 0 }, breathing: { enabled: true, amplitude: 12 } },
      rain: {
        enabled: true,
        grid: true,
        gridBrightness: 100,
        gridBreathing: { enabled: true, amplitude: 50 },
        cellSize: 16,
        fps: 30,
        resolution: 1440,
        density: 100,
        lengthMin: 14,
        lengthMax: 32,
        speed: 100,
        effect: 'rain',
        charMode: 'binary',
        meteorAngleMin: 55,
        meteorAngleMax: 75,
        meteorSpeed: 100,
        meteorTrail: 0.9,
        meteorMode: 'net',
        headGlow: 'glow',
        opacity: 100,
        scanMode: '2d',
        scanSpeed: 100,
        scanBrightness: 100,
        breathing: { enabled: true, amplitude: 12 },
      },
      logos: { preset: 'default', enabled: true, size: 150, corner: 'tr', marginX: 36, marginY: 64, breathing: { enabled: true, amplitude: 12 } },
      vv: { mode: 'static', preset: 'vv', live2d: 'ar15_4508', fps: 60, renderScale: 'auto', light: { enabled: true, radius: 50, brightness: 50 }, live2dConfig: {"ar15_4508":{"scale":180,"x":-9,"y":52,"eye":true},"ar15mod_n":{"scale":150,"x":1,"y":59,"eye":true},"hk416_3401_n":{"scale":143,"x":3,"y":45,"eye":true},"hk416_3401_d":{"scale":148,"x":0,"y":33,"eye":true},"hk416_805":{"scale":135,"x":1,"y":37,"eye":true},"hk416mod_n":{"scale":155,"x":2,"y":8,"eye":true},"m4_sopmod_ii_4507_n":{"scale":165,"x":1,"y":53,"eye":false},"m4_sopmod_ii_4507_d":{"scale":114,"x":4,"y":0,"eye":false},"m4_sopmod_iimod":{"scale":135,"x":-1,"y":39,"eye":false},"m4a1mod":{"scale":142,"x":2,"y":49,"eye":true},"ro635_4504":{"scale":139,"x":3,"y":37,"eye":true},"ro635mod":{"scale":146,"x":3,"y":49,"eye":true},"ump45mod_n":{"scale":139,"x":0,"y":40,"eye":true},"vector_1901":{"scale":153,"x":16,"y":60,"eye":true},"vector_6701_n":{"scale":170,"x":5,"y":26,"eye":true}}, staticConfig: { scale: 100, x: 0, y: 0 }, glance: { enabled: true, expression: true }, entrance: true, breathing: { enabled: true, amplitude: 12 } },
      pointer: {
        light: { enabled: true, brightness: 100, radius: 60 },
        ripple: { enabled: true, brightness: 100, radius: 550, mode: '2d', speed: 100 },
        press: { enabled: true, brightness: 100, radius: 108 },
      },
      /* 2.7.1：鼠标视差拆到每一层，强度是百分比（100 = 该层原来的默认位移） */
      parallax: {
        bg: { enabled: true, strength: 100 },
        grid: { enabled: true, strength: 100 },
        logos: { enabled: true, strength: 100 },
        vv: { enabled: true, strength: 100 },
        widget: { enabled: true, strength: 100, breathing: { enabled: true, amplitude: 12 } },
      },
      /* 2.7.1：三小只（输入框旁的工具按钮）：大小、跟随/固定两种模式、固定时的角落与边距 */
      tools: { size: 100, mode: 'follow', corner: 'tr', margin: 10 },
      /* 2.9.1：组件外观。每个组件各存一份，互不影响；和界面比例一样属于本机设置，
         不进预设，在「HUD → 组件样式」里改，即时生效。 */
      widgets: {
        clock: { timeline: true, water: 'minute' },
        status: { timeline: true },
      },
    };
    const THEME_ENUMS = {
      'ui.scale': ['1k', '2k', '4k'],
      'background.preset': ['default', 'chips', 'cyberpunk', 'starsky', 'frankfurt', 'cityflight', 'cz5', 'deltaheavy', 'overtheclouds', 'planetshine', 'solar', 'spacex', 'spacexr', 'sunofbeach', 'darkness', 'solid', 'local'],
      'background.local.fit': ['cover', 'contain', 'fill', 'tile', 'center'],
      /* 2.9.2-gfl：少前素材同池 */
      'logos.preset': ['default', 'mark', 'text', 'exv', 'exv_condensed', 'gfl-kcco', 'gfl-paradeus', 'gfl-gk', 'gfl-sf', 'gfl-saros', 'gfl-reversible', 'gfl-poincare', 'gfl-mirror', 'gfl-polarized', 'gfl-wavetech', 'gfl-isomer', 'gfl-dual', 'gfl-longitudinal', 'gfl-continuum', 'gfl-singularity', 'gfl-zerocharge', 'gfl-slowshock', 'gfl-act-01', 'gfl-act-02', 'gfl-act-03', 'gfl-act-04', 'gfl-act-05', 'gfl-act-06', 'gfl-act-07', 'gfl-act-08', 'gfl-act-09', 'gfl-act-10', 'gfl-act-11', 'gfl-act-12', 'gfl-act-13', 'gfl-act-14', 'gfl-act-15'],
      'logos.corner': ['tr', 'tl', 'br', 'bl'],
      'tools.mode': ['follow', 'fixed'],
      'tools.corner': ['tr', 'tl', 'br', 'bl'],
      'vv.mode': ['none', 'static', 'live2d'],
      'vv.renderScale': ['auto', '1', '1.5', '2'],
      'vv.preset': ['vv', 'scarh', 'hk416', 'scarl', 'ump45', 'vector', 'ak12', 'm200', 'ak74m'],
      'vv.live2d': ["ar15_4508","ar15mod_n","hk416_3401_n","hk416_3401_d","hk416_805","hk416mod_n","m4_sopmod_ii_4507_n","m4_sopmod_ii_4507_d","m4_sopmod_iimod","m4a1mod","ro635_4504","ro635mod","ump45mod_n","vector_1901","vector_6701_n"],
      'rain.scanMode': ['2d', '3d'],
      'rain.effect': ['rain', 'meteor'],
      'rain.meteorMode': ['net', 'volley'],
      'rain.charMode': ['binary', 'zero', 'phosphor'],
      'rain.headGlow': ['glow', 'none', 'streak'],
      'pointer.ripple.mode': ['2d', '3d'],
      /* 2.9.1：组件外观（时钟水位） */
      'widgets.clock.water': ['off', 'minute', 'hour', 'day'],
    };
    const themeClone = (value) => JSON.parse(JSON.stringify(value));
    const themeGroup = (source, name) => (source && typeof source === 'object' && source[name] && typeof source[name] === 'object' ? source[name] : {});
    const themeNumber = (value, min, max, fallback) => {
      const number = Number(value);
      if (!Number.isFinite(number)) return fallback;
      return Math.min(max, Math.max(min, number));
    };
    const themeOneOf = (key, value, fallback) => (THEME_ENUMS[key].indexOf(value) >= 0 ? value : fallback);
    const themeMerge = (base, patch) => {
      if (!patch || typeof patch !== 'object' || Array.isArray(patch)) return patch;
      const out = Object.assign({}, base);
      Object.keys(patch).forEach((key) => {
        const value = patch[key];
        const previous = base ? base[key] : undefined;
        if (value && typeof value === 'object' && !Array.isArray(value) && previous && typeof previous === 'object' && !Array.isArray(previous)) {
          out[key] = themeMerge(previous, value);
        } else {
          out[key] = value;
        }
      });
      return out;
    };
    const themeNormalize = (raw) => {
      const out = themeClone(THEME_DEFAULTS);
      if (!raw || typeof raw !== 'object') return out;
      const legacy = !raw.version || raw.version === 1;
      const amplitude = (value) => {
        const number = Number(value);
        if (!Number.isFinite(number)) return 12;
        return Math.round(legacy ? (number / 100) * 12 : number);
      };
      const breathing = (value) => {
        const source = value && typeof value === 'object' ? value : {};
        return {
          enabled: source.enabled !== false,
          amplitude: Math.round(themeNumber(amplitude(source.amplitude), 0, 24, 12)),
        };
      };
      const background = themeGroup(raw, 'background');
      out.background.preset = themeOneOf('background.preset', background.preset, out.background.preset);
      /* 2.9.2：本地壁纸（只存 id + 对齐方式，图本体在浏览器本地库里） */
      const bgLocal = themeGroup(background, 'local');
      const bgLocalId = String(bgLocal.id == null ? '' : bgLocal.id);
      out.background.local = {
        id: /^loc-[a-z0-9]{4,32}$/i.test(bgLocalId) ? bgLocalId : '',
        fit: themeOneOf('background.local.fit', bgLocal.fit, 'cover'),
        /* 「居中」模式下的大小与位置（scale 是相对原图的百分比） */
        scale: Math.round(themeNumber(bgLocal.scale, 10, 300, 100)),
        x: Math.round(themeNumber(bgLocal.x, -100, 100, 0)),
        y: Math.round(themeNumber(bgLocal.y, -100, 100, 0)),
      };
      if (out.background.preset === 'local' && !out.background.local.id) out.background.preset = 'default';
      out.background.breathing = breathing(background.breathing);
      out.background.solidColor = solidColorOf(background.solidColor);
      /* 2.7.1：背景亮度只做压暗（100 = 原样，0 = 全黑），遮罩层由 parallax 自己画 */
      out.background.brightness = Math.round(themeNumber(background.brightness, 0, 100, 100));
      const themeCfg = themeGroup(raw, 'theme');
      out.theme.accent = accentHexOf({ theme: themeCfg });
      /* 2.7.1：界面比例 */
      const uiCfg = themeGroup(raw, 'ui');
      out.ui.scale = themeOneOf('ui.scale', uiCfg.scale, '2k');
      const rain = themeGroup(raw, 'rain');
      out.rain.enabled = rain.enabled !== false;
      out.rain.grid = rain.grid !== false;
      out.rain.gridBrightness = Math.round(themeNumber(rain.gridBrightness, 0, 200, 100));
      /* 2.7.1：格子大小独立于界面比例（界面比例只管间距）。
         没存过这一项时，按界面比例给个初值：1K 13 / 2K 16 / 4K 21，调过之后就以存的为准。 */
      out.rain.cellSize = Math.round(themeNumber(rain.cellSize, 8, 24, CELL_SIZE_BY_SCALE[out.ui.scale] || 16));
      const rainFps = Number(rain.fps);
      out.rain.fps = [30, 60, 90, 120].includes(rainFps) ? rainFps : 60;
      const rainResolution = Number(rain.resolution);
      out.rain.resolution = [720, 1080, 1440, 2160].includes(rainResolution) ? rainResolution : 1440;
      out.rain.density = Math.round(themeNumber(rain.density, 25, 200, 100));
      /* 2.7.1：长度是区间，速度回到单值（旧的区间写法读它较大的那一端）。 */
      const legacySpeed = Number(rain.speed);
      const legacySpeedMax = Number(rain.speedMax);
      const speedRaw = Number.isFinite(legacySpeed)
        ? legacySpeed
        : (Number.isFinite(legacySpeedMax) ? legacySpeedMax : 100);
      out.rain.speed = Math.round(themeNumber(speedRaw, 25, 200, 100));
      const lengthLo = Math.round(themeNumber(rain.lengthMin, 2, 60, 14));
      const lengthHi = Math.round(themeNumber(rain.lengthMax, 2, 60, 32));
      out.rain.lengthMin = Math.min(lengthLo, lengthHi);
      out.rain.lengthMax = Math.max(lengthLo, lengthHi);
      out.rain.charMode = themeOneOf('rain.charMode', rain.charMode, out.rain.charMode);
      /* 2.7.1：头部光晕三档（无光 / 发光 / 强光拉丝）+ 代码雨整层不透明度 */
      out.rain.headGlow = themeOneOf('rain.headGlow', rain.headGlow, 'glow');
      /* 2.7.1：背景特效类型 + 流星雨参数（入射角、速度、网格尾迹、渐隐高度、火力网/集束） */
      out.rain.effect = themeOneOf('rain.effect', rain.effect, 'rain');
      const meteorAngleLo = Math.round(themeNumber(rain.meteorAngleMin, 15, 90, 55));
      const meteorAngleHi = Math.round(themeNumber(rain.meteorAngleMax, 15, 90, 75));
      out.rain.meteorAngleMin = Math.min(meteorAngleLo, meteorAngleHi);
      out.rain.meteorAngleMax = Math.max(meteorAngleLo, meteorAngleHi);
      /* 2.7.1：速度是单值（旧的区间写法读它较大的那一端） */
      const legacyMeteorSpeed = Number(rain.meteorSpeed);
      const legacyMeteorMax = Number(rain.meteorSpeedMax);
      const meteorSpeedRaw = Number.isFinite(legacyMeteorSpeed)
        ? legacyMeteorSpeed
        : (Number.isFinite(legacyMeteorMax) ? legacyMeteorMax : 100);
      out.rain.meteorSpeed = Math.round(themeNumber(meteorSpeedRaw, 25, 300, 100));
      out.rain.meteorTrail = Math.round(themeNumber(rain.meteorTrail, 0, 4, 0.9) * 10) / 10;
      out.rain.meteorMode = themeOneOf('rain.meteorMode', rain.meteorMode, 'net');
      out.rain.opacity = Math.round(themeNumber(rain.opacity, 0, 100, 100));
      out.rain.scanMode = themeOneOf('rain.scanMode', rain.scanMode, out.rain.scanMode);
      out.rain.scanSpeed = Math.round(themeNumber(rain.scanSpeed, 25, 200, 100));
      /* 2.7.1：扫描波有了自己的亮度（100 = 原样）；以前它借用「涟漪亮度」 */
      out.rain.scanBrightness = Math.round(themeNumber(rain.scanBrightness, 0, 200, 100));
      const gridBreathing = rain.gridBreathing && typeof rain.gridBreathing === 'object' ? rain.gridBreathing : {};
      out.rain.gridBreathing = {
        enabled: gridBreathing.enabled !== false,
        /* 2.7.1：字段名与其它呼吸统一成 amplitude（旧配置的 strength 照读） */
        amplitude: Math.round(themeNumber(
          gridBreathing.amplitude !== undefined ? gridBreathing.amplitude : gridBreathing.strength,
          0, 100, 50,
        )),
      };
      out.rain.breathing = breathing(rain.breathing);
      const logos = themeGroup(raw, 'logos');
      /* 2.9.2：本地 LOGO 用 'local:loc-xxxx' 引用，不走枚举 */
      const logoPresetRaw = String(logos.preset == null ? '' : logos.preset);
      out.logos.preset = /^local:loc-[a-z0-9]{4,32}$/i.test(logoPresetRaw)
        ? logoPresetRaw
        : themeOneOf('logos.preset', logos.preset, out.logos.preset);
      out.logos.enabled = logos.enabled !== false;
      const size = Number(logos.size);
      const scale = Number(logos.scale);
      if (Number.isFinite(size)) {
        out.logos.size = Math.round(themeNumber(size, 75, 225, 150));
      } else if (Number.isFinite(scale)) {
        out.logos.size = Math.round(themeNumber(legacy ? (scale <= 3 ? scale : scale / 100) * 150 : scale, 75, 225, 150));
      }
      out.logos.breathing = breathing(logos.breathing);
      /* 2.7.1：LOGO 改成四角吸附（田字格），默认右上角，和原来的位置一致 */
      out.logos.corner = themeOneOf('logos.corner', logos.corner, 'tr');
      /* 2.9.2：距吸附边的边距（px），四角决定参考边 */
      out.logos.marginX = Math.round(themeNumber(logos.marginX, 0, 600, 36));
      out.logos.marginY = Math.round(themeNumber(logos.marginY, 0, 600, 64));
      const vv = themeGroup(raw, 'vv');
      out.vv.mode = themeOneOf('vv.mode', vv.mode, out.vv.mode);
      /* 2.9.2：本地静态主人物同样用 'local:loc-xxxx' 引用 */
      const vvPresetRaw = String(vv.preset == null ? '' : vv.preset);
      out.vv.preset = /^local:loc-[a-z0-9]{4,32}$/i.test(vvPresetRaw)
        ? vvPresetRaw
        : themeOneOf('vv.preset', vv.preset, out.vv.preset);
      out.vv.live2d = themeOneOf('vv.live2d', vv.live2d, out.vv.live2d);
      const vvFps = Number(vv.fps);
      out.vv.fps = [30, 60, 90, 120].includes(vvFps) ? vvFps : 60;
      /* 2.7.1：Live2D 渲染倍率（auto = 跟屏幕 DPR，最高 2×）。Pixi renderer 只在创建时定分辨率，改档要重启。 */
      const renderScale = String(vv.renderScale === undefined ? 'auto' : vv.renderScale);
      out.vv.renderScale = ['auto', '1', '1.5', '2'].includes(renderScale) ? renderScale : 'auto';
      const live2dConfig = vv.live2dConfig && typeof vv.live2dConfig === 'object' ? vv.live2dConfig : {};
      out.vv.live2dConfig = {};
      for (const id of ["ar15_4508","ar15mod_n","hk416_3401_n","hk416_3401_d","hk416_805","hk416mod_n","m4_sopmod_ii_4507_n","m4_sopmod_ii_4507_d","m4_sopmod_iimod","m4a1mod","ro635_4504","ro635mod","ump45mod_n","vector_1901","vector_6701_n"]) {
        const def = LIVE2D_DEFAULTS[id] || { scale: 100, x: 0, y: 0 };
        const fullBodyDefault = FULLBODY_LIVE2D_DEFAULTS[id];
        const item = live2dConfig[id] && typeof live2dConfig[id] === 'object' ? live2dConfig[id] : {};
        const normalized = {
          scale: Math.round(themeNumber(item.scale, Math.max(0, def.scale - 100), def.scale + 100, def.scale)),
          x: Math.round(themeNumber(item.x, def.x - 50, def.x + 50, def.x)),
          y: Math.round(themeNumber(item.y, def.y - 80, def.y + 80, def.y)),
          eye: item.eye !== false,
        };
        /* 2.5.2：之前被改成「全身默认」的条目回退成 2.5.1 的默认（幂等；自己调过的保留） */
        if (fullBodyDefault && normalized.scale === fullBodyDefault[0] && normalized.x === fullBodyDefault[1] && normalized.y === fullBodyDefault[2]) {
          normalized.scale = def.scale;
          normalized.x = def.x;
          normalized.y = def.y;
        }
        out.vv.live2dConfig[id] = normalized;
      }
      const vvStatic = vv.staticConfig && typeof vv.staticConfig === 'object' ? vv.staticConfig : {};
      out.vv.staticConfig = {
        scale: Math.round(themeNumber(vvStatic.scale, 50, 200, 100)),
        x: Math.round(themeNumber(vvStatic.x, -50, 50, 0)),
        y: Math.round(themeNumber(vvStatic.y, -80, 80, 0)),
      };
      const vvLight = vv.light && typeof vv.light === 'object' ? vv.light : {};
      /* 2.7.1：三个照明统一成 { enabled, brightness, radius }。
         人物照明旧字段 range / strength 照读，数值语义不变（range=px 半径，strength=亮度乘数）。 */
      out.vv.light = {
        enabled: vvLight.enabled !== false,
        radius: Math.round(themeNumber(vvLight.radius !== undefined ? vvLight.radius : vvLight.range, 0, 100, 50)),
        brightness: Math.round(themeNumber(vvLight.brightness !== undefined ? vvLight.brightness : vvLight.strength, 0, 200, 50)),
      };
      const vvGlance = vv.glance && typeof vv.glance === 'object' ? vv.glance : {};
      out.vv.glance = {
        enabled: vvGlance.enabled !== false,
        expression: vvGlance.expression !== false,
      };
      /* 2.7.1：入场动画（login motion）开关 */
      out.vv.entrance = vv.entrance !== false;
      out.vv.breathing = breathing(vv.breathing);
      const pointer = themeGroup(raw, 'pointer');
      const effect = (value, baseRadius) => {
        if (typeof value === 'boolean') return { enabled: value, brightness: 100, radius: baseRadius };
        const source = value && typeof value === 'object' ? value : {};
        const radius = Number(source.radius);
        const nextRadius = Number.isFinite(radius) && legacy ? (radius / 100) * baseRadius : themeNumber(radius, 0, baseRadius * 2, baseRadius);
        return {
          enabled: source.enabled !== false,
          brightness: Math.round(themeNumber(source.brightness, 0, 200, 100)),
          radius: Math.round(themeNumber(nextRadius, 0, baseRadius * 2, baseRadius)),
        };
      };
      out.pointer.light = effect(pointer.light, 60);
      out.pointer.ripple = effect(pointer.ripple, 550);
      const rippleStyle = pointer.ripple && typeof pointer.ripple === 'object' ? pointer.ripple : {};
      /* 旧的“极简”现在就是 2D；旧的 2D（光带版）已移除 */
      const rippleMode = rippleStyle.mode === 'minimal' ? '2d' : rippleStyle.mode;
      out.pointer.ripple.mode = themeOneOf('pointer.ripple.mode', rippleMode, '2d');
      out.pointer.ripple.speed = Math.round(themeNumber(rippleStyle.speed, 25, 200, 100));
      const press = pointer.press && typeof pointer.press === 'object' ? pointer.press : {};
      const legacyPress = raw.version < 3 && Number(press.strength) === 200;
      /* 2.7.1：拖拽照明也有了自己的范围（以前是「光标半径 × 1.8」算出来的），
         强度改名 brightness（数值语义不变：0–200，100 = 原样）。 */
      out.pointer.press = {
        enabled: press.enabled !== false,
        brightness: legacyPress
          ? 100
          : Math.round(themeNumber(press.brightness !== undefined ? press.brightness : press.strength, 0, 200, 100)),
        radius: Math.round(themeNumber(press.radius, 40, 600, 108)),
      };
      /* 2.7.1：每层一份「鼠标视差」开关 + 强度（百分比，100 = 该层的原始位移）
         2.8.1：组件层和 LOGO 层同一套数值（基准 18px、0–200%），位移量一致 */
      const parallax = themeGroup(raw, 'parallax');
      const parallaxLayer = (name, withBreathing) => {
        const source = parallax[name] && typeof parallax[name] === 'object' ? parallax[name] : {};
        const layer = {
          enabled: source.enabled !== false,
          strength: Math.round(themeNumber(source.strength, 0, 200, 100)),
        };
        /* 3.0：只有组件层多一份位移呼吸；老配置 / 老预设没有这个键时按「开、12」补上 */
        if (withBreathing) layer.breathing = breathing(source.breathing);
        return layer;
      };
      out.parallax = {
        bg: parallaxLayer('bg'),
        grid: parallaxLayer('grid'),
        logos: parallaxLayer('logos'),
        vv: parallaxLayer('vv'),
        widget: parallaxLayer('widget', true),
      };
      /* 2.7.1：三小只：大小 60–160%，跟随输入框或固定到某个角落（边距是基准值，按窗口短边百分比换算） */
      const tools = themeGroup(raw, 'tools');
      out.tools = {
        size: Math.round(themeNumber(tools.size, 60, 160, 100)),
        mode: themeOneOf('tools.mode', tools.mode, 'follow'),
        corner: themeOneOf('tools.corner', tools.corner, 'tr'),
        margin: Math.round(themeNumber(tools.margin, 0, 100, 10)),
      };
      const motion = themeGroup(raw, 'motion');
      if (motion.breathing === false) {        out.background.breathing.enabled = false;
        out.rain.breathing.enabled = false;
        out.logos.breathing.enabled = false;
        out.vv.breathing.enabled = false;
      }
      /* 2.9.1：组件外观，每个组件一份（时间轴 / 时钟水位）。
         开发期的旧写法照读：clock.{water,timeline} 和全局 widgets.timeline 都兜住。 */
      const widgetsCfg = themeGroup(raw, 'widgets');
      const legacyClockCfg = themeGroup(raw, 'clock');
      const accentWater = themeOneOf('widgets.clock.water',
        themeGroup(widgetsCfg, 'clock').water !== undefined
          ? themeGroup(widgetsCfg, 'clock').water
          : (legacyClockCfg.water !== undefined ? legacyClockCfg.water : widgetsCfg.clockWater),
        THEME_DEFAULTS.widgets.clock.water);
      const globalTimeline = widgetsCfg.timeline;
      const pickTimeline = (own, legacy) => {
        const value = own !== undefined ? own : (legacy !== undefined ? legacy : globalTimeline);
        return value !== false;
      };
      out.widgets = {
        clock: {
          timeline: pickTimeline(themeGroup(widgetsCfg, 'clock').timeline, legacyClockCfg.timeline),
          water: accentWater,
        },
        status: {
          timeline: pickTimeline(themeGroup(widgetsCfg, 'status').timeline, undefined),
        },
      };
      return out;
    };
    const themeCreateStore = () => {
      let current = themeNormalize(null);
      try {
        const saved = window.localStorage.getItem(THEME_CONFIG_KEY);
        if (saved) current = themeNormalize(JSON.parse(saved));
      } catch (error) { /* 配置损坏时回落默认 */ }
      let saveTimer = 0;
      let saveDirty = false;
      const listeners = new Set();
      const snapshot = () => themeClone(current);
      /* 第48棒（「更换预设后重启有概率掉特效」排查）：patch 原来是 120ms 防抖后才写 localStorage，
         若使用者点完应用/保存就立刻重启，定时器来不及跑，最后一次配置（含特效开关）就丢了。
         现在保留 120ms 防抖，但记 saveDirty；pagehide / beforeunload / 页面隐藏时同步 flush 落盘，
         存储对象也暴露 flush() 供显式调用。两份内嵌 store（cyan / parallax）同步改。 */
      const persist = () => {
        try {
          window.clearTimeout(saveTimer);
          saveTimer = 0;
          if (!saveDirty) return;
          window.localStorage.setItem(THEME_CONFIG_KEY, JSON.stringify(current));
          saveDirty = false;
        } catch (error) { /* ignore */ }
      };
      try {
        if (typeof window.addEventListener === 'function') {
          window.addEventListener('pagehide', persist);
          window.addEventListener('beforeunload', persist);
        }
        if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
          document.addEventListener('visibilitychange', () => {
            try { if (document.visibilityState === 'hidden') persist(); } catch (error) { /* ignore */ }
          });
        }
      } catch (error) { /* ignore */ }
      const emit = () => {
        const next = snapshot();
        listeners.forEach((listener) => {
          try { listener(next); } catch (error) { /* 单个订阅失败不影响其他 */ }
        });
        try { window.dispatchEvent(new CustomEvent('dsh-exv:config', { detail: next })); } catch (error) { /* ignore */ }
      };
      return {
        version: THEME_VERSION,
        defaults: themeClone(THEME_DEFAULTS),
        get: snapshot,
        flush: persist,
        patch(partial) {
          const source = partial && typeof partial === 'object' ? partial : {};
          current = themeNormalize(themeMerge(current, source));
          try {
            window.clearTimeout(saveTimer);
            saveDirty = true;
            saveTimer = window.setTimeout(persist, 120);
          } catch (error) { saveDirty = true; }
          emit();
          return snapshot();
        },
        reset() {
          current = themeNormalize(null);
          saveDirty = false;
          try { window.clearTimeout(saveTimer); saveTimer = 0; window.localStorage.setItem(THEME_CONFIG_KEY, JSON.stringify(current)); } catch (error) { /* ignore */ }
          emit();
          return snapshot();
        },
        subscribe(listener) {
          if (typeof listener !== 'function') return () => {};
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
      };
    };
    window.__DSH_EXV__ = window.__DSH_EXV__ || themeCreateStore();

    const BACKGROUND_PRESETS = {
      default: {
        image: `url("${ASSETS.background}")`,
        size: 'cover',
      },
      chips: {
        image: `url("${ASSETS.chips}")`,
        size: 'cover',
      },
      cyberpunk: {
        image: `url("${ASSETS.cyberpunk}")`,
        size: 'cover',
      },
      starsky: {
        image: `url("${ASSETS.starsky}")`,
        size: 'cover',
      },
      frankfurt: {
        image: `url("${ASSETS.frankfurt}")`,
        size: 'cover',
      },
      cityflight: {
        image: `url("${ASSETS.cityflight}")`,
        size: 'cover',
      },
      cz5: {
        image: `url("${ASSETS.cz5}")`,
        size: 'cover',
      },
      deltaheavy: {
        image: `url("${ASSETS.deltaheavy}")`,
        size: 'cover',
      },
      overtheclouds: {
        image: `url("${ASSETS.overtheclouds}")`,
        size: 'cover',
      },
      planetshine: {
        image: `url("${ASSETS.planetshine}")`,
        size: 'cover',
      },
      solar: {
        image: `url("${ASSETS.solar}")`,
        size: 'cover',
      },
      spacex: {
        image: `url("${ASSETS.spacex}")`,
        size: 'cover',
      },
      spacexr: {
        image: `url("${ASSETS.spacexr}")`,
        size: 'cover',
      },
      sunofbeach: {
        image: `url("${ASSETS.sunofbeach}")`,
        size: 'cover',
      },
      /* 纯黑：不贴图，露出 #dsh-parallax 自己的黑底 */
      darkness: {
        image: 'none',
        size: 'cover',
      },
      /* 2.6.0：自定义纯色，颜色来自 background.solidColor（backgroundColor 在 applyConfig 里写） */
      solid: {
        image: 'none',
        size: 'cover',
      },
    };

    const VV_PRESETS = {
      vv: ASSETS.vv,
      scarh: ASSETS.vvScarh,
      hk416: ASSETS.vvHk416,
      scarl: ASSETS.vvScarl,
      ump45: ASSETS.vvUmp45,
      vector: ASSETS.vvVector,
      ak12: ASSETS.vvAk12,
      m200: ASSETS.vvM200,
      ak74m: ASSETS.vvAk74m,
    };

        const LIVE2D_ASSETS = __LIVE2D_ASSETS__;

    const BREATH_GROUP = { bg: 'background', rain: 'rain', logos: 'logos', vv: 'vv' };

    /* 2.7.1：界面比例（1K / 2K / 4K）。和主色一样是启动常量——保存后要完全重开 DSH。
       文字大小一律不动，只缩放几何：格阵间距、背景网格点阵、（本体侧）面板默认尺寸。 */
    const UI_SCALES = { '1k': 0.75, '2k': 1, '4k': 1.35 };
    const uiScaleOf = (cfg) => {
      const key = cfg && cfg.ui && cfg.ui.scale;
      return UI_SCALES[key] || 1;
    };
    /* 2.7.1：格阵几何。格子大小（rain.cellSize，8–24px）与界面比例互不绑定：
       界面比例只决定间距（22px × 系数），间距至少要给格子留 2px 间隙。
       画布渲染分辨率（rain.resolution）完全不参与这里——它只管清晰度。 */
    const GRID_MIN_GAP = 2;
    const GRID_BASE_STEP = 22;
    const gridGeometryOf = (cfg, scaleOverride) => {
      const scale = Number.isFinite(scaleOverride) && scaleOverride > 0
        ? scaleOverride
        : uiScaleOf(cfg);
      const rawCell = Number(cfg && cfg.rain ? cfg.rain.cellSize : 16);
      const cell = Number.isFinite(rawCell) ? Math.max(8, Math.min(24, rawCell)) : 16;
      const step = Math.max(cell + GRID_MIN_GAP, GRID_BASE_STEP * scale);
      const gap = step - cell;
      /* 描边按格子大小走（16px 对应 1.5px），最小 1px */
      const edge = Math.max(1, cell * 0.09375);
      return { cell, gap, step, ox: gap, edge };
    };

    /* 背景网格的点阵是 CSS 里的 SVG data URL，颜色写死在 URL 里、吃不到 CSS 变量，
       所以按当前主色重新拼这条规则；2.6.2 起网格跟随主题色，2.7.1 起按格子几何缩放。 */
    let gridGeomNow = { cell: 16, gap: 6, step: 22, ox: 6, edge: 1.5 };
    const gridRule = (hex, geom) => {
      const g = geom && Number.isFinite(geom.step) ? geom : { cell: 16, gap: 6, step: 22, ox: 6, edge: 1.5 };
      const num = (value) => String(Math.round(value * 1000) / 1000);
      const step = g.step;
      const dot = g.cell - g.edge;
      const offX = g.ox + g.edge / 2;
      const offY = g.edge / 2;
      const edge = g.edge;
      return '#dsh-parallax .pl-grid { position: absolute; inset: 0; background-image: url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27'
        + num(step) + '%27%20height=%27' + num(step) + '%27%3E%3Crect%20x=%27' + num(offX) + '%27%20y=%27' + num(offY)
        + '%27%20width=%27' + num(dot) + '%27%20height=%27' + num(dot) + '%27%20fill=%27none%27%20stroke=%27%23'
        + String(hex || ACCENT_DEFAULT).replace('#', '').toLowerCase()
        + '%27%20stroke-opacity=%270.18%27%20stroke-width=%27' + num(edge) + '%27/%3E%3C/svg%3E"); background-size: '
        + num(step) + 'px ' + num(step) + 'px; transition: opacity .16s ease; }';
    };
    const syncGridAccent = (geom) => {
      if (geom) gridGeomNow = geom;
      try {
        const st = document.querySelector('style[data-dsh-parallax]');
        if (!st) return;
        st.textContent = st.textContent.replace(/#dsh-parallax \.pl-grid \{[^}]*\}/, gridRule(accentHexNow, gridGeomNow));
      } catch (error) { /* ignore */ }
    };
    const css = [
      'html, body { background: transparent !important; }',
      '#root { position: relative; z-index: 1; background: transparent !important; }',
      'body {',
      '  --dsw-alias-bg-base: transparent !important;',
      '  --dsw-specific-sidebar-fill: rgba(0, 0, 0, 0.28) !important;',
      '}',
      '#dsh-parallax { position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; background: #000; }',
      '#dsh-parallax .pl { position: absolute; inset: -5%; will-change: transform; }',
      '#dsh-parallax .pl[data-layer="logos"], #dsh-parallax .pl[data-layer="vv"] { inset: 0; }',
      '#dsh-parallax .pl-bg { position: absolute; inset: 0; background-repeat: no-repeat; background-size: cover; background-position: center; transform: scale(1.06); }',
      /* 2.7.1：背景亮度只压暗 —— 一层纯黑遮罩，盖在本体背景与增强包背景之上、格阵之下 */
      '#dsh-parallax .pl-bg-dim { position: absolute; inset: 0; background: #000; opacity: 0; pointer-events: none; transition: opacity .12s linear; }',
      gridRule(ACCENT_DEFAULT),
      '#dsh-parallax .pl-grid-layer, #dsh-parallax .pl-rain-layer { position: absolute; inset: 0; }',
      '#dsh-parallax .pl-grid-layer canvas, #dsh-parallax .pl-rain-layer canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }',
      '#dsh-parallax .pl-logos { position: absolute; top: var(--pl-logo-y, 64px); right: var(--pl-logo-x, 36px); bottom: auto; left: auto; display: flex; flex-direction: column; align-items: flex-end; gap: 8px; transform-origin: top right; }',
      /* 2.7.1：四角吸附（默认右上角 = 原来的位置）；2.9.2：边距走 --pl-logo-x / --pl-logo-y，四角决定参考边 */
      '#dsh-parallax .pl-logos[data-corner="tl"] { top: var(--pl-logo-y, 64px); bottom: auto; left: var(--pl-logo-x, 36px); right: auto; align-items: flex-start; transform-origin: top left; }',
      '#dsh-parallax .pl-logos[data-corner="br"] { top: auto; bottom: var(--pl-logo-y, 64px); left: auto; right: var(--pl-logo-x, 36px); align-items: flex-end; transform-origin: bottom right; }',
      '#dsh-parallax .pl-logos[data-corner="bl"] { top: auto; bottom: var(--pl-logo-y, 64px); left: var(--pl-logo-x, 36px); right: auto; align-items: flex-start; transform-origin: bottom left; }',
      /* 2.6.2：logo 层抬到暗角层（z-index 9）之上，右上角标志不再被暗角压暗 */
      '#dsh-parallax .pl[data-layer="logos"] { z-index: 10; }',
  /* 第57棒：宿主 0.4.0-rc.1 插件管理页有固定页头工具条（稳定标记 data-plugin-bar），右上装饰 LOGO 会压住「刷新 / 添加插件」；
     只在插件页隐藏 LOGO 层，离开页面选择器即失效、LOGO 原样恢复，不改宿主按钮也不动用户 LOGO 配置。 */
  'body:has([data-plugin-bar]) #dsh-parallax .pl[data-layer="logos"] { opacity: 0 !important; visibility: hidden !important; }',
      '#dsh-parallax .pl-logo { display: block; opacity: 1; color: var(--dsh-accent); filter: drop-shadow(0 0 10px rgba(var(--dsh-accent-rgb, 0,255,240), 0.35)); }',
      '#dsh-parallax .pl-logo > svg { display: block; width: 100%; height: 100%; }',
      /* 2.9.2-gfl：原色位图不挂主题色泛光；蒙版标和 <img> 都铺满容器 */
      '#dsh-parallax .pl-logo.pl-logo-raster { filter: none; }',
      '#dsh-parallax .pl-logo > img, #dsh-parallax .pl-logo > div { display: block; width: 100%; height: 100%; object-fit: contain; }',
      '#dsh-parallax .pl-vv-wrap { position: absolute; inset: 0; display: flex; align-items: flex-end; justify-content: center; }',
      '#dsh-parallax .pl-vv { height: calc(94vh * var(--vv-scale, 1)); width: auto; max-width: none; object-fit: contain; opacity: 1; transform-origin: bottom center; transform: translate(calc(var(--vv-x, 0) * 1vw), calc(6vh + var(--vv-y, 0) * 1vh)); filter: drop-shadow(0 0 34px rgba(var(--dsh-accent-rgb, 0,255,240), 0.16)); }',
      '#dsh-parallax .pl-live2d { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 2; pointer-events: none; }',
      '#dsh-parallax .pl-press-glow { position: fixed; z-index: 60; left: -999px; top: -999px; width: 280px; height: 280px; margin: -140px 0 0 -140px; border-radius: 50%; pointer-events: none; opacity: 0; background: radial-gradient(circle, rgba(var(--dsh-accent-rgb, 0,255,240), 0.42) 0%, rgba(var(--dsh-accent-rgb, 0,255,240), 0.16) 34%, rgba(var(--dsh-accent-rgb, 0,255,240), 0.05) 58%, transparent 72%); filter: blur(6px); mix-blend-mode: screen; transition: opacity .12s ease; }',
    ].join('\n');

    /**
     * Falling square "code rain". Each string drops head-first; the head is a
     * solid opaque square, the body mixes solid and hollow squares at random
     * opacity, and the trailing squares fade out.
     */
    function startRain(canvas, gridCanvas, getConfig, getCharacter) {
      /* 2.5.0：拆成两层。canvas = 代码雨层（字符/余晖），gridCanvas = 背景网格层
         （点阵上的点亮、涟漪、扫描波、光照）。两层共用同一套几何常量与画布尺寸，
         且挂在同一个视差壳里，所以视差、呼吸、缩放之后仍然逐格重合。 */
      const rainContext = canvas.getContext('2d');
      const gridContext = gridCanvas.getContext('2d');
      if (!rainContext || !gridContext) return { dispose: () => {}, setEnabled: () => {} };
      let context = rainContext;
      /* 2.7.1：格阵几何拆成三件事，互不绑定——
         · 格子大小 rain.cellSize（8–24px，独立滑条，即时生效）
         · 间距 step = max(格子 + 2px, 22px × 界面比例)；界面比例只决定这个间距
         · 格子分辨率 rain.resolution（画布 backing 尺寸，只管清晰度，谁都不跟）
         两层画布共用同一份几何，所以点亮格子、涟漪、扫描波、人物光仍然逐格对齐。 */
      let GRID_SCALE = uiScaleOf(getConfig ? getConfig() : null);
      let CELL = 16;
      let GAP = 6;
      let STEP = CELL + GAP;
      let OX = 6;
      let CELL_EDGE = 1.5;
      let CELL_HALF = CELL_EDGE / 2;
      let CELL_SIDE = CELL - CELL_EDGE * 2;
      const applyGeometry = (cfg) => {
        const geom = gridGeometryOf(cfg || (getConfig ? getConfig() : null), GRID_SCALE);
        CELL = geom.cell;
        GAP = geom.gap;
        STEP = geom.step;
        OX = geom.ox;
        CELL_EDGE = geom.edge;
        CELL_HALF = CELL_EDGE / 2;
        CELL_SIDE = CELL - CELL_EDGE * 2;
      };
      applyGeometry();
      /* 颜色字符串按 8-bit 透明度预生成：每帧上千次 paint() 不再制造垃圾 */
      const PAINT_STEPS = 256;
      let paintTable = [];
      let paintHex = '';
      const buildPaint = () => {
        if (paintHex === accentHexNow) return paintTable;
        paintHex = accentHexNow;
        paintTable = [];
        for (let index = 0; index <= PAINT_STEPS; index += 1) {
          paintTable.push(accentRgba((index / PAINT_STEPS).toFixed(3)));
        }
        return paintTable;
      };
      const paint = (alpha) => buildPaint()[Math.max(0, Math.min(PAINT_STEPS, Math.round(alpha * PAINT_STEPS)))];
      const headPaint = () => 'rgba(255, 255, 255, 1)';
      /* 不读取 prefers-reduced-motion：本主题的动效就是它的全部内容，
         而且 Windows 关闭“显示动画”或远程会话下这个偏好会变成 reduce，
         会让背景直接停住（用户明确要求动画优先）。 */

      let width = 0;
      let height = 0;
      let deviceRatio = 1;
      let strings = [];
      let lastCharMode = null;
      let raf = 0;
      let last = 0;
      let resizeTimer = 0;
      let enabled = true;
      let active = true;
      let resolution = 0;
      let lastFrame = 0;
      const waves = [];
      const pointer = { x: -10000, y: -10000 };
      let pressing = false;
      /* 2.2：composer 思考时的外侧网格照明。cyan-theme 用 dsh-exv-thinking 事件同步，
         另外每 600ms 兜底读一次 data-dsh-thinking 并缓存 composer 矩形。 */
      let composerThinking = false;
      let composerThinkingAt = 0;
      let composerRect = null;
      let composerProbeAt = 0;
      const onThinking = (event) => {
        const next = Boolean(event && event.detail && event.detail.thinking);
        if (next === composerThinking) return;
        composerThinking = next;
        composerThinkingAt = performance.now();
        composerRect = null;
      };
      window.addEventListener('dsh-exv-thinking', onThinking);

      const config = () => (getConfig ? getConfig() : null) || {};
      const pointerConfig = () => config().pointer || {};
      const rainOn = () => (config().rain || {}).enabled !== false;
      const gridOn = () => (config().rain || {}).grid !== false;
      /* 量坐标统一走可见的那块画布：网格层关掉时指针坐标也没人用，
         但网格层开着时用它，才能把视差位移算进去。 */
      const measure = () => {
        const surface = gridCanvas.clientWidth ? gridCanvas : canvas;
        return surface.getBoundingClientRect();
      };

      /* 2.7.1：长度区间只决定新生成的雨丝（已经落下来的保持原长，靠自然换代换掉）；
         速度区间是「每串一个稳定随机位 p」，每帧按 p 在 [min,max] 之间插值，
         所以拖滑条时所有雨丝当场变速，快慢差别也保留。 */
      const clampNumber = (value, min, max, fallback) => {
        const number = Number(value);
        if (!Number.isFinite(number)) return fallback;
        return Math.round(Math.min(max, Math.max(min, number)));
      };
      const spawn = (initial) => {
        const rainCfg = config().rain || {};
        const lengthLo = clampNumber(rainCfg.lengthMin, 2, 60, 14);
        const lengthHi = clampNumber(rainCfg.lengthMax, 2, 60, 32);
        const lengthSpan = Math.max(0, Math.max(lengthLo, lengthHi) - Math.min(lengthLo, lengthHi));
        const len = Math.max(2, Math.min(lengthLo, lengthHi) + Math.floor(Math.random() * (lengthSpan + 1)));
        const squares = [];
        for (let index = 0; index < len; index += 1) {
          const fade = len > 1 ? index / (len - 1) : 0;
          const alpha = index === 0 ? 1 : 1 - fade * 0.95;
          squares.push({ alpha, hollow: index === 0 ? false : Math.random() < 0.5 });
        }
        const y = Math.round((initial ? Math.random() * height : -Math.random() * height * 0.3 - len * STEP) / STEP) * STEP;
        return {
          x: Math.floor(Math.random() * Math.max(1, Math.floor(width / STEP))) * STEP + OX,
          y,
          speed: 90 + Math.random() * 160,
          remainder: 0,
          len,
          squares,
          /* 2.3.1 荧光屏模式：每串的余晖长度随机，亮度也略有差别 */
          trailSeconds: 0.6 + Math.random() * 1.9,
          phosphorAlpha: 0.62 + Math.random() * 0.24,
          stampRow: Math.round(y / STEP),
        };
      };

      /** Draw a hollow cell outline at a grid position. */
      const strokeCell = (col, row, alpha) => {
        if (alpha <= 0.01) return;
        const x = OX + col * STEP;
        const y = row * STEP;
        if (x < -STEP || x > width + STEP || y < -STEP || y > height + STEP) return;
        context.strokeStyle = paint(alpha);
        context.lineWidth = CELL_EDGE;
        context.strokeRect(x + CELL_HALF, y + CELL_HALF, CELL - CELL_EDGE, CELL - CELL_EDGE);
      };

      /* 批量描边：同一帧里所有“点亮的格子”按亮度分档，每档只 stroke 一次。
         逐格 strokeRect（每格都换 strokeStyle + 单独 stroke）在角色光/雨点光
         这种上千格的场景里非常慢，是掉帧的主因之一。 */
      const LIGHT_BUCKETS = 12;
      const lightBuckets = [];
      for (let index = 0; index < LIGHT_BUCKETS; index += 1) lightBuckets.push([]);
      const queueCell = (col, row, alpha) => {
        if (alpha <= 0.012) return;
        const x = OX + col * STEP;
        const y = row * STEP;
        if (x < -STEP || x > width + STEP || y < -STEP || y > height + STEP) return;
        const level = Math.min(LIGHT_BUCKETS - 1, Math.floor(alpha * LIGHT_BUCKETS));
        lightBuckets[level].push(x, y);
      };
      const flushLightCells = () => {
        context.lineWidth = CELL_EDGE;
        for (let level = 0; level < LIGHT_BUCKETS; level += 1) {
          const cells = lightBuckets[level];
          if (cells.length === 0) continue;
          context.beginPath();
          for (let index = 0; index < cells.length; index += 2) {
            context.rect(cells[index] + CELL_HALF, cells[index + 1] + CELL_HALF, CELL - CELL_EDGE, CELL - CELL_EDGE);
          }
          context.strokeStyle = paint(((level + 0.5) / LIGHT_BUCKETS) * 0.95);
          context.stroke();
          cells.length = 0;
        }
      };

      /* 雨点头部光晕：预渲染一次，之后每帧只 drawImage，替代昂贵的 shadowBlur */
      let headGlowCanvas = null;
      const headGlowSprite = () => {
        if (headGlowCanvas) return headGlowCanvas;
        const size = 96;
        const surface = document.createElement('canvas');
        surface.width = size;
        surface.height = size;
        const glowContext = surface.getContext('2d');
        const gradient = glowContext.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.10, 'rgba(226, 255, 252, 0.85)');
        gradient.addColorStop(0.34, accentRgba(0.26));
        gradient.addColorStop(0.66, accentRgba(0.07));
        gradient.addColorStop(1, accentRgba(0));
        glowContext.fillStyle = gradient;
        glowContext.fillRect(0, 0, size, size);
        headGlowCanvas = surface;
        return surface;
      };

      /** Light the hollow outlines around a point, fading with distance. */
      const strokeHalo = (centerX, centerY, radius, peak) => {
        const minCol = Math.floor((centerX - radius) / STEP);
        const maxCol = Math.ceil((centerX + radius) / STEP);
        const minRow = Math.floor((centerY - radius) / STEP);
        const maxRow = Math.ceil((centerY + radius) / STEP);
        for (let col = minCol; col <= maxCol; col += 1) {
          for (let row = minRow; row <= maxRow; row += 1) {
            const cx = OX + col * STEP + CELL / 2;
            const cy = row * STEP + CELL / 2;
            const distance = Math.hypot(cx - centerX, cy - centerY);
            if (distance > radius) continue;
            queueCell(col, row, peak * (1 - distance / radius));
          }
        }
      };

      const drawPointerLight = () => {
        const light = pointerConfig().light;
        if (light && light.enabled === false) return;
        const brightness = light ? light.brightness / 100 : 1;
        const radius = light ? light.radius : 60;
        strokeHalo(pointer.x, pointer.y, radius, 0.34 * brightness);
      };

      /* Left button held: a wider, brighter halo plus lit grid cells around
         the cursor. This is deliberately stronger than the passive cursor
         light and works in any mode, desktop included. */
      const drawPointerPressLight = () => {
        if (!pressing) return;
        const pointerState = pointerConfig();
        const press = pointerState.press;
        if (!press || press.enabled === false) return;
        /* 2.7.1：拖拽照明有了自己的范围（旧配置没有这个字段时按 108 兜底，
           等于原来「光标半径 60 × 1.8」的观感） */
        const radius = Math.max(40, Math.min(600, Number(press.radius) || 108));
        const strength = Math.max(0, Math.min(200, Number(press.brightness) || 0)) / 100;
        strokeHalo(pointer.x, pointer.y, radius * 1.05, Math.min(0.8, 0.42 * strength));
        const minCol = Math.floor((pointer.x - radius) / STEP);
        const maxCol = Math.ceil((pointer.x + radius) / STEP);
        const minRow = Math.floor((pointer.y - radius) / STEP);
        const maxRow = Math.ceil((pointer.y + radius) / STEP);
        for (let col = minCol; col <= maxCol; col += 1) {
          for (let row = minRow; row <= maxRow; row += 1) {
            const cx = OX + col * STEP + CELL / 2;
            const cy = row * STEP + CELL / 2;
            const distance = Math.hypot(cx - pointer.x, cy - pointer.y);
            if (distance > radius) continue;
            queueCell(col, row, Math.min(1, (1 - distance / radius) * 0.95 * strength));
          }
        }
      };

      /* ---- 扫描波 / 点击涟漪 ------------------------------------------
         点击涟漪：只保留网格响应（和 2.0 一致）。
         扫描波：一条"锋面亮线 + 柔和径向渐变光环"的光带，光带扫过的方格各自
         记下时间戳，之后按线性亮度衰减——余辉只存在于方格上，背景和雨丝完全
         不受影响。光带宽度、扫过速度、可点亮的格子数都按当前视口换算，
         小窗 / 1080p / 4K 的观感一致，也不会有格子被上限截断的斑块。 */
      const TAU = Math.PI * 2;
      const CELL_TRAIL_SECONDS = 2.4;  /* 单格余辉保留时长（秒，线性衰减；调短可减负） */
      const CELL_FADE_BUCKETS = 72;    /* 按亮度分档批量描边；档位够细才没有阶梯 */
      const LIT_CELL_HARD_CAP = 24000; /* 超大屏下的内存/绘制硬上限 */

      /* 光带本体：一个径向渐变光环负责泛光，两道圆弧负责清晰的锋面。
         之前用 7 层同心描边叠亮度，层数少时能看出同心台阶；渐变是连续的。
         渐变直接画在主画布上（离屏放大在软件光栅下反而更慢）。 */
      const strokeBeam = (centerX, centerY, radius, intensity, maxGlow) => {
        if (radius <= 0 || intensity <= 0.004) return;
        const alpha = Math.min(1, intensity);
        /* 光带宽度跟着视口走：小窗窄一点，4K 宽一点；点击涟漪可以用 maxGlow 收窄 */
        const scale = Math.max(0.7, Math.min(2.2, Math.hypot(width, height) / 2400));
        const glow = Number.isFinite(maxGlow) ? Math.min(180 * scale, maxGlow) : 180 * scale;
        const inner = Math.max(0, radius - glow);
        const outer = Math.max(radius + glow, inner + 1);
        /* 亮度剖面以 radius 为中心、向两侧对称衰减；写成连续 stop，
           峰位按 radius 实际落在渐变里的比例换算，起步阶段也不会偏成一圈光斑。 */
        const peak = (radius - inner) / (outer - inner);
        const profile = [
          [-1, 0], [-0.68, 0.012], [-0.44, 0.05], [-0.24, 0.15],
          [-0.10, 0.40], [0, 0.86],
          [0.10, 0.40], [0.24, 0.15], [0.44, 0.05], [0.68, 0.012], [1, 0],
        ];
        const stops = [];
        for (const [offset, value] of profile) {
          const at = peak + offset * 0.5;
          if (at < 0 || at > 1) continue;
          stops.push([at, value]);
        }
        if (stops.length === 0 || stops[0][0] > 0) stops.unshift([0, 0]);
        if (stops[stops.length - 1][0] < 1) stops.push([1, 0]);
        const gradient = context.createRadialGradient(centerX, centerY, inner, centerX, centerY, outer);
        for (const [at, value] of stops) gradient.addColorStop(at, paint(value * alpha));
        context.fillStyle = gradient;
        /* 只填光带本身那一圈：整盘填充在 4K 上等于每帧刷满全屏，太贵 */
        context.beginPath();
        context.arc(centerX, centerY, outer, 0, TAU, false);
        if (inner > 0.5) context.arc(centerX, centerY, inner, 0, TAU, true);
        context.fill('evenodd');
        context.beginPath();
        context.arc(centerX, centerY, radius, 0, TAU);
        context.lineWidth = 2.4 * scale;
        context.strokeStyle = paint(0.42 * alpha);
        context.stroke();
        context.beginPath();
        context.arc(centerX, centerY, radius, 0, TAU);
        context.lineWidth = 1.1 * scale;
        context.strokeStyle = `rgba(242, 255, 253, ${alpha})`;
        context.stroke();
      };

      /* 被扫过的方格：key = "col:row" -> { x, y, t, a } */
      const litCells = new Map();

      const stampCells = (wave, radius, strength, now) => {
        if (strength <= 0.01) return;
        /* 每个波可以有自己的余辉/下沉时长与 2D/3D 风格：点击涟漪和全屏扫描互不干扰 */
        const trail = Number.isFinite(wave.trailSeconds) ? wave.trailSeconds : CELL_TRAIL_SECONDS;
        const sink = Number.isFinite(wave.sinkSeconds) ? wave.sinkSeconds : SCAN3D_SINK_SECONDS;
        const threeD = Boolean(wave.threeD);
        const inner = Math.max(0, radius - STEP * 0.9);
        const outer = radius + STEP * 0.9;
        const outer2 = outer * outer;
        const inner2 = inner * inner;
        /* 只点亮画布内的格子：屏幕外的余辉没人看，却会让每帧的遍历量翻几倍 */
        const maxColIndex = Math.floor((width - CELL) / STEP);
        const maxRowIndex = Math.floor((height - CELL) / STEP);
        const minCol = Math.max(0, Math.floor((wave.x - outer) / STEP));
        const maxCol = Math.min(maxColIndex, Math.ceil((wave.x + outer) / STEP));
        /* 上限跟着格网大小走：4K 有约 1.7 万格，固定 9000 会让余辉被截断成斑块 */
        const cellCount = (maxColIndex + 1) * (maxRowIndex + 1);
        const cap = Math.min(LIT_CELL_HARD_CAP, Math.max(512, cellCount));
        const half = CELL / 2;
        const touch = (col, row) => {
          if (col < 0 || row < 0 || col > maxColIndex || row > maxRowIndex) return;
          const key = col + ':' + row;
          const cell = litCells.get(key);
          if (cell) {
            cell.t = now;
            cell.trail = trail;
            cell.sink = sink;
            cell.threeD = threeD;
            if (strength > cell.a) cell.a = strength;
          } else if (litCells.size < cap) {
            litCells.set(key, { x: OX + col * STEP, y: row * STEP, t: now, a: strength, trail, sink, threeD });
          }
        };
        /* 只遍历圆环内的格子：按列解出上下两段行区间，
           避免在外接正方形里逐格算距离（4K 下那是每帧七万次）。 */
        for (let col = minCol; col <= maxCol; col += 1) {
          const cx = OX + col * STEP + half;
          const dx = cx - wave.x;
          const dx2 = dx * dx;
          if (dx2 > outer2) continue;
          const dyOuter = Math.sqrt(outer2 - dx2);
          const dyInner = dx2 < inner2 ? Math.sqrt(inner2 - dx2) : 0;
          const topMin = Math.ceil((wave.y + dyInner - half) / STEP);
          const topMax = Math.floor((wave.y + dyOuter - half) / STEP);
          for (let row = topMin; row <= topMax; row += 1) touch(col, row);
          const bottomMin = Math.ceil((wave.y - dyOuter - half) / STEP);
          const bottomMax = Math.floor((wave.y - dyInner - half) / STEP);
          for (let row = bottomMin; row <= bottomMax; row += 1) touch(col, row);
        }
      };

      /* 按亮度分档批量画：每档只设一次 fillStyle，几千个方格也只有几十次状态切换。
         空心方格用 4 条实心边拼成：“上/下通长、左/右让开两角”，四条边互不重叠，
         几何上等价于 1.5px 逐格描边，边框位置、格子间隙和余辉亮度都保持一致。
         不用 stroke 的原因：canvas 的小矩形描边要走路径细分，2K 满屏余辉（约 3800
         格）实测 rAF p90 40ms；fillRect 走矩形快速路径，同样格数 p90 13.4ms。 */
      const waveBuckets = [];
      for (let level = 0; level < CELL_FADE_BUCKETS; level += 1) waveBuckets.push([]);
      /* 3D 扫描：整片方格当水面看，波峰把当前一圈格子“抬”起来（放大、变亮），
         波过去之后再慢慢沉回原位；这个模式没有核心光束，只有余晖的亮度衰减。
         每格在 stamp 时记下所属波形的风格与余辉/下沉时长，所以点击涟漪和全屏
         扫描可以各自使用不同速度、同时存在。 */
      const SCAN3D_LIFT = 0.34;          /* 波峰处额外放大的比例 */
      const SCAN3D_SINK_SECONDS = 0.85;  /* 从波峰沉回原位的时长（秒） */
      const SCAN3D_CREST_ALPHA = 0.55;   /* 波峰相对余晖的额外亮度占比 */
      /* 点击 3D：扩散距离减半、余辉继续缩短、下沉也随小半径收紧，
         这样一次点击的存活格少、衰减快，可以同时存在很多个涟漪。 */
      const CLICK3D_TRAIL_SECONDS = 0.8; /* 点击 3D 的余辉时长（100% 速度） */
      const CLICK3D_SINK_SECONDS = 0.55; /* 点击 3D 的下沉时长（100% 速度） */
      const CLICK3D_RADIUS_FACTOR = 0.5; /* 3D 涟漪扩散距离 = 涟漪范围的一半 */
      const drawLitCells = (now) => {
        if (litCells.size === 0) return;
        for (const [key, cell] of litCells) {
          const age = (now - cell.t) / 1000;
          const trail = cell.trail || CELL_TRAIL_SECONDS;
          if (age >= trail) {
            litCells.delete(key);
            continue;
          }
          /* 线性衰减：亮度随时间均匀下降，不再先陡后缓 */
          const fade = 1 - age / trail;
          let alpha = cell.a * fade;
          if (alpha <= 0.012) continue;
          if (cell.threeD) {
            const sink = cell.sink || SCAN3D_SINK_SECONDS;
            const settle = 1 - Math.min(1, age / sink);
            /* 波峰处最亮，沉下去后只剩逐渐衰减的余晖 */
            cell.swell = settle;
            alpha *= (1 - SCAN3D_CREST_ALPHA) + SCAN3D_CREST_ALPHA * cell.swell;
          }
          const level = Math.min(CELL_FADE_BUCKETS - 1, Math.floor(alpha * CELL_FADE_BUCKETS));
          waveBuckets[level].push(cell);
        }
        for (let level = 0; level < CELL_FADE_BUCKETS; level += 1) {
          const cells = waveBuckets[level];
          if (cells.length === 0) continue;
          context.fillStyle = paint(((level + 0.5) / CELL_FADE_BUCKETS) * 0.95);
          for (const cell of cells) {
            if (cell.threeD) {
              /* 以格子中心放大：波峰处格子变大、线宽也跟着变粗、间隙收窄，
                 像水面鼓起来（线宽随高度一起放大，透视上更连贯） */
              const grow = SCAN3D_LIFT * cell.swell;
              const size = CELL + CELL * grow;
              const edge = CELL_EDGE * (1 + grow);
              const inset = (size - CELL) / 2;
              const x = cell.x - inset;
              const y = cell.y - inset;
              context.fillRect(x, y, size, edge);
              context.fillRect(x, y + size - edge, size, edge);
              context.fillRect(x, y + edge, edge, size - edge * 2);
              context.fillRect(x + size - edge, y + edge, edge, size - edge * 2);
            } else {
              /* 逐格画边：方格之间保留空隙，这是背景网格的原有观感 */
              context.fillRect(cell.x, cell.y, CELL, CELL_EDGE);
              context.fillRect(cell.x, cell.y + CELL - CELL_EDGE, CELL, CELL_EDGE);
              context.fillRect(cell.x, cell.y + CELL_EDGE, CELL_EDGE, CELL_SIDE);
              context.fillRect(cell.x + CELL - CELL_EDGE, cell.y + CELL_EDGE, CELL_EDGE, CELL_SIDE);
            }
          }
          cells.length = 0;
        }
      };

      const drawWaves = (now) => {
        const themeConfig = config();
        const pointerState = themeConfig.pointer || {};
        const ripple = pointerState.ripple;
        const rippleOn = !ripple || ripple.enabled !== false;
        if (!rippleOn) {
          for (let index = waves.length - 1; index >= 0; index -= 1) {
            if (waves[index].kind !== 'scan' || waves[index].click) waves.splice(index, 1);
          }
        }
        const brightness = ripple ? ripple.brightness / 100 : 1;
        /* 2.7.1：扫描波用自己那档亮度（不再借涟漪亮度）；100 = 原样 */
        const scanBrightnessRaw = Number(themeConfig.rain && themeConfig.rain.scanBrightness);
        const scanBrightness = Math.max(0, Math.min(200, Number.isFinite(scanBrightnessRaw) ? scanBrightnessRaw : 100)) / 100;
        const clickMaxRadius = ripple ? ripple.radius : 550;
        const rawClickSpeed = Number(ripple && ripple.speed);
        const clickSpeedScale = Math.max(0.25, Math.min(2, (Number.isFinite(rawClickSpeed) ? rawClickSpeed : 100) / 100));
        for (let index = waves.length - 1; index >= 0; index -= 1) {
          const wave = waves[index];
          const scan = wave.kind === 'scan';
          if (!scan && !rippleOn) {
            waves.splice(index, 1);
            continue;
          }
          const speed = Number(wave.speed) || (scan ? 320 : 560 * clickSpeedScale);
          const age = (now - wave.born) / 1000;
          let radius = age * speed;
          if (scan) {
            /* 掉帧时不让光带一下子跳出去：每帧最多前进 50ms 的距离，
               追上时间目标之前看起来是连续滑过去的；长时间不可见后恢复时
               直接把落后量截到 250ms，避免光带慢慢爬。 */
            const target = radius;
            if (wave.displayRadius === undefined) {
              wave.displayRadius = target;
            } else {
              const lagLimit = speed * 0.25;
              wave.displayRadius = Math.min(
                target,
                Math.max(wave.displayRadius + speed * 0.05, target - lagLimit),
              );
            }
            radius = wave.displayRadius;
            /* 全屏扫描用画布对角线；点击涟漪用设置里的“涟漪范围” */
            const maxRadius = Number.isFinite(wave.maxRadius) ? wave.maxRadius : Math.hypot(width, height) + STEP * 2;
            if (maxRadius <= 0 || radius > maxRadius) {
              waves.splice(index, 1);
              continue;
            }
            /* 起步 0.25s 淡入，收尾 16% 半径淡出，避免光带头尾硬切 */
            const fadeIn = Math.min(1, age / 0.25);
            const fadeOut = Math.max(0, Math.min(1, (maxRadius - radius) / (maxRadius * 0.16)));
            /* 点击 3D 的“最高亮度”也随扩散距离一起衰减：越接近边缘，连波峰都很暗，
               看起来像自然散开；全屏扫描波保持原来的亮度。 */
            const edgeFade = wave.click ? Math.max(0, 1 - radius / maxRadius) : 1;
            const strength = 0.95 * Math.min(fadeIn, fadeOut) * (wave.click ? brightness : scanBrightness) * edgeFade;
            /* 光带扫过的方格单独记时间，之后各自衰减 */
            stampCells(wave, radius, strength, now);
            if (!wave.threeD) strokeBeam(wave.x, wave.y, radius, strength, wave.beamGlow);
            continue;
          }

          /* 2D 点击涟漪：只画当前这一圈网格，不做余辉 */
          const attenuation = 1 - radius / clickMaxRadius;
          if (attenuation <= 0) {
            waves.splice(index, 1);
            continue;
          }
          const inner = Math.max(0, radius - STEP * 0.9);
          const outer = radius + STEP * 0.9;
          const minCol = Math.floor((wave.x - outer) / STEP);
          const maxCol = Math.ceil((wave.x + outer) / STEP);
          const minRow = Math.floor((wave.y - outer) / STEP);
          const maxRow = Math.ceil((wave.y + outer) / STEP);
          for (let col = minCol; col <= maxCol; col += 1) {
            for (let row = minRow; row <= maxRow; row += 1) {
              const cx = OX + col * STEP + CELL / 2;
              const cy = row * STEP + CELL / 2;
              const distance = Math.hypot(cx - wave.x, cy - wave.y);
              if (distance < inner || distance > outer) continue;
              strokeCell(col, row, 0.85 * attenuation * brightness);
            }
          }
        }
        drawLitCells(now);
      };

      /* One-shot startup scan: same grid ring as a click ripple, but it runs
         from the tool cluster to the whole viewport with no distance fade. */
      window.__dshScanWave = (x, y) => {
        if (!gridOn()) return;
        const w = width || window.innerWidth;
        const h = height || window.innerHeight;
        const diagonal = Math.hypot(w, h);
        /* 点击按钮启动扫描波时，这次按下已经生成了一圈涟漪；
           扫描波从同一处起跑会把两层盖在一起，所以只把这次按下的涟漪撤掉，
           扫描波开始后用户再点仍然是正常的点击涟漪。 */
        const startedAt = performance.now();
        for (let index = waves.length - 1; index >= 0; index -= 1) {
          const wave = waves[index];
          if (wave.click && startedAt - wave.born < 700) waves.splice(index, 1);
        }
        const rainConfig = config().rain || {};
        const rawSpeed = Number(rainConfig.scanSpeed);
        const speedScale = Math.max(0.25, Math.min(2, (Number.isFinite(rawSpeed) ? rawSpeed : 100) / 100));
        waves.push({
          kind: 'scan',
          x: Number.isFinite(x) ? x : w / 2,
          y: Number.isFinite(y) ? y : h / 2,
          born: performance.now(),
          /* 按对角线换算速度：100% 时约 7 秒扫完整个屏幕；扫描速度滑条按比例缩放 */
          speed: Math.max(150, diagonal / 7) * speedScale,
          threeD: rainConfig.scanMode === '3d',
          /* 余辉/下沉按速度反比缩放，保证不同速度下波形空间宽度一致 */
          trailSeconds: CELL_TRAIL_SECONDS / speedScale,
          sinkSeconds: SCAN3D_SINK_SECONDS / speedScale,
        });
      };

      const drawWidgetLight = () => {
        const rects = window.__dshWidgetRects;
        if (!Array.isArray(rects) || rects.length === 0) return;
        const bounds = measure();
        const motion = window.__dshWidgetMotion || { x: 0, y: 0 };
        const range = 14;
        for (const source of rects) {
          if (!source || !Number.isFinite(source.x) || !Number.isFinite(source.y)) continue;
          const rect = { x: source.x + motion.x - bounds.left, y: source.y + motion.y - bounds.top };
          const w = Number.isFinite(source.w) ? source.w : 0;
          const h = Number.isFinite(source.h) ? source.h : 0;
          const minCol = Math.floor((rect.x - range) / STEP);
          const maxCol = Math.ceil((rect.x + w + range) / STEP);
          const minRow = Math.floor((rect.y - range) / STEP);
          const maxRow = Math.ceil((rect.y + h + range) / STEP);
          for (let col = minCol; col <= maxCol; col += 1) {
            for (let row = minRow; row <= maxRow; row += 1) {
              const cx = OX + col * STEP + CELL / 2;
              const cy = row * STEP + CELL / 2;
              const insideX = cx >= rect.x && cx <= rect.x + w;
              const insideY = cy >= rect.y && cy <= rect.y + h;
              let distance;
              if (insideX && insideY) {
                distance = Math.min(cx - rect.x, rect.x + w - cx, cy - rect.y, rect.y + h - cy);
              } else {
                const dx = insideX ? 0 : Math.min(Math.abs(cx - rect.x), Math.abs(cx - (rect.x + w)));
                const dy = insideY ? 0 : Math.min(Math.abs(cy - rect.y), Math.abs(cy - (rect.y + h)));
                distance = Math.hypot(dx, dy);
              }
              if (distance > range) continue;
              queueCell(col, row, 0.8 * (1 - distance / range));
            }
          }
        }
      };

      /* Character silhouette halo: sample a blurred alpha mask of the active
         VV image and light the grid cells around it. */
      let charMask = null;
      const characterMask = (maskBlur) => {
        const img = getCharacter ? getCharacter() : null;
        if (!img || !img.complete || !img.naturalWidth) return null;
        if (charMask && charMask.src === img.src && charMask.blur === maskBlur) return charMask;
        const maskWidth = 320;
        const maskHeight = Math.max(1, Math.round(maskWidth * img.naturalHeight / img.naturalWidth));
        const maskCanvas = document.createElement('canvas');
        maskCanvas.width = maskWidth;
        maskCanvas.height = maskHeight;
        const maskContext = maskCanvas.getContext('2d', { willReadFrequently: true });
        if (!maskContext) return null;
        maskContext.clearRect(0, 0, maskWidth, maskHeight);
        try {
          maskContext.filter = `blur(${maskBlur}px)`;
          maskContext.drawImage(img, 0, 0, maskWidth, maskHeight);
          maskContext.filter = 'none';
          charMask = {
            src: img.src,
            blur: maskBlur,
            width: maskWidth,
            height: maskHeight,
            data: maskContext.getImageData(0, 0, maskWidth, maskHeight).data,
          };
        } catch (error) {
          charMask = null;
        }
        return charMask;
      };

      /* 角色光晕是静态的：按 (遮罩, 图片位置, 画布尺寸, 强度) 生成一次分档
         Path2D，之后每帧只 stroke；不再每帧逐像素重算 + 逐格 strokeRect。 */
      let charLightCache = null;
      const drawCharacterLight = () => {
        const img = getCharacter ? getCharacter() : null;
        if (!img || !img.complete || !img.naturalWidth) return;
        const cfg = getConfig ? getConfig() : null;
        if (cfg && cfg.vv && cfg.vv.mode === 'live2d') return;
        const light = cfg && cfg.vv && cfg.vv.light ? cfg.vv.light : {};
        if (light.enabled === false) return;
        const range = Math.max(0, Math.min(100, Number(light.radius) || 0));
        const strength = Math.max(0, Math.min(200, Number(light.brightness) || 0)) / 100;
        if (range <= 0 || strength <= 0) return;
        const maskBlur = Math.max(6, Math.min(40, Math.round((range * 0.14) / 4) * 4));
        const mask = characterMask(maskBlur);
        if (!mask) return;
        const rect = img.getBoundingClientRect();
        if (rect.width < 2 || rect.height < 2) return;
        if (typeof Path2D === 'undefined') return;
        const bounds = measure();
        const signature = [
          mask.src, mask.blur,
          Math.round(rect.left), Math.round(rect.top), Math.round(rect.width), Math.round(rect.height),
          Math.round(bounds.left), Math.round(bounds.top),
          width, height, Math.round(strength * 100), range,
        ].join('|');
        if (!charLightCache || charLightCache.signature !== signature) {
          const paths = [];
          for (let level = 0; level < LIGHT_BUCKETS; level += 1) paths.push(null);
          const minCol = Math.floor((rect.left - range - bounds.left - 6) / STEP);
          const maxCol = Math.ceil((rect.right + range - bounds.left - 6) / STEP);
          const minRow = Math.floor((rect.top - range - bounds.top) / STEP);
          const maxRow = Math.ceil((rect.bottom + range - bounds.top) / STEP);
          for (let col = minCol; col <= maxCol; col += 1) {
            for (let row = minRow; row <= maxRow; row += 1) {
              const x = OX + col * STEP + CELL / 2;
              const y = row * STEP + CELL / 2;
              const u = (bounds.left + x - rect.left) / rect.width;
              const v = (bounds.top + y - rect.top) / rect.height;
              if (u < 0 || u > 1 || v < 0 || v > 1) continue;
              const mx = Math.min(mask.width - 1, Math.max(0, Math.floor(u * mask.width)));
              const my = Math.min(mask.height - 1, Math.max(0, Math.floor(v * mask.height)));
              const alpha = mask.data[(my * mask.width + mx) * 4 + 3] / 255;
              if (alpha <= 0.02) continue;
              const value = Math.min(1, alpha * strength * 0.95);
              if (value <= 0.012) continue;
              const level = Math.min(LIGHT_BUCKETS - 1, Math.floor(value * LIGHT_BUCKETS));
              if (!paths[level]) paths[level] = new Path2D();
              paths[level].rect(OX + col * STEP + CELL_HALF, row * STEP + CELL_HALF, CELL - CELL_EDGE, CELL - CELL_EDGE);
            }
          }
          charLightCache = { signature, paths };
        }
        context.lineWidth = CELL_EDGE;
        for (let level = 0; level < LIGHT_BUCKETS; level += 1) {
          const path = charLightCache.paths[level];
          if (!path) continue;
          context.strokeStyle = paint(((level + 0.5) / LIGHT_BUCKETS) * 0.95);
          context.stroke(path);
        }
      };

      /* 思考泛光的网格照明：只照亮 composer 外侧，脉动和 CSS 的 3.2s 呼吸同频。
         公式与 client.js 里的 dsh-thinking-ring 对齐（同一时刻起跳，视觉上同频）。 */
      const drawComposerLight = (now) => {
        if (now - composerProbeAt > 600) {
          composerProbeAt = now;
          const el = document.querySelector('[data-dsh-composer]');
          const thinking = Boolean(el && el.hasAttribute('data-dsh-thinking'));
          if (thinking !== composerThinking) {
            composerThinking = thinking;
            composerThinkingAt = now;
          }
          composerRect = el ? el.getBoundingClientRect() : null;
        }
        if (!composerThinking || !composerRect) return;
        const rect = composerRect;
        if (rect.width < 40 || rect.height < 20) return;
        const bounds = measure();
        const left = rect.left - bounds.left;
        const top = rect.top - bounds.top;
        const right = left + rect.width;
        const bottom = top + rect.height;
        /* CSS 是 3.2s + alternate，一个完整呼吸来回是 6.4s；这里用同周期余弦对齐 */
        const pulse = 0.5 - 0.5 * Math.cos(((now - composerThinkingAt) / 6400) * Math.PI * 2);
        const reach = 46 + 86 * pulse;
        const peak = 0.10 + 0.24 * pulse;
        const minCol = Math.floor((left - reach) / STEP);
        const maxCol = Math.ceil((right + reach) / STEP);
        const minRow = Math.floor((top - reach) / STEP);
        const maxRow = Math.ceil((bottom + reach) / STEP);
        for (let col = minCol; col <= maxCol; col += 1) {
          for (let row = minRow; row <= maxRow; row += 1) {
            const x = OX + col * STEP;
            const y = row * STEP;
            /* 卡片里面的格子不点亮：泛光只对外侧起效 */
            if (x + CELL > left - 2 && x < right + 2 && y + CELL > top - 2 && y < bottom + 2) continue;
            const cx = x + CELL / 2;
            const cy = y + CELL / 2;
            const dx = cx < left ? left - cx : cx > right ? cx - right : 0;
            const dy = cy < top ? top - cy : cy > bottom ? cy - bottom : 0;
            const distance = Math.hypot(dx, dy);
            if (distance > reach) continue;
            queueCell(col, row, peak * (1 - distance / reach));
          }
        }
      };

      /* 2.3.1 全 1 余晖：头部经过的格子按 2D 扫描波的方式点亮（描边格），
         每格按自己的 trailSeconds 线性衰减；长度由速度 × 随机余晖时长决定。
         只在新跨过一行时写一次，画布上不会出现整列同时刷新。 */
      const stampPhosphor = (string, now) => {
        const col = Math.round((string.x - 6) / STEP);
        const row = Math.round(string.y / STEP);
        const maxCol = Math.floor((width - CELL) / STEP);
        const maxRow = Math.floor((height - CELL) / STEP);
        if (col < 0 || col > maxCol) return;
        if (!Number.isFinite(string.stampRow) || row < string.stampRow) {
          string.stampRow = row;
          return;
        }
        /* 掉帧/大跳时最多补 16 行，避免一帧点亮一整列 */
        const from = Math.max(string.stampRow + 1, row - 16);
        for (let r = from; r <= row; r += 1) {
          if (r < 0 || r > maxRow) continue;
          const key = col + ':' + r;
          const cell = litCells.get(key);
          if (cell) {
            cell.t = now;
            cell.trail = string.trailSeconds;
            cell.sink = 0;
            cell.threeD = false;
            if (string.phosphorAlpha > cell.a) cell.a = string.phosphorAlpha;
          } else if (litCells.size < LIT_CELL_HARD_CAP) {
            litCells.set(key, {
              x: OX + col * STEP,
              y: r * STEP,
              t: now,
              a: string.phosphorAlpha,
              trail: string.trailSeconds,
              sink: 0,
              threeD: false,
            });
          }
        }
        string.stampRow = row;
      };

      /* 随机 01 / 全 0 / 全 1 余晖共用同一份头部：白色实心方块 + 泛光。
         头部光环排进亮度桶，白色方块和光晕可以在余晖之后最后盖上去。
         2.7.1：光晕三档——none 只画头部方块；glow 是原来的圆形泛光；
         streak 在发光之上再拉一条左右散开的细长光束（类似全局后效里的光晕）。 */
      const queueHeadLight = (string) => {
        if (!gridOn()) return;
        strokeHalo(string.x + CELL / 2, string.y + CELL / 2, STEP * 2.4, 0.30);
      };
      /* 2.7.1：强光的横向拉丝。和头部光晕一样预渲染成一张方形径向渐变，
         画的时候横向拉长、纵向压扁，边缘本来就是透明的，所以不会出现硬边。 */
      let headStreakCanvas = null;
      const headStreakSprite = () => {
        if (headStreakCanvas) return headStreakCanvas;
        const size = 256;
        const surface = document.createElement('canvas');
        surface.width = size;
        surface.height = size;
        const streakContext = surface.getContext('2d');
        const gradient = streakContext.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
        gradient.addColorStop(0, accentRgba(0.62));
        gradient.addColorStop(0.22, accentRgba(0.34));
        gradient.addColorStop(0.6, accentRgba(0.10));
        gradient.addColorStop(1, accentRgba(0));
        streakContext.fillStyle = gradient;
        streakContext.fillRect(0, 0, size, size);
        headStreakCanvas = surface;
        return surface;
      };
      const drawHeadStreakAt = (headX, headY) => {
        const reach = STEP * 4.6;
        const thickness = Math.max(4, STEP * 0.62);
        context.save();
        context.globalCompositeOperation = 'lighter';
        context.drawImage(
          headStreakSprite(),
          headX + CELL / 2 - reach,
          headY + CELL / 2 - thickness / 2,
          reach * 2,
          thickness,
        );
        context.restore();
      };
      /* 2.7.1：头部绘制抽成「按坐标画」，代码雨的雨丝头和流星雨的流星头共用一套光晕/拉丝逻辑。 */
      const drawHeadAt = (headX, headY, glow, glowRadius, glowMode) => {
        if (glow && glowMode !== 'none') {
          context.drawImage(
            glow,
            headX + CELL / 2 - glowRadius,
            headY + CELL / 2 - glowRadius,
            glowRadius * 2,
            glowRadius * 2,
          );
        }
        if (glowMode === 'streak') drawHeadStreakAt(headX, headY);
        context.fillStyle = headPaint(1);
        context.fillRect(headX, headY, CELL, CELL);
      };
      const drawHeadBlock = (string, glow, glowRadius, glowMode) => drawHeadAt(string.x, string.y, glow, glowRadius, glowMode);

      /* ---- 2.7.1：流星雨（和代码雨互斥）------------------------------------
         只有「头」、没有身体方块；斜着落下；落过的格点像全屏扫描波那样留下
         线性衰减的余晖（写进 litCells，由网格层统一绘制）。
         · 火力网（net）：掉出屏幕就立刻从入口重新来，连绵不断。
         · 集束（volley）：从一小片区域同时射出、朝不同方向散开（像集束炸弹
           分裂出来的子弹）；这一波必须全部飞出画面才算结束，然后才开始
           下一轮倒计时——绝不半路把还在飞的弹头挪走。
         每个弹头有一个写死的亮度档差（0.85–1.15，体现在光晕大小上），
         行进中光晕还会以随机小间隔短暂缩到 30%：模拟大气不均匀折射的闪烁。 */
      const meteors = [];
      let volleyAt = 0;
      const meteorConfig = () => (config().rain || {});
      const meteorCount = () => {
        const cfg = meteorConfig();
        const density = Math.max(25, Math.min(200, Number(cfg.density) || 100)) / 100;
        const cols = Math.max(1, Math.floor(width / STEP));
        const rows = Math.max(1, Math.floor(height / STEP));
        return Math.max(1, Math.min(90, Math.round(cols * rows * 0.0012 * density)));
      };
      const meteorSpread = (minRaw, maxRaw, min, max, fallbackLo, fallbackHi) => {
        const lo = Math.min(clampNumber(minRaw, min, max, fallbackLo), clampNumber(maxRaw, min, max, fallbackHi));
        const hi = Math.max(clampNumber(minRaw, min, max, fallbackLo), clampNumber(maxRaw, min, max, fallbackHi));
        return [lo, hi];
      };
      /* 集束的子弹是「被炸出去」的，整体比火力网快一截：速度基准 ×1.5 */
      const METEOR_VOLLEY_SPEED_BOOST = 1.5;
      const meteorSpeedNow = () => (STEP * 22 * clampNumber(meteorConfig().meteorSpeed, 25, 300, 100)) / 100;
      const meteorFresh = () => ({
        done: false,
        glowScale: 0.85 + Math.random() * 0.3,
        glowPulse: 1,
        flickerAt: 0,
      });
      const spawnMeteor = () => {
        const cfg = meteorConfig();
        const angles = meteorSpread(cfg.meteorAngleMin, cfg.meteorAngleMax, 15, 90, 55, 75);
        const angle = (angles[0] + Math.random() * (angles[1] - angles[0])) * (Math.PI / 180);
        const speed = meteorSpeedNow();
        const vy = Math.sin(angle) * speed;
        const vx = Math.cos(angle) * speed;
        /* 入口在屏幕上方：全部从「上边缘」进来，左侧再留出一整段横向漂移量，
           保证不同入射角的流星都能铺满整幅画面。 */
        const drift = vy > 0 ? height / Math.tan(angle) : width;
        const x = -drift + Math.random() * (width + drift);
        const y = -CELL * 2 - Math.random() * height * 0.12;
        return Object.assign(meteorFresh(), { x, y, vx, vy, trailX: x, trailY: y });
      };
      /* 集束：一小片区域内同时起飞，左右两侧各一半，角度在基础区间上抖动后
         向左右镜像散开，形成「分裂」的锥形。 */
      const fireVolley = () => {
        const cfg = meteorConfig();
        const originX = width * (0.25 + Math.random() * 0.5);
        const originY = -CELL * 2;
        const angles = meteorSpread(cfg.meteorAngleMin, cfg.meteorAngleMax, 15, 90, 55, 75);
        const speed = meteorSpeedNow() * METEOR_VOLLEY_SPEED_BOOST;
        for (const meteor of meteors) {
          const base = angles[0] + Math.random() * (angles[1] - angles[0]);
          const jitter = (Math.random() - 0.5) * 26;
          const mirrored = Math.random() < 0.5;
          const angle = Math.max(18, Math.min(162, mirrored ? 180 - base + jitter : base + jitter)) * (Math.PI / 180);
          const localSpeed = speed * (0.82 + Math.random() * 0.36);
          const x = originX + (Math.random() - 0.5) * width * 0.06;
          const y = originY - Math.random() * height * 0.05;
          Object.assign(meteor, meteorFresh(), {
            x,
            y,
            vx: Math.cos(angle) * localSpeed,
            vy: Math.sin(angle) * localSpeed,
            trailX: x,
            trailY: y,
          });
        }
      };
      const updateMeteors = (now, delta) => {
        const cfg = meteorConfig();
        const target = meteorCount();
        while (meteors.length < target) meteors.push(spawnMeteor());
        while (meteors.length > target) meteors.pop();
        const volley = cfg.meteorMode === 'volley';
        for (const meteor of meteors) {
          if (meteor.done) continue;
          /* 大气不均匀折射的闪烁：随机小间隔，短暂把光晕缩到 30% */
          if (!meteor.flickerAt || now >= meteor.flickerAt) {
            meteor.flickerAt = now + 18 + Math.random() * 72;
            meteor.glowPulse = Math.random() < 0.34 ? 0.3 : 1;
          }
        }
        if (volley) {
          /* 一波全部飞出画面之后才开始倒计时；倒计时到了再齐射。
             刚切到集束、或者刚 resize 过（volleyAt === 0）时立刻先来一波。 */
          const alive = meteors.some((meteor) => !meteor.done);
          if (volleyAt === 0) {
            fireVolley();
            volleyAt = -1;
          } else if (!alive) {
            if (volleyAt > 0 && now >= volleyAt) {
              fireVolley();
              volleyAt = -1;
            } else if (volleyAt < 0) {
              volleyAt = now + 4200 + Math.random() * 2600;
            }
          }
        }
        for (const meteor of meteors) {
          if (meteor.done) continue;
          meteor.x += meteor.vx * delta;
          meteor.y += meteor.vy * delta;
          if (meteor.x > width + CELL * 3 || meteor.x < -CELL * 3 || meteor.y > height + CELL * 3) {
            meteor.done = true;
            if (!volley) Object.assign(meteor, spawnMeteor());
          }
        }
        return volley;
      };
      /* 尾迹：沿这一帧走过的线段按半格步长补格，写成扫描波那种「余晖时长」的 litCells。
         这样高速流星不会跳格，低速流星也不会一段一段断开。 */
      const stampMeteorTrail = (meteor, now, brightness) => {
        if (!gridOn()) return;
        /* 兜底：极端参数（超长尾迹 + 高超速）下别把余晖格子堆到内存爆炸 */
        if (litCells.size > 20000) return;
        const raw = Number(meteorConfig().meteorTrail);
        const seconds = Number.isFinite(raw) ? Math.max(0, Math.min(4, Math.round(raw * 10) / 10)) : 0.9;
        if (seconds <= 0.02) return;
        const startX = Number.isFinite(meteor.trailX) ? meteor.trailX : meteor.x;
        const startY = Number.isFinite(meteor.trailY) ? meteor.trailY : meteor.y;
        const dx = meteor.x - startX;
        const dy = meteor.y - startY;
        const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / (STEP * 0.5)));
        const alpha = 0.55 * brightness;
        for (let index = 0; index <= steps; index += 1) {
          const px = startX + (dx * index) / steps + CELL / 2;
          const py = startY + (dy * index) / steps + CELL / 2;
          if (py < -STEP || py > height + STEP || px < -STEP || px > width + STEP) continue;
          const col = Math.round((px - OX) / STEP);
          const row = Math.round(py / STEP);
          const key = col + ',' + row;
          const existing = litCells.get(key);
          if (existing && existing.a >= alpha) continue;
          litCells.set(key, { x: OX + col * STEP, y: row * STEP, t: now, a: alpha, trail: seconds });
        }
        meteor.trailX = meteor.x;
        meteor.trailY = meteor.y;
      };
      const drawMeteors = (now, glow, glowRadius, glowMode) => {
        for (const meteor of meteors) {
          if (meteor.done) continue;
          /* 亮度档差 + 闪烁都作用在光晕大小上，弹头方块本身不变 */
          const glowScale = (Number.isFinite(meteor.glowScale) ? meteor.glowScale : 1)
            * (Number.isFinite(meteor.glowPulse) ? meteor.glowPulse : 1);
          drawHeadAt(meteor.x, meteor.y, glow, glowRadius * glowScale, glowMode);
          stampMeteorTrail(meteor, now, 1);
        }
      };

      const draw = () => {
        const rainCfg = config().rain || {};
        const showRain = rainOn();
        const showGrid = gridOn();
        const now = performance.now();
        const glowMode = ['none', 'glow', 'streak'].indexOf(rainCfg.headGlow) >= 0 ? rainCfg.headGlow : 'glow';
        /* 2.7.1：全 0 模式 = 身体全部空心（头部仍是实心亮块） */
        const zeroMode = rainCfg.charMode === 'zero';
        const glow = showRain && glowMode !== 'none' ? headGlowSprite() : null;
        const glowRadius = STEP * 2.4;
        /* ---- 代码雨层：字符、余晖、荧光屏灯 ---- */
        context = rainContext;
        context.clearRect(0, 0, width, height);
        let phosphor = false;
        if (showRain && rainCfg.effect === 'meteor') {
          /* 流星雨：只有头（光晕/拉丝沿用代码雨那三档），尾迹交给网格层 */
          drawMeteors(now, glow, glowRadius, glowMode);
        } else if (showRain) {
          phosphor = rainCfg.charMode === 'phosphor';
          if (phosphor !== lastCharMode) {
            /* 切模式不补历史：从当前行开始积累余晖，避免一上来点亮整列 */
            for (const string of strings) string.stampRow = Math.round(string.y / STEP);
            lastCharMode = phosphor;
          }
          for (const string of strings) {
            if (phosphor && showGrid) stampPhosphor(string, now);
            for (let index = 0; index < string.len; index += 1) {
              const y = string.y - index * STEP;
              if (y < -CELL || y > height + CELL) continue;
              const square = string.squares[index];
              if (index === 0) {
                if (glowMode !== 'none') queueHeadLight(string);
                /* 随机 01：头部照旧在当前这一遍画完；全 1 余晖：等余晖画完再盖上去 */
                if (!phosphor) drawHeadBlock(string, glow, glowRadius, glowMode);
                continue;
              }
              if (phosphor) {
                /* 全 1：身体是实心方块，比网格余晖的边框暗一档 */
                context.fillStyle = paint(square.alpha * 0.52);
                context.fillRect(string.x, y, CELL, CELL);
                continue;
              }
              if (zeroMode || square.hollow) {
                context.strokeStyle = paint(square.alpha);
                context.lineWidth = CELL_EDGE;
                context.strokeRect(string.x + CELL_HALF, y + CELL_HALF, CELL - CELL_EDGE, CELL - CELL_EDGE);
              } else {
                context.fillStyle = paint(square.alpha);
                context.fillRect(string.x, y, CELL, CELL);
              }
            }
          }
        }
        /* ---- 背景网格层：点亮、涟漪、扫描波、各种照明 ---- */
        context = gridContext;
        context.clearRect(0, 0, width, height);
        if (showGrid) {
          context.shadowBlur = 0;
          context.globalCompositeOperation = 'lighter';
          drawPointerLight();
          drawPointerPressLight();
          drawWidgetLight();
          drawComposerLight(now);
          flushLightCells();
          drawCharacterLight();
          drawWaves(now);
          context.globalCompositeOperation = 'source-over';
        }
        /* 全 1 余晖：白色头部最后盖在代码雨层上 */
        if (showRain && phosphor) {
          context = rainContext;
          for (const string of strings) {
            if (string.y < -CELL || string.y > height + CELL) continue;
            drawHeadBlock(string, glow, glowRadius, glowMode);
          }
        }
      };

      const tick = (now) => {
        try {
          if (window.__dshExvDebug) window.__dshExvDebug.rainFrames += 1;
          const rainCfg = config().rain || {};
          const showRain = rainOn();
          /* 背景层统一帧率（UI 里的「背景网格帧率」）：网格的点亮 / 涟漪 / 扫描波 / 各种照明
             和代码雨同处一个循环，共用这一档。以前代码雨关掉时会被强制拉到 60fps，
             导致那一档在关雨状态下完全不起作用，现在按设置走。 */
          const fps = Math.max(1, Math.min(120, Number(rainCfg.fps) || 60));
          if (!lastFrame || now - lastFrame >= 1000 / fps - 0.5) {
            lastFrame = now;
            /* 2.7.1：速度回到单值滑条（每串仍保留自己的基础速度差，整体乘这一档） */
            const speedScale = Math.max(0.25, Math.min(2, (Number(rainCfg.speed) || 100) / 100));
            const delta = last ? Math.min(0.06, (now - last) / 1000) : 0.016;
            last = now;
            if (showRain) {
              if (rainCfg.effect === 'meteor') {
                updateMeteors(now, delta);
              } else {
                for (const string of strings) {
                  string.remainder += string.speed * speedScale * delta;
                  if (string.remainder >= STEP) {
                    const steps = Math.floor(string.remainder / STEP);
                    string.y += steps * STEP;
                    string.remainder -= steps * STEP;
                  }
                  if (string.y - string.len * STEP > height) {
                    Object.assign(string, spawn(false));
                  }
                }
              }
            }
            draw();
          }
        } catch (error) {
          /* 单帧异常不能杀死循环，否则背景会永久停住 */
          if (!tick.reported) {
            tick.reported = true;
            console.error('[dsh-exv] rain frame failed', error);
          }
        }
        raf = requestAnimationFrame(tick);
      };

      const stop = () => {
        cancelAnimationFrame(raf);
        raf = 0;
      };

      const start = () => {
        if (raf || !enabled || !active) return;
        last = 0;
        lastFrame = 0;
        raf = requestAnimationFrame(tick);
      };

      const syncStringCount = () => {
        const rainCfg = config().rain || {};
        const density = Math.max(0.25, Math.min(2, (Number(rainCfg.density) || 100) / 100));
        const count = Math.max(2, Math.floor(width / STEP / 4.0 * density));
        while (strings.length < count) strings.push(spawn(true));
        while (strings.length > count) strings.pop();
      };

      const resize = () => {
        width = canvas.clientWidth || gridCanvas.clientWidth || window.innerWidth;
        height = canvas.clientHeight || gridCanvas.clientHeight || window.innerHeight;
        const rainCfg = config().rain || {};
        const cap = [720, 1080, 1440, 2160].includes(Number(rainCfg.resolution)) ? Number(rainCfg.resolution) : 1440;
        resolution = cap;
        const ratio = Math.max(0.25, Math.min(window.devicePixelRatio || 1, 2, cap / Math.max(1, height)));
        /* 两块画布用同一份尺寸/缩放，保证两层逐像素对齐 */
        for (const surface of [canvas, gridCanvas]) {
          surface.width = Math.round(width * ratio);
          surface.height = Math.round(height * ratio);
          const surfaceContext = surface.getContext('2d');
          if (surfaceContext) surfaceContext.setTransform(ratio, 0, 0, ratio, 0, 0);
        }
        deviceRatio = ratio;
        strings = [];
        /* 2.7.1：流星雨也清空，按新画布尺寸重新铺 */
        meteors.length = 0;
        volleyAt = 0;
        syncStringCount();
        draw();
        start();
      };

      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resize, 160);
      };
      const onVisibility = () => {
        if (document.hidden) stop();
        else start();
      };

      const onPointerMove = (event) => {
        const rect = measure();
        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
      };
      const onPointerDown = (event) => {
        if (event.button !== 0 && event.button !== 2) return;
        if (event.button === 0) pressing = true;
        /* 网格层关掉时没有可点亮的格子：别把涟漪堆在数组里 */
        if (!gridOn()) return;
        const ripple = pointerConfig().ripple;
        if (ripple && ripple.enabled === false) return;
        const rect = measure();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const born = performance.now();
        const rawSpeed = Number(ripple && ripple.speed);
        const speedScale = Math.max(0.25, Math.min(2, (Number.isFinite(rawSpeed) ? rawSpeed : 100) / 100));
        const mode = ripple && ripple.mode ? ripple.mode : '2d';
        if (mode === '3d') {
          /* 3D 涟漪复用扫描波的抬升/余辉逻辑；扩散距离按涟漪范围减半 */
          const maxRadius = Math.max(0, (Number(ripple && ripple.radius) || 0) * CLICK3D_RADIUS_FACTOR);
          if (maxRadius <= 0) return;
          waves.push({
            kind: 'scan',
            click: true,
            x,
            y,
            born,
            speed: 560 * speedScale,
            maxRadius,
            threeD: true,
            trailSeconds: CLICK3D_TRAIL_SECONDS / speedScale,
            sinkSeconds: CLICK3D_SINK_SECONDS / speedScale,
          });
          return;
        }
        waves.push({ x, y, born, speed: 560 * speedScale });
      };
      const onPointerUp = () => {
        pressing = false;
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
      window.addEventListener('blur', onPointerUp);
      window.addEventListener('resize', onResize);
      document.addEventListener('visibilitychange', onVisibility);
      resize();

      return {
        dispose() {
          stop();
          window.clearTimeout(resizeTimer);
          window.removeEventListener('resize', onResize);
          document.removeEventListener('visibilitychange', onVisibility);
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerdown', onPointerDown);
          window.removeEventListener('pointerup', onPointerUp);
          window.removeEventListener('pointercancel', onPointerUp);
          window.removeEventListener('blur', onPointerUp);
          window.removeEventListener('dsh-exv-thinking', onThinking);
        },
        setEnabled(value) {
          enabled = Boolean(value);
          if (enabled) start();
          else stop();
        },
        setActive(value) {
          active = Boolean(value);
          if (active) start();
          else stop();
        },
        setResolution(value) {
          const next = [720, 1080, 1440, 2160].includes(Number(value)) ? Number(value) : 1440;
          if (resolution === next) return;
          resize();
        },
        setDensity() {
          syncStringCount();
        },
        /* 2.7.1：格子大小改了要立刻换几何——清掉按旧像素坐标记下的余晖/涟漪/雨丝，
           再用新几何重排。界面比例的间距是启动常量，这里不重算它。
           传入 cfg 是必须的：store 的通知比 applyConfig 早，闭包里那份还是旧的。 */
        setGeometry(cfg) {
          applyGeometry(cfg);
          litCells.clear();
          waves.length = 0;
          strings = [];
          syncStringCount();
          draw();
        },
        geometry() {
          return { cell: CELL, gap: GAP, step: STEP, ox: OX, edge: CELL_EDGE };
        },
      };
    }

    function mount() {
      const style = document.createElement('style');
      style.dataset.dshParallax = '';
      style.textContent = css;
      document.head.appendChild(style);

      window.__dshExvDebug = { rainFrames: 0, parallaxFrames: 0 };
      const root = document.createElement('div');
      root.id = 'dsh-parallax';
      root.setAttribute('aria-hidden', 'true');
      const pressGlow = document.createElement('div');
      pressGlow.className = 'pl-press-glow';
      root.appendChild(pressGlow);

      const layer = (name, depth) => {
        const el = document.createElement('div');
        el.className = 'pl';
        el.dataset.layer = name;
        el.dataset.depth = String(depth);
        return el;
      };

      const background = layer('bg', 6);
      const bg = document.createElement('div');
      bg.className = 'pl-bg';
      background.appendChild(bg);
      /* 2.7.1：背景压暗遮罩。放在同一个壳里、DOM 顺序在本体背景之后，
         所以增强包插进来的 #dsh-visual-bg（插在 .pl-bg 后面）也在它下面，
         一层遮罩同时压暗两种背景；格阵在另一个 depth 更高的壳里，不受影响。 */
      const bgDim = document.createElement('div');
      bgDim.className = 'pl-bg-dim';
      background.appendChild(bgDim);

      /* 2.5.0：网格层与代码雨层分开，但都挂在这一个 .pl 壳里 —— 同一个视差深度、
         同一个 transform，所以两层永远逐格重合。 */
      const rain = layer('rain', 14);
      const gridLayer = document.createElement('div');
      gridLayer.className = 'pl-grid-layer';
      const grid = document.createElement('div');
      grid.className = 'pl-grid';
      const gridCanvas = document.createElement('canvas');
      gridLayer.append(grid, gridCanvas);
      const rainLayer = document.createElement('div');
      rainLayer.className = 'pl-rain-layer';
      const canvas = document.createElement('canvas');
      rainLayer.appendChild(canvas);
      rain.append(gridLayer, rainLayer);

      const logos = layer('logos', 22);
      const logoInner = document.createElement('div');
      logoInner.className = 'pl-logos';
      /* 2.9.2：五个 LOGO 全部矢量化（来自 EXV.pptx 的矢量形状），颜色跟 --dsh-accent 走。 */
      const logo = document.createElement('div');
      logo.className = 'pl-logo';
      logoInner.append(logo);
      /* 2.9.2：五个 LOGO 的矢量数据（_work/_exv-logo-export.py 从 EXV.pptx 导出，坐标归一化为高 1000）。 */
      const LOGO_VECTOR = {
      default: { vb: "0 0 2024.36 1000", fills: ["M1110.42 600.11L1179.88 600.11L1144.79 635.21L1075.32 635.21ZM1071.04 600.11L1099.34 600.11L1064.25 635.21L1035.94 635.21ZM1031.65 600.11L1059.96 600.11L1024.86 635.21L996.55 635.21ZM930.11 600.11L980.57 600.11L961.9 618.78L961.9 629.86L991.65 600.11L1020.57 600.11L985.47 635.21L953.07 635.21L953.12 635.26L900.88 635.26L866.66 601.02L930.11 601.02ZM559.14 346.3L611.39 346.3L365.39 592.5L313.14 592.5ZM66.74 342.97L71.23 347.46L71.23 386.09L39.7 417.62L39.7 531.04L109.68 601.01L292.15 601.01L292.15 601.02L356.88 601.02L322.67 635.26L308.98 635.26L270.42 635.26L143.93 635.26L104.16 635.26L89.3 635.26L4.27 550.23L4.27 495.6L4.4 495.73L4.4 452.92L4.27 453.05L4.27 405.44ZM407.48 323.8L415.34 331.66L399.63 331.66ZM423.11 308.17L507.87 308.17L519.46 319.76L507.56 331.66L423.42 331.66L411.52 319.77ZM399.93 308.17L415.03 308.17L407.48 315.73ZM36.36 277.92L61.59 303.15L61.59 336.38L36.36 361.61ZM84.36 266.57L105.28 287.49L105.28 299.04L114.42 308.17L116.77 308.17L391.85 308.17L403.44 319.77L391.55 331.66L136.46 331.66L116.77 331.66L114.42 331.66L105.28 340.8L105.28 352.04L84.36 372.96L84.36 360.59L84.87 361.11L84.87 338.95L81.07 335.15L81.07 304.38L84.87 300.58L84.87 278.42L84.36 278.94ZM2020.09 244.45L2020.09 502.76L2020.06 502.76L1992.09 502.76L1954.76 502.76L1954.76 474.76L1992.09 474.76L1992.09 244.45ZM951.76 132.63L951.76 160.63L914.44 160.63L914.44 454.35L1236.15 132.63L1236.38 132.87L1260.09 132.87L1260.09 160.86L1247.52 160.86L905.62 502.76L885.83 482.96L886.44 482.34L886.44 132.77L886.46 132.77L886.46 132.63ZM1991.49 131.48L2011.28 151.28L1661.15 501.41L1661.15 502.75L1633.16 502.76L1633.16 417.32L1492.87 417.32L1492.87 502.75L1464.87 502.75L1464.87 378.6L1492.87 350.61L1492.87 389.32L1633.16 389.32L1633.16 172.08L1302.48 502.76L1302.39 502.66L1302.39 502.76L1274.4 502.76L1274.4 371.37L1143.01 502.76L1123.21 482.96L1314.32 291.85L1314.32 250.82L1062.39 502.75L1042.59 482.96L1314.32 211.23L1314.32 173.38L984.17 503.52L964.38 483.73L1314.32 133.79L1314.32 132.63L1342.31 132.63L1342.31 264.02L1473.7 132.63L1493.49 152.43L1302.39 343.53L1302.39 384.56L1554.32 132.63L1574.11 152.43L1302.39 424.15L1302.39 463.26L1633.01 132.63L1633.16 132.78L1633.16 132.63L1661.15 132.63L1661.15 304.23L1832.75 132.63L1852.54 152.43L1661.15 343.82L1661.15 384.85L1913.37 132.63L1933.16 152.43L1661.15 424.44L1661.15 461.82ZM857.88 47.3L910.13 47.3L663.86 293.78L611.93 293.78L611.77 293.62ZM313.41 47.3L365.66 47.3L910.4 592.5L858.15 592.5ZM1071.51 4.32L1144.79 4.32L1179.88 39.42L1076.41 39.42L1095.08 20.75L1095.08 9.67L1065.34 39.42L1036.41 39.42ZM1032.12 4.32L1060.43 4.32L1025.33 39.42L997.02 39.42ZM992.74 4.32L1021.04 4.32L985.95 39.42L957.64 39.42ZM900.88 4.27L953.12 4.27L953.07 4.32L981.66 4.32L946.56 39.42L930.11 39.42L930.11 38.78L866.4 38.78ZM89.3 4.27L143.93 4.27L143.93 4.27L270.42 4.27L270.42 4.27L322.67 4.27L357.15 38.78L304.9 38.78L304.64 38.52L109.68 38.52L39.7 108.49L39.7 221.91L71.23 253.44L71.23 292.07L66.74 296.56L4.27 234.09L4.27 186.48L4.4 186.61L4.4 143.8L4.27 143.93L4.27 89.3Z"], strokes: [["M238.11 779.04L394.47 995.73",13.67],["M394.47 779.04L335.63 860.51",13.67],["M394.47 779.04L550.7 779.04",13.67],["M472.58 779.04L472.58 995.73",13.67],["M550.7 779.04L706.92 779.04",13.67],["M536.6 995.73L647.45 995.73",13.67],["M708.68 779.04L708.68 995.73",13.67],["M708.68 779.04L865.04 779.04",13.67],["M865.04 779.04L865.04 887.38",13.67],["M865.04 887.38L736.79 887.38",13.67],["M866.52 915.54L944.63 995.73",13.67],["M1022.75 915.54L944.63 995.73",13.67],["M1178.92 779.04L1178.92 995.73",13.67],["M1335.14 806.02L1335.14 995.73",13.67],["M1415.2 778.96L1571.42 778.96",13.67],["M1493.31 778.96L1493.31 995.66",13.67],["M1448.59 995.66L1571.42 995.66",13.67],["M1571.42 827.12L1571.42 943.09",13.67],["M1571.42 778.96L1727.78 778.96",13.67],["M1727.78 778.96L1727.78 995.66",13.67],["M1571.42 995.66L1727.78 995.66",13.67],["M1022.75 779.04L1178.97 779.04",13.67],["M1022.75 995.73L1133.6 995.73",13.67],["M1258.97 779.04L1415.2 779.04",13.67],["M1748.06 806.02L1866.36 970.1",13.67],["M1884.83 779.04L1884.83 995.73",13.67],["M80.4 779.04L236.63 779.04",13.67],["M80.4 995.73L236.63 995.73",13.67],["M80.4 887.38L191.25 887.38",13.67],["M80.4 779.04L80.4 995.73",13.67],["M536.6 887.38L647.45 887.38",13.67],["M1022.75 887.38L1133.6 887.38",13.67],["M295.89 915.54L237.98 995.73",13.67],["M865.04 995.69L815.5 995.66",13.67],["M1198.28 806.02L1316.57 970.1",13.67],["M1022.75 778.96L1022.75 943.09",13.67],["M736.79 915.54L814.9 995.73",13.67]] },
      text: { vb: "0 0 8046.67 1000", fills: [], strokes: [["M718.94 19.28L1412.92 981.04",60.67],["M1412.92 19.28L1151.76 380.9",60.67],["M1412.92 19.28L2106.31 19.28",60.67],["M1759.61 19.28L1759.61 981.04",60.67],["M2106.31 19.28L2799.69 19.28",60.67],["M2043.74 981.04L2535.73 981.04",60.67],["M2807.49 19.28L2807.49 981.04",60.67],["M2807.49 19.28L3501.47 19.28",60.67],["M3501.47 19.28L3501.47 500.16",60.67],["M3501.47 500.16L2932.26 500.16",60.67],["M3508.06 625.13L3854.75 981.04",60.67],["M4201.45 625.13L3854.75 981.04",60.67],["M4894.59 19.28L4894.59 981.04",60.67],["M5587.98 139.06L5587.98 981.04",60.67],["M5943.28 18.96L6636.67 18.96",60.67],["M6289.97 18.96L6289.97 980.72",60.67],["M6091.52 980.72L6636.67 980.72",60.67],["M6636.67 232.68L6636.67 747.41",60.67],["M6636.67 18.96L7330.65 18.96",60.67],["M7330.65 18.96L7330.65 980.72",60.67],["M6636.67 980.72L7330.65 980.72",60.67],["M4201.45 19.28L4894.83 19.28",60.67],["M4201.45 981.04L4693.43 981.04",60.67],["M5249.89 19.28L5943.28 19.28",60.67],["M7420.68 139.06L7945.7 867.3",60.67],["M8027.71 19.28L8027.71 981.04",60.67],["M18.96 19.28L712.35 19.28",60.67],["M18.96 981.04L712.35 981.04",60.67],["M18.96 500.16L510.95 500.16",60.67],["M18.96 19.28L18.96 981.04",60.67],["M2043.74 500.16L2535.73 500.16",60.67],["M4201.45 500.16L4693.43 500.16",60.67],["M975.38 625.13L718.35 981.04",60.67],["M3501.47 980.88L3281.6 980.72",60.67],["M4980.53 139.06L5505.55 867.3",60.67],["M4201.45 18.96L4201.45 747.41",60.67],["M2932.26 625.13L3278.95 981.04",60.67]] },
      mark: { vb: "0 0 3194.7 1000", fills: ["M1753.05 944.3L1863.13 944.3L1807.51 999.92L1697.43 999.92ZM1690.63 944.3L1735.49 944.3L1679.87 999.92L1635 999.92ZM1628.21 944.3L1673.07 944.3L1617.45 999.92L1572.58 999.92ZM1467.29 944.3L1547.25 944.3L1517.67 973.88L1517.67 991.44L1564.81 944.3L1610.65 944.3L1555.03 999.92L1503.68 999.92L1503.76 1000L1420.95 1000L1366.74 945.74L1467.29 945.74ZM879.36 542.05L962.17 542.05L572.31 932.24L489.5 932.24ZM99 536.78L106.11 543.9L106.11 605.12L56.15 655.08L56.15 834.83L167.05 945.73L456.24 945.73L456.24 945.74L558.82 945.74L504.6 1000L482.91 1000L421.79 1000L221.33 1000L158.31 1000L134.76 1000L0 865.24L0 778.67L0.2 778.87L0.2 711.03L0 711.23L0 635.78ZM639.02 506.4L651.47 518.86L626.56 518.86ZM663.79 481.63L798.11 481.63L816.48 500L797.62 518.86L664.28 518.86L645.42 500ZM627.05 481.63L650.98 481.63L639.02 493.6ZM50.85 433.68L90.83 473.67L90.83 526.33L50.85 566.32ZM126.92 415.69L160.08 448.85L160.08 467.15L174.56 481.63L178.29 481.63L614.25 481.63L632.62 500L613.76 518.86L209.5 518.86L178.29 518.86L174.56 518.86L160.08 533.34L160.08 551.15L126.92 584.31L126.92 564.7L127.73 565.52L127.73 530.4L121.72 524.38L121.72 475.62L127.73 469.6L127.73 434.48L126.92 435.29ZM3194.7 380.63L3194.7 790.01L3194.66 790.01L3150.34 790.01L3091.16 790.01L3091.16 745.64L3150.34 745.64L3150.34 380.63ZM1501.6 203.43L1501.6 247.8L1442.45 247.8L1442.45 713.29L1952.31 203.43L1952.67 203.8L1990.25 203.8L1990.25 248.16L1970.32 248.16L1428.47 790.01L1397.1 758.63L1398.08 757.66L1398.08 203.65L1398.1 203.65L1398.1 203.43ZM3149.38 201.6L3180.75 232.98L2625.85 787.87L2625.85 790.01L2581.49 790.01L2581.49 654.6L2359.15 654.6L2359.15 790L2314.79 790L2314.79 593.24L2359.15 548.88L2359.15 610.24L2581.49 610.24L2581.49 265.95L2057.43 790.01L2057.28 789.86L2057.28 790.01L2012.92 790.01L2012.92 581.78L1804.69 790.01L1773.32 758.64L2076.19 455.77L2076.19 390.74L1676.92 790.01L1645.55 758.63L2076.19 328L2076.19 268L1552.96 791.22L1521.59 759.85L2076.19 205.26L2076.19 203.43L2120.55 203.43L2120.55 411.66L2328.78 203.43L2360.15 234.8L2057.28 537.67L2057.28 602.7L2456.54 203.43L2487.91 234.8L2057.28 665.44L2057.28 727.41L2581.26 203.43L2581.49 203.66L2581.49 203.43L2625.85 203.43L2625.85 475.38L2897.81 203.43L2929.18 234.8L2625.85 538.13L2625.85 603.15L3025.57 203.43L3056.94 234.8L2625.85 665.89L2625.85 725.13ZM1352.82 68.19L1435.63 68.19L1045.33 458.82L963.03 458.82L962.78 458.56ZM489.93 68.19L572.73 68.19L1436.05 932.24L1353.25 932.24ZM1691.38 0.08L1807.51 0.08L1863.13 55.7L1699.15 55.7L1728.74 26.12L1728.74 8.56L1681.59 55.7L1635.75 55.7ZM1628.96 0.08L1673.82 0.08L1618.2 55.7L1573.33 55.7ZM1566.54 0.08L1611.4 0.08L1555.78 55.7L1510.91 55.7ZM1420.95 0L1503.76 0L1503.68 0.08L1548.98 0.08L1493.36 55.7L1467.29 55.7L1467.29 54.69L1366.31 54.69ZM134.76 0L221.33 0L221.33 0L421.79 0L421.79 0L504.6 0L559.24 54.69L476.44 54.69L476.02 54.27L167.05 54.27L56.15 165.17L56.15 344.92L106.11 394.88L106.11 456.1L99 463.22L0 364.22L0 288.77L0.2 288.97L0.2 221.13L0 221.33L0 134.76Z"], strokes: [] },
      exv: { vb: "0 0 1863.13 1000", fills: ["M1753.05 944.3L1863.13 944.3L1807.51 999.92L1697.43 999.92ZM1690.63 944.3L1735.49 944.3L1679.87 999.92L1635 999.92ZM1628.21 944.3L1673.07 944.3L1617.45 999.92L1572.58 999.92ZM1467.29 944.3L1547.25 944.3L1517.67 973.88L1517.67 991.44L1564.81 944.3L1610.65 944.3L1555.03 999.92L1503.68 999.92L1503.76 1000L1420.95 1000L1366.74 945.74L1467.29 945.74ZM879.36 542.05L962.17 542.05L572.31 932.24L489.5 932.24ZM99 536.78L106.11 543.9L106.11 605.12L56.15 655.08L56.15 834.83L167.05 945.73L456.24 945.73L456.24 945.74L558.82 945.74L504.6 1000L482.91 1000L421.79 1000L221.33 1000L158.31 1000L134.76 1000L0 865.24L0 778.67L0.2 778.87L0.2 711.03L0 711.23L0 635.78ZM639.02 506.4L651.47 518.86L626.56 518.86ZM663.79 481.63L798.11 481.63L816.48 500L797.62 518.86L664.28 518.86L645.42 500ZM627.05 481.63L650.98 481.63L639.02 493.6ZM50.85 433.68L90.83 473.67L90.83 526.33L50.85 566.32ZM126.92 415.69L160.08 448.85L160.08 467.15L174.56 481.63L178.29 481.63L614.25 481.63L632.62 500L613.76 518.86L209.5 518.86L178.29 518.86L174.56 518.86L160.08 533.34L160.08 551.15L126.92 584.31L126.92 564.7L127.73 565.52L127.73 530.4L121.72 524.38L121.72 475.62L127.73 469.6L127.73 434.48L126.92 435.29ZM1352.82 68.19L1435.63 68.19L1045.33 458.82L963.03 458.82L962.78 458.56ZM489.93 68.19L572.73 68.19L1436.05 932.24L1353.25 932.24ZM1691.38 0.08L1807.51 0.08L1863.13 55.7L1699.15 55.7L1728.74 26.12L1728.74 8.56L1681.59 55.7L1635.75 55.7ZM1628.96 0.08L1673.82 0.08L1618.2 55.7L1573.33 55.7ZM1566.54 0.08L1611.4 0.08L1555.78 55.7L1510.91 55.7ZM1420.95 0L1503.76 0L1503.68 0.08L1548.98 0.08L1493.36 55.7L1467.29 55.7L1467.29 54.69L1366.31 54.69ZM134.76 0L221.33 0L221.33 0L421.79 0L421.79 0L504.6 0L559.24 54.69L476.44 54.69L476.02 54.27L167.05 54.27L56.15 165.17L56.15 344.92L106.11 394.88L106.11 456.1L99 463.22L0 364.22L0 288.77L0.2 288.97L0.2 221.13L0 221.33L0 134.76Z"], strokes: [] },
      exv_condensed: { vb: "0 0 1580.65 1000", fills: ["M1310.16 874.07L1454.72 874.07L1580.65 1000L1491.71 1000L1457.21 1000L1373.58 1000L1373.58 1000L1209.57 1000L1083.73 874.16L1310.16 874.16ZM627.55 582.02L791.56 582.02L523.11 850.47L359.1 850.47ZM248.75 438.77L483.2 438.77L544.43 500L483.2 561.22L248.75 561.22ZM359.1 149.53L523.11 149.53L791.57 418L1060.04 149.53L1224.04 149.53L955.21 418.36L791.94 418.36L1224.04 850.47L1060.04 850.47ZM1226.91 0L1457.21 0L1491.71 0L1580.65 0L1454.72 125.93L1310.16 125.93L1310.16 125.93L1083.64 125.93L1209.57 0L1226.91 0ZM0 0L91.43 0L125.93 0L356.23 0L356.23 0L373.57 0L499.5 125.93L209.57 125.93L209.57 125.93L125.93 125.93L125.93 874.07L209.57 874.07L209.57 874.16L499.41 874.16L373.57 1000L209.57 1000L209.57 1000L125.93 1000L125.93 1000L0 1000Z"], strokes: [] },
    };
      /* 2.9.2-gfl：少前 LOGO 素材批次（与 cyan-theme 同一份数据；蒙版 / 原色 / 两层合成） */
      const GFL_LOGO_ART = {
  "gfl-kcco": "data:image/png;base64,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",
  "gfl-paradeus": "data:image/png;base64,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",
  "gfl-gk": "data:image/png;base64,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",
  "gfl-sf": "data:image/png;base64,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",
  "gfl-saros": "data:image/png;base64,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",
  "gfl-reversible:star": "data:image/png;base64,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",
  "gfl-reversible:word": "data:image/webp;base64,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",
  "gfl-poincare": "data:image/webp;base64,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",
  "gfl-mirror": "data:image/webp;base64,UklGRnItAABXRUJQVlA4WAoAAAAQAAAA/wAAUgAAQUxQSFAcAAABRyUkIPB/uxwRiZOVcNi2jSRB3tnM7EXXf8GzTwsR/Z8ALVsFb1ulhLrfDlWUOg6GMlSrrFLXla0jSUwktv+/Tne61ZGw7lbOaySq8Zl2Lga0zVpnvJkb2LYCal/rd8A/mky8n3rWXVaiBnXC3Q6JXrCGbfxyngXarQDeTny8fPsib7S2Umu7Zyho20aK+cPefdIRiIgJKJGIpHRsmdvsQtWmFW483JDni+OrPKkWJd7Y9mi2oFz8qUe2bde2baXUce4TH601eDoXWJBiXCxM6Wllag1P3T2aseba55z7MhARE+Ddtm1Xcltba33MtSIiDRIgHAmQFEXQypvjvT+PcB71/PLeiGXL64iehAgi4dKbiFhrjv5jzUii6AkiYgKS4sirSbB5LJIQAiM2juSgncE2GAMIaTnIgG2wbcxjDoECBONibAwpOhCDbWzbzHzX+X1sx84QJiGERqzmRMpNh1lGMnndbLxpGjtrAgMYwGxsQlhyjDswWLCQJQNUJXmg1exdT/uEfg9ai7M8xgQE8SSEzHeUww6Ime3EZEON7llggY2Z+iUCEOhhuwYs81xLC9zMktdpjXx+T7+XZ4neFASSYkQRCiQZgxqDHEaWYJdMNycQtDxbNmBMOwRyyA3XdcqAiUNreU1nOk9LupklQnsZ6vckWep360UxYdqK1FVLYM1MzRe+HDRYwJtBZKZN00P5pOgijWWYsgChVcbJ1q2PClgsP960PIFcS4gJO4hmzVU99VObIn/6D13t7KzBQiMtFd3vkVxWz0ru7e6l//X/VG6FgcR8LJcn7kSVQbl16w49jcvzs64PVZoLEqvutRt3/vgf5X/9z//03/dzHrY8uX/qD380WUhWq7OlzhnzOkgSbNzk7X5aiuLv/7XfNvvbnz/tJ9baWT+8++/C4H7/3/fD3/7Frw77xT/6F2X3387SOEMfy4uDZ58/zT4BDe/+09/aIwSQq28/OYgZKdNycr39w+/Px6cbnf2P9Rd/uFzYQr/6u3/n/9kuF2h1eXLw5a9+U7uYTFR5sK2iBf2kopec0bb2/4cQWiKx96+urcRUKB3sAHP1iDKuvvzo4SxSjuRxATPbun7n1v1HH+0vcCz9rvvJjw4+++rEnv/o9x/s/f536vxiHieAonj8S/e//e683Cxz9Gq2uZ73Qj+lOEsMo4DI/ldf9EgGCJfhE6czjbs5DIMMMOvs13tRy2BFv/71f3WXkKuGaBpT2dk7ft6VWT/ru7688v5dryrSBo9L7r//Sj8D0HrQRACWMaFXf3JHkpCZtrQAxpCZSV776Ti3imoAu1z+t2WgSIFjeHjWWVKA5mYcBeCus98uuCWm1vzOf1oXyLUmbk1Fsv1kv1vMZrO+u/6qRkJcVcFQXtvr54ljSKaebPTgWzsKQUMrMpDl1BiDvfx0sy841JyA51/8trMcSYAfFqbCZWbGSrPr5je+af7s3v8WGkdebnz2fHs+n81LlxbfXa5dv99bDKMm31FUXxSl5UnTEkqlsE3Xaz81KRpTDYiPnnWAcKzeT20gOjSOmriP9rs9uaUGFz/VpzPnsMEtbVj9ejafzast2kZgNGl+dFKsYQxPvEE0y5PDTlHDkjXHh6kEwzUtP/FaLZy03R19ZGGIuvNB8SZmUCvNUrYfPapv1aoJ+aNvlspBjegarm7Qf1q2toazME1HHwN0rrnpR7+pYkiaXTSytuTfrWc1LIscP/7pv/fLKu/86T8sclya+eR+GoqoegP0n30xM6DhJw9pC5c+yVGNLtyHxepLAzm7u1snqrd2HvfjCOBy+CjA3rk7c6Nc3JjFE8TUKpdfHV+i+c1bW2rp7e3PO4aqiR4fFJOxd0eeuP/qs1FykIqcXwZovAjb2G2zn9YZ+grH8JvLHrS+v/OHK6DOqkkzyjzQ+kUVlvsPXq0ALndeRK0T4vSoQMLOj2aeuHvQP1kGTY2PPvm6gly236kt1/dfnJWx0jw6l0m48wNNiMv/clRSSGj18asLeLadGJePGUMv9bBv0dNERF4BumcfV3D37p9XVyqQLZfgY8gxQ0AOs59tVwHeZmBsuO8L2F7fut/qf7Z8GJ4IH5+7CATOo9SE8cb1x2WsavSdwenlgweekP/psMgZgmq/XljZzWw2m1ltIZ2nr6+8jwWfUe7MymIe3W5qw/QHPvbgi/bhbYPmq6M3mHq+KGFNQAVIyMuY4K3rr5mm/vSwI690+tnDT8MT8t6iDzZKxmbc+bEa3bXLSMkufXS9FmLazUyo0Oz1zCw9zP2KVsIGtfSx3iHt3ehn2kNctcN9c5r75oyYruZElL4U5IkiACxX2t2trRTgbv/rrtaa17P5N887A8qtV8qmUArbufiwYW1Vg5hdxKLvNW+4nxtpiFmanON07kbU1jV9op0km7VWV+ZRADn/Ya/FwgDa4Mv46MGXbW8KEi00gUoRbSkkA5p5InKvM4CGr+yayZyW+DYF4G7vCgqQTd153xOybhnVV3559PxMs25Bo5uPYuvN9+78mlydk7io2Nrms+m0tgZth6fWgwD557dyxwK0rJrs0PWcs/tGrBh3rqcAa8y4QrTGm/OGya3UJM6PIp05tR3uTi5iAlszuRVo4vrGqw3VYduivrG6vb44PBk6TdBsa/ete3uhkxcd59TJbdLSbD6ZQrQ7mdh6qAcB4DcebBczPcoGNXs6Y+9e5+3vz+pELOtVKBb42n0aytoztU4T28kIU5cYkGc9G4WR0c17VmM8uzXC7PqjMa69lReDLFSvvT4jx9V6Z/GXcjtOx9oiS2PWQzvKulnX107PawCa31ggIE5Oi1tfm73s53+hqe5al2Jajwtt1d2bApjtYDXW694TdD7Jao2TzZKmu04bbuwa0GIrmToOxjkx3qwveiraIQFyZ/fo0lJo99mKnHZ2ISFs85yahs3b6SkPLmZcuT4TG9fn3u6HP5lXJ1PH6ansBl7s0kzaOquzFsZk5m2rlWmrQSm0vbuYYNNUPiJAr5xfCEFaE1xLCDTeOjg5NzLNhKw2z70sF8vb5a2PV44rOA4v5Q3Wt+DCRNPy48RstFtta3UclY3CztrVtGon7Qy1sLmyu/3DrqLuzjeyAERbBgxb/TcM1+eTtqFVbJhPryesFztb3qD1CyV/lWpZ8fWx0t7wHR35+MijGt4KcKbBgGrmfEP1pu/o/uBTUOhCRBeT79h1PnTXOSd9poUzjJVsy1cuz1FZH7+aarj8ZanQpn2PjUVf7iv9ktSN3z6vWWlfE7bTGFnK6u2WEvwyon/+p0GALj7/4tnZpaUrKerhl7/+Tx93+aZF7ogzaz4/TS/rcuhedDfrxOX0c0bJrdn3O/3DvtJOXqoPv3o2Zl3KgHJnxyEwlsNmvLaVAqwhxctcfv6nlQxGMZw8f/jt4eoqPnv0xecPj9QJISzTXhRsabh9BVPzWq18+lqZwCenXa1snG8cgN3IP/4xMjPtDQogG7F+eJyZ9ZJmLu47gqnDFnl3ngCqazZLhBouh1+mMhMM6spwcXipK+TjkyFmHaaoUGvIa3G15IN91WczKYfjvVFkv/95GWu2mm+r8chwo5u4nJ6lbbNBqwNc9hruldhcrmOi+r3bGaXgwJbGu98b1BiX4Q0XK56fa6K8e3M0Jm0wODXjiqozsJnGBC0MJTub7Lb56tGDBux4eH+eaPibdcEb2D43PQxPHOP83gT56YCd1RiwLh/L+eaNKoD5mE5dnmlC9j+5ln0nOSxf3vhZMY2LwbR1chb7+wggu+8pkySdxtQ601XQbSeAQucUViZD1bCtfYPlfU0cZ89/OFI++WqOXK9gezPkrYgnWw3rvKu2TVsoPM4fBIC7bsDpF26oXvt7bxIRpEa99Q+3qxr12EYNEKq1m2i89dooY2wbD/OOphtcv1UNYqReah5jlNftY8GepuGensYEd19vS5yrRFxhu/NunCenHfl0O5nGG4MzM9XAVWa4f68C8sLV1tlRMYDq7t/9hw+OVqFy5+5quzJ1nF5STTuh+iJkQPn9RSVxpk2WWU40HLf82l4Vpk6n82WR12FH0lyzD6wn1kBcwaj+760/cUZE16LKoU0Otagp4uD9O6MA3b92Ukizsdrm8kZngJiNQF2815lmlvt5Li1KjFZD62fO3OTEjPvvCMD9l3+k2paKrj/YRoAvLtZdI743TySUYQESCKdtVjnrunds87xmGVJDQ1q2flh+3CGXsgkp3EhDmVgeAbH98wBw//ZvqmpuSONk7VcQkLMYixlvPsiWPBKQWDSlx6tylQQcRwe3K81fPYm0HZR37xhA5+s8dwGoe6+nJFnISAIZrXlcaXbdS++w9hmGlDGjCKlrZcoRfBfwiKFbf/D2IGC88+pfZldJp63LawsAsTVeyOb+G2MDxNXlR0cxasirGPvxB50Bd8//T622EcsxBFod4vVpCUBPHgcKK+wwZGDRvgS52mbZnm7WjaA9JtNlBGIDIwo1VNPqGsoBwDn7h1sJyO/8r8EblCOJqeNtM41rJyyX6+W9N8ON7+r9F72hoJZTjo71i9cswP1vPyHTkpZPTyT8/IRuJgLi6KtTKyRMOLyYZVh2Y4ag3/1q3LPpYZbbCDU0JEb2ei6hvqGsyigNsqKiCR4MoOHBLwcBdfftP6i2yIpttJyHJ/RCXp49n69DL6OuAwx9lSfV8ps3R5FiUpb/JWsaEz56UePgePf69Rs7HZB7H354y2MIQFr97Q/XotZ6t9M51u3oD/3Hf/iLj6Wlh2yW1aImsvUgOEoDVyuKGzXlng2045/eHQSMb+09S7eqSWPVcWFNMEhRD/Is9RIkjMBmosTzu12KBDCefXopZxqky2dn9c7dXjbT2Hn9Z3/vXkZxWMrtrZRtphUW7ctv/lebT28w5iUnuqwCOdMVlFl4UpeRs56pViOaR+vCjRje/FcCyO2f/sfsGxrWslHdfusuV7bKNR2sXkIzAVQAhvStMiqZKrBEtZmaG7f35uKKdeDOP/57v17OUxDrdfBSd37YpN4Zl/zTQQ94/fObg2h2ay6HHysUUa+9V8vj/TKpb9zO4fOBxHXxg5hI6O1dI+SYPfl/YSTfeV1IOf/R9fnVwDnzKwu/nGkcPTbi3vXyimjHwTOy6ptTVyNZDz64gbmqxOgP3v7V0zmgTF5Sm9YnbkfiX77M7/76n/hYD3LbD//zX/uSL/WzdT962Zez3/67H20+9oPX6fyr//elI/vZ/vHL+fHP/pUquby3f6TvgqOuF7x0x/HHIspMe73V0vrjzz/95E8HK9uIS8viJfrWB18c9wod337D9OSk8POzhd9+HDQs3PPzsXPMTh7v8vMW+c1D7Bct0W8lOh+/LVDf4FHPNCZO0ZS9QZvcAkKKTrpdTNtbI33XFwwSo8xGT9Ri2Hv/s4sudNaTv8O2mbwfJ/igSyWhmZm5OUGIzYzmbkPThsoYpY6V8/tfB1MtT9OL3VltQWhiVbciECA0DiXs3LmJNgVnrtUyCt7gigqB09ZE6737n6nz8RwBAiGcn33Y6N1VrMtWiCwYM8aBvIFpcWfExAqWFES+Us+KAb14YrvOXruVgJEOUgjlta0UoJNzRqdHhutOE3l3ZjaK/rzaAsK7P1bLhcvTlZld2yoVMIXX45tebzo6l7PmuPu63/zLLz/OfDZ5nNcIaZg1637qdYi0Xe9HeXeUOeo1XwrQ8InC6WF869UqKYbl1+sChPd2k8nhiT3m6DreDsDzO1zV83GlBCn8/qtuSGePTmtCicWrt7Ci+PSwR2pvTnHNWn9378fHx/3VPz8X9m55nU+2UmvNsKG8HSyCa5jMTDJJmcC9xsb4WYqsWfNHe8NwerJcUghkYZpKGYPCNlGvXxt1Bbk/FZLCWx92NH3+9YiEoNZb73Xrk8f7h0eL2+J4XClYRuzS2u5c9omaGSaFg6yt2z1Dls1gXksw24bZ8VinaYAanQF0/LjKOeb61u6Li5EoIQGRRa10CgsRBpdXBaD14QTmy1GSuuGt+zmxyiCnUSC8utk9u8hY7BQX9wQZMLZsfdzNMp/ejAndUzp2NmZtltftbiOUahJtm9FDhzSgOytbOUGrg5NVpeYwEgSEwhJEuFGtKhEIIW/fSoFn/qrhoouiiODBTmu7H6kJoRD2UO0uRClSe5KFZdOGe++ubbNPmARLc9LBvF5Y2FxrLUctmdaw3W2L1pluJPXbxcyaoH5+cnq8qma0QSElOh73oaVChF+djQL5fHkppv2FSxSu71ZN9PQ0f6wpyg/dWWKa52+fqo6r9VI2dBCaGLQwKxqWc/thNZid63lcs3ZUNESet7vGjp0tsXl+spctIHJ5/Ox4kNMIBcuXnj6mJEQu7tDMM52EQZ6N6yhddyOYxrDvdbAfhRySw1H0ZmPFNtnN+j7+8343WS6Rx70Q5qyd9mXCmmkaNrZU0BqG6ol5nBDW6svcTm2wQvX426eDbFAsOm/ulcJBvnFjFDjOV+V0RCD1Z1Gi386GLs/qaDh/7YeR49iqnD+XtxKAEBEcrmPUhY9DvYSnsQTHMoNleb2NUmOmiZhm7qxZm5INx594O60GYJU8/nw/DERr++HsaUSazeu0T10uL8KAZ+ssUXqm1vk4jsx+9rd+/uE1OFMn316hbcBQkIZty6rlbTB5zViwmEbW9LC2Zctzr+au29xQbJuDP1/sRqIWmJJf/XkUDq/neNwsJnj3VgqI4TyCozkCF3WKsrCY1rHWwU7by2NkkfqKtlOmrdnsOENPnx43zWuzqNGQWjMXRkprM7vZmLMDbOvsz7FYFIwaYPX7v1oFmrUvvex83GPS8vDaYpjocl2Is20D8myPEknbNdPjkU9ajtw3kU2Wbdbk+NY3u2cva4daHnNsNozLoSVhXDbHzpg0prIeou/CVgNy/vD/gcyc88K2dJvG7Xtm6pMQMfS9Afd3SxeD3Jgpa7TylZLOO1+l3WAm+lZzb+Zxh9N6al7HZu7BjteEXZalgW2niair8yFnndOa4P7Xn/Rm2/myp3tY27njjRujAK2XgWRtpUDcWUSMTOVrYuMn1iDsrYQAAWIwz7O87NvkZPPZXj2uzTzeZiFVUmYjiw0MYUoE0O/cvLlTaoN8sEh2P+7HPH8AspTdkToAdy/2w3bqna0E6GtqcT0FkH+zTCPLg1ON8lD1dB4/Y6jDdFzlT+4NPTzPNy+zPsXxuGa3+5DVrDlekmaWzKRAWd11URRhxY17r+REde9mFfv4xB1kETGeziSQWQ7COHc7ABetS7/nibtHjyVlaPhoHdGV4ptv34cze7BeY+NKOrk5N8to+g5i6B2thzbbPC0yLEfyeuOs2Y3MHOfX927f+OSkU1Fx5a3vjWJ6U7zeWS+7JIGUwzxpBlORnuDZSuwUphof5TxlOMiuK13pbrBeyLOEEEIWo8FkfoLJJ7vtwdqMiWrYkKQza01cnNt37u7mivLN7/sIBar9TxaeaFuBvB+gECx61MITEO3iMft5ThzLs6fzSUfpOuntm+MPg3oHiJSMQLSH/QSSXmZczy1jSBg2y6GJUcaw+vv3Hj07OIPy8cNFSML60bU6ISH2qUBSGe9uJS/ZKpdaLxDth9+4E3Yo52/dr5qHeWsAGbExFmvf6yiaxzt7kzyJsbFBidaEjSyfvG33AfLnj90pPN55n6YvJNytJxIozOsdL1vu1+OoPjf8NB8e5Ii6xe17e5V2tjcKBBKCMNpvx3z/qLQeNtdeUvLJ2WbNCjI7WTOj/3r54wsxLS8eL1P99dc7T+QXMrN5G0kw3Oz10iB8yXmpG8pbb3ZnQ43t7RmjNkw93Xu3iK7rutJ3s5iVxf//B//rh4f9FCSvmxsj5fj0nQ2DIE1dM4bffLA3auIu10mZpwFcjk7Cr9fbJJD96rE1UVhXyYmYnef6dO6Wh+7a9Vms0mmx+e4+6TsgRCCC0P7nhsm+U3vZA8s8VvRu7GIy59Za6+hE0vXjb29nAyzhFI3+oy+7BJnYQAARzN6sAlwOn5+7jSy6N+cpcPeXz2fr19/NxtQA4spJyI3BYBh6ZGC+c1hrPb1vamfvGPN2eYxzUpvTl78/u55qiCvm/C//R7ZsQbQECNU7e0nz0ZOzeRWxvnG7Ai7nvxk0vvFhplpXtFppR/Cd8ygMFtO+y5g1RJYQztWwl+cs2FpKHZs5k8O/ObuGxZXN/Mn/XmIsy6EWwmC/3q0FLqfP+VFkAp7d7gy4+81+53rvB7NqXc2lqlUpL+HzcvN9X7Z5XK8+m5l7pkWamMcVCTHA8a/3b/Y2aGJQ5y9/u4w0UyvcEMIa9u4OToCnR/090xWiHOzsJkD3+KMODXsfvBY1QRNDdMeP3jNYrv5O+0RM/jq3sTx39InXzcWhUNPFJJ2jIGF0+WcttrsiDIrQePD/H7oktix7qxdgLUcww1u3VwLIr4Yl7Big9el7VYDqf37eOWrcfXCrV7VNqOTy8ZeLf2ZAwwVbM1+tCPnSfy1zbe3hHPLp8bCcpJaZCWdHKBSAM8blWFEv1quzk2/2l8UYDLh/+KwgRb5+u5r08tcpRFw+T5+tTQbxzWUH4Pjm2w5JtVy/98rObN7X1fLsxdMlOw8E5M6t8uI0LNza9rF97O53sw/nRn8VNmtes/M1bGtrR4c0mzVOq4QEwumu08XRwf63zvX6fGlnYk3knP/ui4UjSr7/5oidv6qaRsywNTZB9gd/DGHLXQciQpn9Vt93HsZlLUEOAuf1d+PrJz3TYbvb/bgfH/e3izd3axh9pxjWvDb5+mZGycHMbI5aoSBBukYoVJfnOabJOlZDWBjIRWfZ0jDIdo0OSSGNsLY+GkB2M5q21QyFDBAhbBAmqIP7AiCCks5O+cKRAn2PlmOZx2Vrn4tYw1kyd0yet0w2XJv1pdjHvRVnYfQBUZjLRKW1uYyuxbyedDodx8Fe5nVHl8ZDq0XotKNt7JvRWWfedtm+gg4tS8w2F/awdRm5y1jWhrWzIgvDco9odTWroRnbvOZ9r6dOKVxv1oIJglWrHZQd5juWk0+uO18TTqKxB7NbNthsbcZe2pnWLDs4Fi6DRIuwxkbbtFjzPp+TzfbQvK6WtZaa1CqrmW8fvvjau7VPiQoa3Lm2doe2tu3WZRaSnRvLChnNmsccyZjb2A2r6bbeKKc6Pc3m6dMLgmSJwnzXKPRms/nK1VIetzXbbJtp12y7mde0JBtqZ8E062qpnaCXsXWT14UY0vNRYTOzpswajSaPcVai7yRa9oZmlglrSIRhm2G7ZGx33bMxOziLbnAWTdPN2EhJbM1s3XZktOVt8tDhwcbSvF3LvEYoQuz7fMPFmlhrjEJwdc1094o7s7Zsukry3LRzj2VeZ4jkdca2agXLhL0oL3rHfHYZGpqkKeS7j+lTRhOsmcfyujbcarv3fty7TMPWbDFRL5bWNDXWNq8HMWNCB8bI+6hEXse8bx7XxPJaO4TGvsPM7HOPqXFbw+IM3WZKZK6WsMG4xlTOWsxQWrN5bKE1bVFhGPPZSCSMeR55DXmdMdtmM8w3H3Yn+4ogXea1CcuyVNhtLCXIGB8eq2QbVnJmttliNQ1ar+Rx3i7I09uHef3M+ycz5vuwbUxfMdUatwcMTVPyZKRq5Hkf5444zmKbxdGKYdt8uiPJXuarg3zFZ/OVw5jHeQZWUDgg/BAAALBLAJ0BKgABUwA+USKNRCOiIRQpTzQ4BQS0gAr2T+X/iP4Tf3X8m/3A9f/xv6H/D/lf+8XO8iWfJ/uR+I/KH8tvmX/b+GPyI/uPUO/Jf5l/hv7J+zf9p/crlMNi8xT2w+x/57++/ul/dvUh/oPyq99fsb/n/y0+gL+T/0v/H/mV/ffaq8Xn7d/ufYE/lX9N/5/9o/K75DP9L/I/5P9yfcr+df5D/l/4z4Cf5L/Vv9p/fv3n/f//5/c/7G/2+9mn9vEL5kflEJVLoEVVbBi/R2lhyF246aRk7wLo2JtANAuonsdvQgwaNa36EAdwT1tGRoR5i9Xqw/VLOmcg5vm6opkVVlwlHqROuLTT3Xr2C/o2WapoMjHdK6a2civARZ3Vak1YN/3zFzbyiEvkvri4uWq5nCuk7ObyEK6dUKbCwa7jpb/3+eCATkLWGme8ck+Ccw71u/8ngpOmk5iHHozi3hL0kQhPSEPiIF+iKGJeKt3T0b+ywMzcOHIu/fCD4wZ6HO9hq+YQsDCg5Q5B5dH37+5NiAzzfoF0YunJlI8fupVrTR/wTlZI5NIp/1rnkdMLdJ9TfWzokc99dRBN3m2cHVL3Cgw2GWm2flBDxOz7GKxLqPIWvhyWbnnD38SQhCJhg50qcb+InZIZMwYwH1hgF3+ZB2Y6LOlIZrjPO3Au5g17vhF/GaD6JdQU4DtsAjmsDKvb1TsJVL/M5bdxB3AdyKDFgA2c4bZ3ZEgcLRAD4ltJooz/IYq7kyK0ONLUHkMxAqY4cE/f7+Loi+SJIRooKoYEdYtyA1UI79YU2SQcXCLHnyJClm8AAP7OU0DOyUtapqD2tvpp/VB8V+Mp5XyZy4bpanZSMvnr0JX5mpReT33NXz+D6Z3x4qRCe5CKQqjYbaETSaD11EAoXtmsIS8Yt/XFkpgiYdQVPic2nMG6l6CEJCBBYEl5xIfy1bihPTCLYR8lY8xMG4WAVqPoZADxNyX0xR/XhNinOK/pYXQjUjUECDgWKbuLkNl9ogKVyEX6/jjm24PVYlYKcf/zb/PGiw0A5y3kgHwl40RMDOIG/jSM/IbnnzeUvoOcog9NIAeB6VFrt/xuIw+bidzxI1dyOtA1s8qDGeP2n/sNa5Rs5K/7sHJR7WtuW49fsxKivCxsG7zVZJLGt2EJHBMEyLxFe+wnybY8iGbDkBwKCv0dE4U8pwmpgaj+sC1yziwHpmXp0zYfWnW28zomhtjQfTKh561Wr4d1NSRZWNDt+vM/N6jExvaKlqL3b/71g20JdXDW19d98aFSU7rrVjwY1rpaUSN+t+R/h3mgNH2FzMV92wA1aBnhCY9qtZ+nI43+1HhMFtKpNu51Y/h4UtJlFdsiw8AeDZIBqViU5V7J3oIbl8IuunpiyG5x646SE49U9N8afeC4jIA7Hf/DvG4BTUXoEFPDG2AvrcBY3qY6DlrI/sfyK00KCfzrVIkB63cL++XETxjTZ76BBBb3+jdkI5+mo0qVCCvDu4Gp4UBAIlAFd89XqBB2N0NXk/Bafbo1XYlbmhU0TFYNO+71TL7D8oExosKHfnmVYliLsJKKUy1Z9Piw8ootlacJxFRvxxvkuoxcJsaHh5dS9H4fAys7IM0utR1E5zq8Y07sSv5mt/y41LfFt7J7RlAdJWG/oIn8h6ncDkc0dffpZaPSn/tfLpStwfb9W1J1UcFK5H///Vp3oEYPl9RL29yx/BfMiTuPDJeoeyucmR9KVNvjZJGG70fJ0MVXgIWt9BuTg9jJ4NEPe1+mX9qKucWj7NuKoQ/GFBLYPxbScCrRLCCyf/gnE07+vdQuXdIZP9PCw4d4g/7ZpNcRRu9/JpQdnyMa09uaL8BDgDtAyYuW4o2KPxDf32cUy7fo3WPLryuBXcdYOiaZw0UOqjfI/HqzhpYWT/8GWNPpgnwGoRlq/kKfPxFUzfOg/4mNrVKH/4Rvl2cu8hfnW0apEm750GpSVsdgZPLEwkkgYFwgpjql0ZS4ABmNYY1EHy1rL/T+nP6Ucd/nQCJQmtke6aHO6kEIEfvkx1xQPy7OS2VHFIgsshQtC12jYFnEUqwfN4LzbRJk0AY1wXKYNuTtnZCk6m+Hsr7bBKCrmepqqXrLZ5xbmGYV7GPu1YBAthI/hBE6SwZFns1c14CznBZRfQUdENqWSY/3GPBwZXhtvvNFTp/rNRgXAv+CTCvKvn7TBhQyQusaVD1wPcK8PsEo7cZKMmLeGDpiN4GmG+pOrm+fuDU9gpJ2nT00oC1qYdBzuJH+M/0XcYazSkOnf34fxc0XYqVIuR/sWBSPn4nwh1sLGrd+cElPyKGEBvymM8lvV/Z0pW/QrwuKVke1BvlJmt/a2vY0d777oTTW4xg6ezrQq5ACLDPMeGh0nWyrXORF7wTx/rTyB/3LtaiL4pyM5cfQ/7/3x8liWka3Vpq5mutrqDoPDwh1fBkt8NFLeFpwdlVq+baGzEFNdz89PBWHQOOETmMs/rRn/vi4FuqQz/RD0Sit99MxurZYFNVu6TXFP2yQkmaOLll3BbR9Lfxo9/OfnXjjuoHV7geOlgiBK0V+Fts02MKbhTJzqWcdK/E07pAAezxq/cWKgo8i0/xc9YjVIgN+HKVZoQgwKrXwziT51lDqiBWjWYz7c7e3/wt3t4RGBWqorv7DNQhH9HGJbFV4EwYXZkZsLT745n/JB1YX7OFr3tnguCJVyZEgJG5+2GoxAbtqXy7txRhgCwVoP7ZA+JU0q+7YseKdYy/4rzuKql40C+G+gudnmgYLRr4QXJHtY8hNs2UJ0tYigZvpeDtnDTgNKrcRssYbFivLLW7ofK42NKea+LfSfwc19XkWpuikBXl9uleG3u+MIDZI3he4kP7FLU5gumLortFMHdxhDTxUSSM4CD5z8T7FvEQoB7Zre2sFNxQ0gyzoyykLN4MXCAQFuNTu+q08ntI/Pwuw+fRmWJtd0BVc2NaNCtsQnToCVM7T+XD/nGQtvufzcKpsxASpym1NQLu36jIHAFc0+QzLpDI9lFU1PnGySByOCMWsm5Y3VqliGJMIMDvdRYAiX4S9Hzu0mcRviyDJl8ksWCoYZ/f8bczxet72f6fhWOt4kNpE528bUHVHhhMc4GKAKU3uYyZhBfgMhPnNZN5VbiHJoncaTF69iA10574dYYwBifzJm59vjXrtsjgnXhuzV9S6bKyuoYBUEvfzr+D1lAXXWNonAv6l5DE3NIbpeP21UTjoO0nGDtS/HxuXuYM5nNkITO5RxqdfuET/UPX3xg//E0/BAATK+pGHzU1sJsyCoW1x1zdiAA9pFLrkmxH5dMSgkXkpCx4Wd8bWC/KbyqaYZYspIrpyBGlO+6t1MPsLa8Apxgdg05bpTCKWIbRRpiKoeXxwIvqHjrMi8yORAtB7I3W/bVlnjF+Ey/l9i7Nrs3CCnoagV3xL3xP65YNPZvTx24k6o2d51GgbOKuqwDIG7mAxh6MXTSPSsPCPCoVhGxKSaA1udVpOb3LYnkF3BEYq5u8d5z9OQHXAfXeEUSmCydM7u0ONt1nSu2O5y9Q14H8wqUhAPu+muKIVckJXhBdinkEqCQ5+rsUcVwzeZmOlTGwxEKjInM4//jsX6/51FHU1vk/5THeGCztZixHHir2FJiLQud5HzEeXwSim7KH9KPq5OnDcoPg0alj7b8/OieCHfEn26RLq95xnQxFIudhKPlFedxvmBCDYSgKlwoUKQmniAhY/evAgLd+jnQwZZCDYhhC42GYmUKzAyGRFtDwbmRWYUXXProdFuygrYhRCyOibajCvwVPCuFt2hggfNTOrcjX405O7SshTI73+HtNa4PksVZ79ScgCL1gHE/zYaAQtVaNdHdhXdZuR0ZLBL5FDdwNUUY0Bob68f0+4RQsDF0jRxua64HIdlddUuVqLsH03DDaX+q5y2GAuX8EmELTbsYIeKugeC+Uh4qmBf7aY+3hKOMda8ylsWHkG0hXcy4SYqqHsAyjbSDvItx8kirVgPd8xmHtIdI1H6Hxzy0Tft73cnBztnYWMyP/I4JZR/BxhPFie3qWGHpQgXBygkQ2xBFQTK6szVhRpmr0YITySzv1rb6dj4ZjjhcGaldBrqs7Vmxu1ItgSOy/kK3Lt0SWMB0PAo+hHOBJzsQ1G6vYzuB4L7/vHL1URcngDAnTxpnfs8c1DLtU6WIEF1ISpI6dQbpyXM4grjv+477uPXY/T7iD7skX+QMypzm4ISKzuQnaj6bbrIufY4mg8CvV1ttUtYBGk6tTT5/mofejxO+oSqpQmtZDujEMdS8qKGsN/N7ivGMm9EoiKILy0W953uAP8ne/VB0uENm4nGSwPQAv//S5Lecwx5y9zTxh/yigNnPaX4fywCu6vUXjmF1JQhb6+CWWyHDccUuOVcRrMwNYZqQ/mHPwQ+9rWcTsArgEH0kGBbMczDFokkHEL0Af6hcUpNBhSimYrJjod8yzZ4D31LM9InM7n47h+43N22E4qPzhqhvlysqi06yw66f6xrpXUgwdaD8kIDvm4CYJQ7AFB6iAKbpH0xwWCYJeNAYdfQp/BxQ+2EQzRfqRr/I9SL6ajsaAXjO/gKIn//0hmEsOEF9GgnYKdoQ9M4HFszrFEqVz6kk55QZ0v0ob3wO1MGtOW4a5XP7wwViuCVesb8Rlx1od3h0rtguiVmlojk7yiCOAJbVdRCELbdVrO65h/PNLuBQbjGrrKynLxvOoZ1uAaXxFKHP2uPpwRRzwDa31kG+ybiygNtN16M4/7L2UDfQjWEl4fJQsmwuceIbGTd1zCGMApMKHz7nRpOOS1PE+nyMUhz+1WPy+BEI0+BaREFX1Wk+ZEYZEE7chSn2KwXUqLQoSQOE5Qe0a9jq5+AOSAFjjtLTEMevwLEryfWlRddrgkcJI1Tf/qa2W657yavEa7DFGholvdlxLaMFgoujPNaMFpNfxGU3EQ/E+gLT/xQh3z7KZWyi1zlQ/mPEcGwviwbF1ILNBBsM4grHJOUg3JIkgi8xw9JJHxLIttCe/ZNhpGrjghLqQ7dvqYJ+FQdEgOvIwLB5OuIGzb1iKCIg/OslipuJuOkAi1cBfVECXzUKpzUCsPBWoLFR6ctXaRvSeKl6QfhKBlBbR6cqAHGoJGnAPoVsaco8Zt88ChT1+yN7gdSzfZCgkHIQAYRpphJhBWL9CqOwiqh82/vHnK3Z08TyUOh/gaJSzKIj32zkOfW0H6tO3OTJgIEt5+SslfWslBEN2JXOXBHJQmoQiUo/cPmlxhvXucx5RQ2otJbT7CZZkN3AOeaRR9LP3OqQKNFqZhcMWd2qJhGoBWfPCJ0nGpiZ/7ke3Pef4/liV7WRfIWeLayCrdZoH9LQzg9PiOolCkQ4eQWuwpWmaRiQYGXutsmBKulmDuc0rI1c12xSWRI0brEeDlVKkW5vD62FC4ugolX47wBh6ZZvf7rLaH6Tgor6ILNFXQ5UfCqJJ+8e8KYLOY6xr1Lh4GW4rjIIkwGrZkbP2+eH7BEs/tnem565gqzJH/8mBlBekSLBa/QmXeS8ThKzG3QYjXDT5JBjwjO3XIzX8L/J8Amnpfke6tadRCigkc3eTnz26Z2JPCz/fEEMoozOPG78gNfy4q3Rdv/2L7C7T0pZINt9VO1CQaQr0PuhGXXhw9GJ16f/01vO75s4uFeq5IaX5oyr0jcj6rFEbW44hUcc5DlKImRjgsOWVfQGC2r/iEWWVGA9oggA+V1LGgNCfQX7TjBguxe0oodNkzjul7LZPvJoICOVK1paRH8UB35RrBQwQsfCTLBgFjJDIHCRAAAAA=",
  "gfl-polarized": "data:image/webp;base64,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",
  "gfl-wavetech": "data:image/png;base64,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",
  "gfl-isomer": "data:image/webp;base64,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",
  "gfl-dual": "data:image/webp;base64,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",
  "gfl-longitudinal": "data:image/webp;base64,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",
  "gfl-continuum": "data:image/webp;base64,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",
  "gfl-singularity": "data:image/webp;base64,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",
  "gfl-zerocharge": "data:image/webp;base64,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",
  "gfl-slowshock": "data:image/webp;base64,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",
  "gfl-act-01": "data:image/webp;base64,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",
  "gfl-act-02": "data:image/webp;base64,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",
  "gfl-act-03": "data:image/webp;base64,UklGRk4PAABXRUJQVlA4WAoAAAAQAAAAOAAAQgAAQUxQSPkHAAAB/yckSPD/eGtEpO4TDNpGcjQz1+9y/AF/wRDR/5DASQTkqZUhaVDrnAhSzx2ixuMZx15L1G6X8gP/+/+fb/v//7Yut9vdSRosTco09fCct6dt27Zt27Zt2+brNZvF0MfyaKPG93vuuOGHpI8mi4gJQI9pOJHUGkXbjGi+bTPcxANzd03Emn+pZLYb7MiJnH+zqDQ8sW8QGDNa28GVhc/9OidvDn1wNj7oAsAjoug8/omTzRa9CUhy9yMLTQAQ9R1d+J+KuT9Z/aPx7C50J+0j24YAwDX5x6aMvpnzd7Y3Sv/+xj3DRAeAGw9KkX4N7rXQWSfRq0fH3LH4jNWBh6dpnyITgwAg2VWe4v83nQgtrYkuRiZG+0KG9gQABPK1UZEKmwMtd01wDmD0qXtjfTGSUwDAajvnFpg8mLaqOw869UYbGH/0kyb03hEjkb7KVEDX8vujzNg9Bb5LFGMJRYLRh+0wemcNTw62BQBEzEAnVhRQQIcFdAIqrIjau9Dd75xnACSBSgCCTsnRqfjFJusdi0NCEkEhBaHozmylA6HzS17P5sPfTWXbik4BUGwcSRJAgt16cjXoUeK9lRPP3ZZXrXquIUE2kIBKAJDGu/eY6K3218rrTWvv/Oiv3vKBb1cJuntEggKQYumeEfSYfO5+Nhcsw1/5pb8f08eBlSv3ovCZohFABn797aRXyNyfEwhhZMaGCZ/lbuI3zScSzhWFEEAQ95fhnuG+kz5AFSOTya1jfiJxt5etPmgKgqKTyr+PKD0jDyaSKBqFvrZeuPsL+F22/vDkdFRyKgGicPlii/QKI/uEqhEChIqNx0ZSuMsoAAWCglLI1c/Mmj3D7lGoIJDcf/DvAYHawpasoUOCUFz48e+fliK9Iv/OPQ3UqyMgk883Fxlzjl49fIirKgWVqxMHQg2+CapQyA4lcSq8RaJwChZlPz07FvDKedk+5FAKqaTta2a9zTqoAjBAMVNxXwoAeiJ1dBIQS7OaZDhxGI744TdumFcIBSDTJq2UPABUj6Wue4Qa2Yl5EigB1HC8mluggLzXJJNY/P+7QbP//Nc12VAAEMX23KppScUMbV/lORXx7PzAnoTmIRQfPTPX2ksEUU5eVF3Kn3Y/ai3cei1aTlFCKFID85Mzc0yPzRy7YVED2kR6RzB/F9BQ6yIXRoSAYvFalRO68wWGpqTzA1ZUvUpV6lntzJNe7GvlP5JovqZLmDNGKpGiA/xylKKTANff11YsEEDuEwPzWvKP/3Dq1RVZioyJMtSa79qqVMl4Ihs3E35r7Goj0QHAfV89AyIBT71d4oA5fvm3pZxIaNtG1ZRXt3i1FKOqkvbqwuJMaK7vNUa6mR8+codRgEib3f6FVROumbZAzWoSXkjCaVcKup7VV6JlsLbSJEnqtrvhzr+iEwqE15DBvf8yzPLxUaiu5jANzPANy/CiSkyEi6GyYzY5j6lbztW7of4HKtTA9QXFneK5XCbsmlbVrrVsj8P2cDrKKlnXyK2srvkOnX70pQfVmt3wlwuORgOhaSIhD1em6NjVevFHF28cObUgI/jrYY2ta7pzbCWR0C216G0nhVs2EP9NDcxTRQGBWNa3rTSK/j9q1eat169cgPuXPJh9CHUzTAB41X8kHAflbqjvf+0HH0UEpZLedYGnP7d8DgaE59r2tfWVBqS3vqzq6JROMF055V/g3bAWmZmNWUDA73z960eNcDkg6AzcXJsBwmfYUDDVA+hGbOQhj30gZMCplsSpRHIFG3LOsUli6IuHTo3oG4CvNy4vTEpFFeGxZaxV5AY9Zcb6tR/WNip94JbyH6e3S1CRNs/+1+gL6Ikv/+D33dp//9/iJXumMjfIKUjpxyGJ/jYqq19c6PLbQy8vv/O8IPVdBhdi29/z6LPk3uKXvY5Kewzv+56dNsfGmBAjqd/1g6qaSmHtn2t3dP70S+b2h91eIRDivr+p9I5EpnZtnxoZesSL4xut/nLqmQcVSamk+UoflIlXv/elb3jWgwbquI3NOya5Qgp1emxhSm35vdK2v+AB42G7weqtyEbdG4u1zHNf8Zik0huFGFsfNRSyB8EMztTbJOGUAlM78KBhTVE1uikaSoVidxltVMe1WjumRAkgSRchly/NWetn5fywFpoe1jcXe6xR3jItbLVVKRv7CCDRLVg57u8k2ko1GlPMp+zRNkXCmenlpQpDIVrVVdxG31Wd3PGsf8vlxbIvedbYnFRC97p+dRHPYn5h9T7cMSgIE7nguL4f1VZ1VQq72G5mZwh6KJLzZypG2a0P323U8WVMx4XCoXsd1mOhc8N01YQIXE9bh9yc4Dxeclq/fMRgLFRsczbXOJOvrT6OiPPBJaoXW56PJojL0UNFdeOU6MNp2fKYF7LY31rNA5NOMVg777QrUhH+9WxcR0+JsbPNHDrYOhdC4Luxo0LfFdgFmTsmvSqk4+i6rvRIG0hNnHT8fH6I2jIPmZZhlzUqhavthqsZ5JSuUPSYaMmp9rV125WoYy2bVhEETmu9UAqEGR7fHQvQe6ryOVqs+cyrgCRTllsVxK67Uo+MDMaoRvoASM3KoFbhjBNqaIEvAaJa6V0HSzUQ9FVQRYk4nsIZYxBSUKqFExO3Ny7WmUC/iWzeSMS3BrVijbKWPpLQo836tbzP0X/BAtc2J5ICA+Q4TRWWvIrj+QI3pRDCMayQZbYbjHmex5nETSsYpQqFFFJIIdFbAFZQOCAuBwAAECMAnQEqOQBDAD5RHo1EI6GhFz8cXDgFBLEAap7gMQYX2EBtgPFm6jHoAfsB1gHoAeWH7F37M/rx7S2aAddX9j/FDzb/DviX7vlkfsl99/MTkf99+oF+O/xz/Aean6X2QdXv0v9gL2G+jf4z+o/ulzHfVj0Vf0L/VeSr4MP0f/G+wB/Jf7X/y/ZA/ff/T/kfNH+Wf2z/n/5f4BP5Z/P/91/av3u/yHzd+xn9qvZU/YNe24rqgr5DoDTXZuta4y2/LWsT6jRbxMI9L9nbYn4SxlTCFtw4H0JV3+UKheBwlX/MevNzkP5Q/yRWQACvIojG0pEeDKDOdfeBrxy579a974YgXPkZm2W69o9xyvvM9v4cT3y8c49dJB5ZjIK6r6OsAAD+//Qbsv3mdZ/Y7F/GMwx4Pw1iPf/+dZH5+b+3K/p5L4wzqU0fFTB+Wf4uef9eA0ohYC+wLIyKGd/LfERSVBVphIDYZEiT9v+/IdvN3RWg/ntBJDZJ9sEd/i4uGCgY7RpTphBiO4i0Gi+RBhX5v/JvZfwvr4Lr7/stY1xMOHEfRdzLm4aXvod3UGkW0rBh1gYGhMOtKp8McP+o/dmxAW0fNpubH2U8/xldSfOgl78FTjNbaBj/PBo/3KBoB4H7tpfZBFTXCxsQSiPCVvyjUn6FjSWUmciY2xNHjbl0N7hTRVSQuzbWc0YhLQ3PekgX8q8nQqVX/T7fYMo0CmbgxLZepoP5WLkCqpka5nvkhBC2xjsS060XPVduokI/VK0f1BRzRtJKDZCi/KG44YfDAy90U4PFdoLOBvejfftpwFzJdOQ4wH+XJu6DqFv4kJVAAnGqXG6V2y01cCVq/LQuxaomKoWd7pL7WZPP5XVZOhXqhV6anYIOnIv/l2vozbPFoX/55D/8TbJve2HDGILUJ5RNGkieEyNse/0e2U8GcdxcGk+G/pVTn4uA3KSzIzhmGcHwH5rl5RCNUt5dte0ORZMMcPBfX9hHVFL5mTqy0GB2fvRHeuTuTkxW0pvn0x+2SqjirPImI/eKByf7GX4BmLS0ykkF2FM7r+O32xYPO1D++SKlGfGNzXmsDtEc8shppeOueZkgoxnCHE6RnkfPS9eDNbCN/kiFwH9EhqOa7ghjPWj+e7b+QBjOBWdmCsOkYUIsYc7Mqv88JwCbM2cMZGEVoghiu0Jt0jtpH3IlFxtDeWrQtqN5gHC1YvfyLvTHUMxABO+n88aYdnbdYyPR1ncxNb+UIcEERCikehAoLYXNsx9rRy2BX/NflUVZ1PT2kVfeSGaJQUUoZlhZSMSLB+ACr/pSZq5Ezkt6xvF0LlX14B6vx2RWcsvIKUvxtMt8Ni09fU/qi1ABSGsQpNXk+9PaUU9aufVBP7O50ae4+LEnxTlcbd2Pq3iOSCmLJwAfgZt7236BMT/wbOWcwpfA1ukfdEdZL15/XNHZ8XgD2HA55DSyf9HaHnA61M+4P55Kg6Aw/d5ceVoRQa7phtDELRdekf89Bivk36PJgtFVSEuDocCRS/Tng/I4HXJtJTjUx/uLWIVmah8LfIwaxbwKGGejc/XCOPZVESXCxl8hZ7Vn+1yGXJVj9Edq2NnGu3e/dWGCzdfj1Le9QotRX/u/U8Dk9kymNVLXhlrfoI9mlX4HD4lVVHa9Av56+iDxHOUCO9sWRttz55RtOSz9NUNP+5JZz/zXfoqu3yNcG8wBJ0PXPIJQtA8Xsc9fviGOxQLh3A6khs///jsmzPv/ISuPbEF4RI0Z53v9noY0g+M2AjfbkH4mpWTx5ei2s6cYgZFvpyZ8JwMpyPjidc8xclwL6eeHqjnPJ9aV8xPnB7hGBsv/7j0l/Eb/Dqh7Ruee8NT+4NZKBnibeA2bqP2fYkfSoWd+4Sg8Bwn/gmvmJiWmtKDebjUE7KPRK+BRcOpT1qEb3HAyk3/YeiXtfJ0jYi9ypbElMdOgFF6eOhmugFjNKcpmz8qT4eMaqtogCxRg2VnhCrCL6qACYBz+5If42Zb3F6X7R+awg2tz+0yedHqitUyjz8BhY9zrEfCPBH5/epFJl31zWdv0S0JjYpUX8nM+4W6apJOcd6tQT0WwjxtUuSLN07TzwMd+Cl2PoQXTLYOetwnd5oMditiTM/r85709hLKfy0rvRwjlgmpQW8jje9VtaG3c93ZeO3QKIdVDisQkuCcoHxL4WPZwKGQUndYldyEqs9t2igh7aLA7F1j8f/5/7B2wbF584fJutDyC4MgTKFvLLUdvPT2lPmjcsgZEmr5P3iXhEZ1Lt4caXZb8XQQncW1TsyF82kMI2J46i1k+tr72BWZ6Ydnl9XQveUKwUz+SpnbhiY54FqUFzWCNz448B6WujOGACFsOt/wW77+81wUUHdPNBhTp7JRKdZpMKAR/oJelBq1yVcLd/3JXEbiz4drM8tJlSqXIBYHWHvKyGvAxst/j2Y5cAAAAAAA=",
  "gfl-act-04": "data:image/webp;base64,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",
  "gfl-act-05": "data:image/webp;base64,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",
  "gfl-act-06": "data:image/webp;base64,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",
  "gfl-act-07": "data:image/webp;base64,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",
  "gfl-act-08": "data:image/webp;base64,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",
  "gfl-act-09": "data:image/webp;base64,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",
  "gfl-act-10": "data:image/webp;base64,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",
  "gfl-act-11": "data:image/webp;base64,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",
  "gfl-act-12": "data:image/webp;base64,UklGRq4VAABXRUJQVlA4WAoAAAAQAAAAUgAARAAAQUxQSLMMAAAB/yckSPD/eGtEpO4TCtu2bdLhTvn/g5v+ENH/CYjYAJIU5JbaR3MCLth2ovMI2y7FpIUCGyb53nvO+YOnbdsWt9G2fVz7fpxnlViybNlO7DBD0x24mZmZmZmmTCMc4uyi2c3M3HBBM7OZQbJYqqrzOAZ2EnfuiJgAfKA00EARJ06YjEMhhID/xwQJmgFGiksTXLgx+1EaDCQBEeHDRQgF5DhENJAs33zsaoy3/5BqBAVE7J1Q+DBRDncfOfWpLmDOpd/yBIDn5tIAEyddOBdFToiHl6QT8d3P/tHXPtw1QCL7jysNAKVMFeLS38m988REAg8+PADoXfK1X43aO/uWAVJ4Ye1zPKb7IYBOXPUr53/pD367suceJgPEf/vjQPSN/93TAJHSv52fwrleF0rx+RfPFOtnw6di4qE1NVU7e1kB/MAbb2pmsLjZmUHp7tOiIs61zEGf7UR4SAkYIMxt/uncN5WR/6W/eh+WkW6tKrmveGrEAInSFFg6uNqDkh8UAZrAaAZz8p8bX1XD2Z/+p7faMEhXBNdu/Q0dYOWAsHjNDIRQCB4fzRESkkg0UzNXeXHzsyOc+/l33mp2UzdWIP7m7MluzDBrSDpzKYRMvQdBOy44OLH6tVfaYllQSO3F6CyR++bHN1ud1ACg8qPJS+92ZwwweCOFt/abBZrhmEk453tf8c1P/xmQaQh0+VfO5gDwdAH39F9zZWebCrh46Cg++/XHXnkuJwE8LhFn87fwTfqhTpSqaXClBA/euDEBANHEbuQYRV/1+Of1/6mXDzhmOpH0y0dofN/Fp/53i6mfPz/CPc3kHveUc9upj8OtKcx/3dWnPxXxeEiKXrwJIP7szzqfrSQ4wD3T3VoZALQ3jqpyBC6deros6VcZ4MInRHGsNIJoLKycLQG12Zka7rO7d50A0taw0igaji5/8cK2flbPw/73o72IwY7jyNziv4bu3GedEhytIQLG4ZoB2MmfL8Jwn1c/48n6ZYDv/mviADU+CAnQYJpkDnuvTz0RHaGrpxxCOAXAFnuVi4LDZkYBeOf2CED2f+rMqAB4PwRJQJGpKZyLl9zcEYunC8De+xcbwPreXH+6BGR9FAYJCwUHnAEQLR9AVaAGgPcgAHGgMQQNZuJZLOLwYHQZ0KXyuxdPpC+frOjOFeytj8+fKkX9gzRPHK69B9J5b7RDPGQACRFKoGSqZhpdxZGtGwqkG7N7r9/ezs8oty68t3XmRBGQQoR7Ri36CFagGUgCBAAzQujcxIbz0DStXjYgiYFqBUAnzfmtF2cv5SmtV/O3CknB4b7FWPTXnxjHBPQoglBAvMh3l55b6cnETAXAuHkS1tmZnGRfjYVl+Sy3MSyHZIRiCVliBfKo2Ss1N/ETv+xakSlAQIxUCB2dk097vGbZsJsAsDYqYL9LFIdvmaiHajYSDnpxwXeakDKMR9TmT7qrFVx+dohMSRIASYiliMpDzDciHMlKBcBkbTAIIdGkkOn6+Ya9m867RiG1fC4CcZRz05eLwOPpQhJzbABBCCQ79S1nm/sD3KelOQLp9k5S0t36YGNnLJ/rc52Z3KgfV6Jc8ABxtNIDyN15f7mcjgiCAggk3d2T+vRGM8vVG/5Qp+yB2MAp1zvBlVYjbK1dud4vnigipXO4bwJA5lqjZsGNSRghgG++xHr25gUp5121AoB1DU7h1OdH1aqHOlu6EUBCTAW8LwIYL764dNHq85vVthlIQCRofRTWO6frXnpGgPm9ccRuroJkWPHFoo6TOT8ObhiNml5MxWXmeASA7ipKvYnJSnRr1NonCFp1vr3am5DhbL4rfQWMkIIb94MTIolrHjvtqd46S/38qFfounLsISPL3SMbS75t+dHZPN67+YZTEgyXG1sL243TmR8hTQAl6dA6KKxWpzUpD5PmchEHenmrWl0s5yomuQNBxZRH6MgY9fZ6Uxvt1pfakz4QQHrhRH60Xt3KJdNQBbIsD/rRdmu9V81N9J/f3Br1iuaLjTOD0ekQ4SCNgzkvKgSQAak6ZlmJvbIuRyRMqr46nZ9ZavrdjUGtDoyQBw46M1mc+K04k9lCd1A7UazM6oG4mdaoovQlCAwENOnmfNqYcFMX/W7tuaYjANbjCrL0lfKb/fLpWQBIqbvr/VzjbGLlfCWUJ6KSL+SjSuyLbA8mJ0JUAgBnBDKJs1G+kOeQxRsH/zYSKjUuvpssmSCOS59TA4BS50CTOGf1Xi9f0aRbrFSnx1YdRmk02+yfLiCKoCBAAOojGbtyodEZDxsvLgIwY9j9v0+dP33zprt0McVhn98upDo3nTVni6UM853+RD3ylQzden3YKCokECSOJIKWIvHD/IFb+WQFeijd6nJ29GW3BinuWU62s4OpRK8VMUqcH6AeVysRtDLYOxEPxJg5J8YjnNLnHbBf7u4+t9vQQ0ZzMfn2TQIIQgA8oft5t92dRjRwbgXTUZoW/Sg5MwxTGaMgTmE8CuIEAIZPLrzXnLEQzGAGCuNXZ2thc8OdmkUqzk3NVVb7l/tLpckKCxNxVAksVCZq1VkVUQ9C4HA0CVO1+C82LachKBRGAxm54fzT3XrOFbztxzlGtnaysspKPrTPWYh8krCI4JmpFwImyDLnDkHb7yysNye/sW5OANIABVW9W9/X2UgKuchbN/K2F5/ZzyYzyFQYRQ7QEJngcJbKfhaNRrGnI5AuL01NlbEzk6dAKDQDzBTicsFX6klWjVDQ3fIwOm8Hk1MKyWWRAwgENww2TtuDNkJjHOVjySjA7u68KuApDiICwAwMUHGnmRvzXAzAuUHXavkQ5TT1TsUDOtx3td7yyLO5N8PO+TnfzYolDwDJIFPA0TtxQkCMgALKygQyF80UAMBVhs5nlMyceR0tLfWw/u5jJ16dqCdudXCrv1OuXvSZS+EQdodlhYlE4ukJigE0QA2nwJNntR97AHDFSAPStury++2NdRRwUD2/lV6f6K9ulBvWnpOkGg1FiHSjNxOE4ryjB0kDAMKM7pZcmMkhIo4m04Xl/aBrqUw9djJpTV3e6lwbIe6EUXOmiPwYESFAvysEvDhxQtx/Nv1YMatZnMOR2kkrBy9nGA44e346H7XKp7OFenkcolo1HeezcckrvRmx1y/SiRNH3C9hgFXd3NPxjAB2MJQZn9vk8OWpC6PN06G9HVwpb8udtDDqTtVdqQj6LIkFgPaqlmVBVQUPakBW28TqxBkki6gynoyDIng/3m6vrMmwPdlttdtZ9aA10ewzl8+7OFeqNArmut2Eggc30OB3/rp4Z7Q6fbdbP0kOcNgCRh/bjumRM0dYgKbWGSWjEXN5PxpcuNnZWG8lQQg+CGBUhK1s/ovyK93TDSBLDoXlxXH+k54+cd65k4XuMBpvhsxRgfxPVT/xN3OovdEraDACfCAYQv6Lngi4p5NDGDZHq3uaXHqpPD81Na+tvGy+/kYrGfocs/fPbX4dk8HXfskvMRiO0cyYzt5cffs11BniQlnKJQy1SADDah0TQ8PR3ezNZLeTLI4F4dHLe/+7ic8/QyP4QAaYceMja4Wz+dQXxcvEZ1Z7z4W5izGAEnDm7d3yJHqLIb4RWqVLj4/+fkFP2OmF/5o7s/rfiwBxnGZBeiu+mLMxSLMvAzae8vyMK0Dm1pbaOHs5v/jks/3HfrH5Ibt7c+uR65OAfzObk8JuKxhg9mCHzYUsMQPFZKN1MYcoGc5IvzOXl8knBnjjk/N3zn1h+u+nZG5y+7HHALjPvLj11EoJqoYHpwEwUwsIRhj0E83k0qOWYwFPX87O38wBtj9/4dQVvLX8+beqiB7HxxfD1Nd8nv57GqsRx0nAYBZgygBoiDtbbl5s0m329rf7xc+aRfbpn6FDZK9/3mefAarv/Fd1Ouy9eNufu5yqgcdEKJQKZRY0qDmoNk7ivVpK3d+4NeMRJgB+1henAC6+9uaZMoYrT09fBlQVPAYQAJRqMEMIIQCE3qmhlcXiZa15d+U/0+GVL45l6rlnu7Nf+iVf8uzfm4s6mACDGo7bjGYwWICaGmDROy88cYEpxbE5O9felbd2v9F9jHdKq//zTV/0bMVA5yHO7PgAAwAzU6gplbr10rPXPz9noIibnXl3KG/O3k1XDOz/Q+vWLZp34oQkPnBjMIMFZhaUwQACtv7mzC2BLV06ebAPxAuLj+QgQkcRPIwGwAywEAww0NQv/+3c7XkHe+/p9hdVFHBOSTHnBHwoDpMwqKoJTVVhBc2CAa+1Pz0LSgq8gIfx8NJoaqYkEGCpmQGA5dzY6ECKo8PDTkDNABLQYGpmMANIOBLiSArt4YIZDABhNGgg1WBUUmBCghR8gABWUDgg1AgAADAoAJ0BKlMARQA+TSCMRCKiIRb+xlgoBMSyAGr0FLzfzT6x/g+BPPlXQ9RviZ9IDzD/rv+xXvM+gjeH/QA8uL2OP3Z/bH2icwA7LP5X4I/h/yP9p/Ib8feaFz1/lfQT+MfZv8L+T35nfFnebwAvxL+L/1/8rf7L+2nIqZ7+zvqBesvzf/M/bvznfV72AP5L/OP8v/Rv3R5m/yr2AP5x/Yf+t/ffdR/oP/L/nfPL+X/4f/n/4j4Bv5N/Tv+RwNP7ZJMsOS4gBUQwSbN7r4RktwxUw6QmWx0Zn9NIc89J8hpju2A5JGzEHF+wV3JHSsqjhqiUitl9LOhMLw1AFrbd+VtWIhmbhfaxNPlnJPGfR3+BpIAyPib+oUEIxY/Anac+m+qRgr6jshrNDFwOTe44+2Xn93sf9SQYFiB9FxH7YMd5QdGtPd/rjrChAAD+/haCTlcgMJLk25XeJbNbBrDAdACL83Z8+0tdxuN+cfUvSdN5SxTkGyYcZ80/WySp49IvocKNVk0Yh5GRjTbLf5NbsyAssQn+DnHY+JRqNkornajCGDWSwT0xkCiGT7NiK4fgCnvd5lApCoTF91KIBhoQYJ3pxjW4T7U52PEkO/PV/ZJ94DRtNOnOmMvKCr7DMskpM6HPO9h2prBTxtkolfxBWCbFTtGFrWYkSExH6C/grDvsHa95rRuB2dHMmfc7TDqha4pCdTKuELLoeYKcy7rrVIc5/40Dw3OBaZ6XJxpLVf2VZdbOoTPnudi9CEKZqd0r6jTUX0aoeC9sh8fnc+ilFXJBn489P2EHVdkmgOyjIspOP/XAZyIfYkS5ZD/UQvY6xPEgB79qQq8StvpVFEgJmbXzagrn5C/rap6iHd4pJYYRNX/HR6v9HaflEditQrp7rCixNffshhfYFwbMKKc9MwWPBuP5tbMyA4rv7vipz0NscoVjG+gZ8r5TJP+1yl4EVSjF6KP/nrtu3S0BI+bHqjP4TRUcyfOtjDMkZoGTmHAgIplFtdk+5DttYVbHqRxgTn6WMmwVr7hJBXzEXOJavm4XAQWwKMzg2OofPaTbbDy/5kahEo6ASHSm3NrQpylGHgNTyXal0Glh74ebSfX02obL1uYJRZlyEY4ogf7zmgNeXU6lqcJJzv4gTfC5InCr8otgYD4YFgKknGKY8UqGwQvGFf64g4t6S5gTqqhiUO/pqsUth+hQsY62jkFpRf5A9iRTrBd/PhutXkM/LPAyRHDO7oppqFAtuec59anWxRls1Plu1l8Vjf2xTJA6WBns7EkcDv4BlU014CFym1vXs6OUd07hqmxhkqjRDzK9XPhhTXjAArXm7dB8eJtdoyc7zT87hrCco8ZA4diLOESsBEiw7ipQLw4yrD5BbcnqKzkOSTJhmY9mLPurhgIxCKb77/28AMjbZTSSSKeZVp0JOOCcb6fQ7e2dz1gBgCnLSQBMBcSs5GjR3Y9wHdyTBxefh8sQf5eq7UCSl5+B40JILZfqTc5ZkbyWUzWUL+QpNMKkkBwcgqcc4gUZ38Cw18DVgN7V0CVdg5Go8ab3964ET9dMuclLbksygmlzU3XqR/Tb2BsoAW3Zta702H/SbmrTLNocbB6Jg1yxWF67RUzzn3afL0ahwP6ix5oHu/6KuXvvf8lBuHgl6ui0/0MTbW1kl/kV9eKbYX1CayWK8oft74n86R+lQsbEIMC6l2ILO74/TsJPvhDZIlxB5yvcTxv9Z6+9cUOep/43i/vywyU2UQe//LeZ/H0/+JcyY3J1vM9nWYNxeFzN5thtYh4390qrOVDbrEfd3t1/52cjZuIPj5PNOW14hWtG3Dc3wKIHkcOmZ80BCIVHAguQyFbPduXcaA1EqaUyrxI/B4gtYRUjDlyO/WOlLZPqIOxvUART296/eHkr6QXZa1Cq/G9FnLBumCXJ+LirthuEOilUvpMMZnuJcer9kVCnVfm5wKuIXA+u0ZbWdrlJmu6Jx6BI4/2vq//MSerZsOr7OPfSq9rrPM3FVeHqVg0lGD8oIDMVGwx3vDlSXKMaYLhw9HoEGB9lmMJMHcwCwVKNtWXLUonyyXQONinBOl0atnfJPagtqpx0dCeYI18Pw2epJnCu9fqttZlA95o+52My99xNCwojZwPGdLsj3L9x0M8jqLGPRIxYvXLvOSr7nkNaGeD3oxbp2e1dMo9CxzPh1iK7vIo3CGnwN5LbuCeomSn5sfijZ9OZs6REPZhwjgU+mCce1HYEIHtP/1TmjhKjLQfpNVfivqvGZTTa5uI/f56J5dO5sFW+MHT3XYXKCENT8T+WmvxYV3/CoZ0fhPmVUas7ukMxzivoONcqJYkkuhgZbV0ZotFzEDa0C7Ith4uR+LVX7Q6XE5NwC0MAHYGwjyCadTM4ryfyKjMaMoElj0trvg6i4XBHc1zC5X/Tl1/US2AU4nmXkrm2UOyMrK/hFhE4R6dqh1KXcDLnh373cmO13biPwT/GCL5vWR4fcoza5Siz1xbW4C0oJu2oEfHucQ//mUhdclBZSnS5DKnFQmPXvKNh9tUx5wHf1qH0kVAirdqrU8NQwn2uFM3XLo1vSmzQHYFPCAUdH/bwn5IazZu/y1P7WpG9Aip/XlW44lgvlvzGDNLUzVC+kCfKmMRq0PiyNpL1Ymx709pJ+a8YJ4cC3fNRR18h/iPWuNoN8PZY8X6Y78K8Ah1YjG5LXAag7crkvN7Z/fs+zR9JWIaOi6h0pzFmSw34/AiuSbIoEFEdB2wrBuXJXu4qAPw+86KrDkopUs54wjjHTk81JnXrMy6qzkLQRGOenoXJ6GTvoDn6CuL/691Ij/upiixPXyU2A+y0u4HToMRY430DfCS74lXZS6RazAyFyEzv4PXbxgHjwTbb+EnnB3TqjZWtUiNerc1prqf8do7DVZ3sH0jrfmAGP/vOC0Qf+g4GkIEJqfAiSdvzGIcfwrzTo6r3KvWEOnSPHyNWehKq9RRrVUdJhcDzV+AlvmrBiT7lZH0ugBHPAu6WeMzshiAAAAA=",
  "gfl-act-13": "data:image/webp;base64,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",
  "gfl-act-14": "data:image/webp;base64,UklGRvQPAABXRUJQVlA4WAoAAAAQAAAASgAATwAAQUxQSKkGAAABj6egbSPnkjv+pH8PABGRwf8CxUR6pckiWcoonezI1YCDAGzbZpJl78n8AeeWQUT/J+C1tFvLVQCZByTA5UDp6Eue+UtqcO1xYD7CKfDnfEtxAbiiO1+T4Z4Ro6DMQGwBSgcgYgfp0LgQAH4CtRES4Hehq0Rag7td3VU2YOBd6G7D/7ZthiRt276o7Tgisqq7p2fO0XnZtm3btm3btm3btm2NjbrGM93lqsyI44fKiqrMjogJoHIRVVUgWohmrGVR9d6rwznwyppWzbJm5p1knugwW0ve+3vc8YKjMde89pVbhBDWUmP8PRaZekywtbTQfmqP6WcicS0tnrrfmYTV3NbUUuuxJHZHcU2JZilNp9T8PrdMQlxKQ6Rurzt8wyQ0pSlIzb61euDqCSIuxYtQ82tAMZwioClOROp1sS3AeFyG4NKo+bWZHOZlCKkZdb9qCaN8iqR4kVqJTGGcl6ApTqizusbVpjAqZMKlqIjUSPwFLj2N4QIIkuKptcYbSgKfbAqiKU6kRuoaSvJANzmfklFnyRpb0xhuWchSnIqaWE3UZToDjeVGkjgnYDXRBTcLL11OaTrfyKJFsBqIXlpmuvEtUhquse7QSy63lDlqcQlmv1lKli1clSc9Y9OCk+oELjuH5AW/GOE+L2w3aoDIxatp+OZG4B6tptaBS1ak2aWB5pUHilQlXLRdjVe9EsDtT7rqkMtV5GJYmbi5hbWncfzDg8Dlt3ZEqxIuR1Wjzk8BLt/w1ekVKnJhxPf+CVzSeamKjRetKuZ5+8fA5TLVquRqVlFGMR786RSwJFIVVzCrJjzzyOjYY38OGJXL5YqK2HOM9of/CfSiSWWBqvtL4Z/Af4ZRnHcqFTQvFawqbBPAH6O5ZjPzTuZ3eYnU9L+FNK6yaV3Tu/ldKYSaHNwX/D1/tu3BywtO5nbpoi4/GYTsvvCA85Yyndtl86Ie3e/0Cn8OrnmPpcbc5JIh1IPP7e+vGwD3WMzmdtFmURdOxI0bgKtfyMu8bpUXwdXE8gv+DiBj7o8tQsEcbS7Edfs7QCvO7WV5QXIsk/lgz1gPm8XpvD6U55JEKJn7DeGnfzKROS1/oSg0zcVKYN93igCCpYmIqlzt03mISYpWdLF2RL2AqUwRUVVEruiKoEmAVcPZE73gncbgdYo69YqTKxhms0heDcNBtv6G7YPjhiuL5hrZ+lte/m+XGKlsnAVfVEPh7vNOvvnOxTKJUS5wzzu3LyhHRu5KW5IKQDxgFRDeeEP48bKzCKCNxU0A7T+fn5HumaPJTLQ3AJ4iCIhkGZOHLkkNo8hM5bE/EjMorKTCoaSY6Hz4RVfNxPpXTjk7Q2+iv0Bi4QluPr/9vVoEjiUMT108oeiIAivnSAwOxnidR7gzFsXsJ7+dBqsJ0DbAF2cSJvvRZU5my+9JDKLC71JYGiRQAMubB70pJkCbDcToMQNNGN6HGNS565CejRI2AKy/wLgoK12xTZTGgKpM4Q4xFM75m5b89VAZLAOdifLGpmFSZ7zcBBPARESl7GNFxLnL+Il9X9h2bsrIw55OAizHccK4s74BRIAIKlLCwyNOb90GLrsn+JXWkRK68OPt4xS0UYRmGcO4BCBMGkx5yaNAtkwscPnR7v7OcyWsfvcT/x8kgccGDT9BLh5AJqaaIG9+cFzQi8HFAV7ey9l0doLWkd6okJJxSbVmaOvf2+4QsrMXpfxrO4fG3tbEqX93R3FjZ8L35zFKG+/5xX//3FIoVHXKZ37cG2t+/ATA4ZVR0N0TeupYQnd5IuSUFhMrP/z0qXZ/FIAgdrDsN5/6X28so9Fg7z+Ag8Og/zoDcN5/f9+aMljd1ORkZ1TGhz70gVf8udvtDsYhAhF4zpWAH36lHYIFUdHeZS8OO3Jp751YXO0cDZcr4a/F0kg3MrXz29X1m4o8IgZgEJvh3B/+ea4/BIsiohbzBs8+HXutid6qxbPHDp6c+M6uVmvl4dP2rhMtAtMNixrPbIshRDMDRM2KEx9+XC92+xP/aovF2P3XbuAue4ey4TK7yn50yQuoRpItEptBBJHIpAgWB93cBts49ov3/7m7cvz4sXe982Ovvtv39g9yWd781pKf3ObimWfmECgsmkQEUSFiICLNhWavc+bEyUzV+8w7K4o8GLZ0jQsshh988GzAZgMsgiEgqmYRtOit9Pp9JYSgYKKiWLSImZdd343jfs+Yp2JmagAqYnHQ73WGCCJihgEGwqQZESsGFvIcmwdmYCJgxaB9dkypMWczs2KMRWNWAFZQOCAkCQAA0CwAnQEqSwBQAD5NHotEIqGhGFxOqCgExLYAZXbgf0D8Vev07b0b8UP2M/xnU57qd/MoL6EP2X25e+v1KeYB+j/SA8wH67/sB7Ln7Ae5v9RPYA/o3+g6wD0AP2A9Mn9tfg+/bP9u/aQzQD+Kdr39V/Gnzj/Dfiv6f+Sn5E8AhmR+vv3P8ovyY50fTx6gX5B/O/7R+VnBdAD/I/5p/ifBG1FOnn1M/zX/If1L9l/3/+YP7v/gPHY8L9gD+Q/0P/W/4D8YvpV/kf+d9u/ti/Lv7l/uvcD/jX87/0P9u/xX/i/xv//+pL2Dfq77I/7BrKd9Bf+0VrmLtiZNO7PKmCuzo8qoZttjwOj2aJY3rejNcM+7QMBS/qqyu2qGZPwv5lzsPIANOmvmANSk0XQRdPgRXnX+Bm9vzLmMgEq7koW0B4hdyM+qtOkeOc9mQJ7ZeMZnaNXsxgNfmYdOb8cWMbzMGFMhSMx8yWPvZXKD6AXagAD+71EAbjqtr/gokweTGTNfucmezfxsvohAWRjUPMhxBoOjsmkm93FGV6N5NMrv+k8SdYfEs/wodLAHQTNOxB2hrDTdur0gO/sxvJ/MtN58KQds456K+PtCPGOfrBUJYKSrYq9/JkgVu+zsEpRhDjv/PLzYTT9KBl0nNFtB2CJFPqdpQnA87zNiKhW88fhq9m4svx3piVYQo1qX4jTYxVEGmU0SJx5XgNptu+Q2QKPd+8WCX1TU9USsZmE4G2atTgqOW/haG7Nfg7/wUfW0YHBEark8wJPA95iv2S8QMaJ5x3yeM5xc7NTvKRpjMKI/4g9V95s13D1HsCfHom2klaG+dd7WogsBzSMG5FKQhz1DLol085HzTmS2h3R6kp4aiy8L3S0Aa6h5accgaO2qg2dHF84AYWvZqiyYobKLfOpz+0I7ippqTpiuDafJOJChAy5rRvpNGxMl9QUGooQV7kEIARqaYVut7PPINja0kzagqpHI89YNsdQAqvmJA18wG8ihzW/nUM98NVtzotjEoaMnv6bDnwE7iO/TDqt5Fb3igKRC4w46mw8OAuWv1owDI1soULFM79Kl1Gd7QCWZsXH+KdrwFSpcVhFVMT/HAR83xgTjfHe8RCjIoeLnQUrK+tAvVnPYg1yHYNOH4113MRn5/nywI7UbIVlDCaR6WCu9ptX7eUuseyfBv4bvbqRud6wKvQtfsSdlu0SD353nzw8RgxcCHLlKAHhRl5PIGE4z735NkFuNCtvIh/6GQDjYJCSXvoKoEFUNlu6n3E5yoNBy1M+hbhH05ApNhWq/xJ6EhQUKlMqR7EjS7A+ryNsTmsEWMthozI0iEW2vS76xGNyRf/JRDxNY8awOvZdUr2Hksk7gJZN5cCBMdSFDJ7V6TVnxNS1K+c3Ed/FMMlo7+4mSlXEV3SGq875XmGXvGmxRXvXiN3nMXFvJrgfD+BU6bFsGrhtHzSSfqvyiZH8KdyT4VwjmwJ42scLanS/re+RqNSDG5P3eWviVmT8ksKKx5kDDmmqfg4/5p72bephkaq3tX95srcpWuaIBZI04yt7pXQNaevRsTg+UNP/63tdTbf8Hf9hcy7VrztPfcy/0CFfTWSVwlazktpXkHLhVcR2Q4u/g97RaDSZse5dTWqU7RwASE6A6r3ygSj1i+EyjhmRbnn9vLcgBhaI4t4es9T2bL7TOIAmYdVTUb//YqeLVIZ4s91KW3uLFc/bMp2lX56sNt1a+WVbQ2cuUR1RAEcZp2B7X0Smz/ODnNQVpc88w4pxuG5/q03yaA0mNyqpSKO17nPLON9lDKd59RDtrfUGZ7TFF5SQEMomy2hSYUHkym9i5PmZ/82t6lKMTUFTYdMLiS7O/UY/UhJpvOrJubes4/DdxoZldzFC6hjC4DjHoJvBR5nKEKtarGSGG2DQkK/5uH65by/N7aswRWXs55DVQHmuAunmIEdGGKDVaTuPq/jcxIxqb9fvQvkhTjy8D/Ateou1I+hIJe0UDXW8bVt8h7dysb62PJb/My7r5744YP+mADEubNiOaU0JEZg+WcXMNIq59nepHEt5pZIj/kH2A9sq9MlaWC70m1+CDe+fw6p70VsAl/BOSrFgfuOS+UIrhjrzOZwbmMG3rRdldiVn9/8x/N996ucJIXoXU89B35Zvn0QY5Q/xPR5b2BEQCrCI1+Wq88EuBCCRoy81xmpSyqMkwy2LQS/J+gZztSlQI7RuUF4OtKOnPnv/SxDWvXpWj91R22WIUKQdrXcEp6+f3EJxwKxY4Wz3A/fyZtY8ezlt/6Dd+F4LYarnaFtnAiZjhpTWmMXemcbdYDHvEM1lOzJa0ox6WxMcb+ngRwswyG3zgqBXSdq20O9mELmKDs9tLrUv4KEzRvJ+pITfQ1vNNeykeaF+a/R+FvwiqOF+LX+27D5J4kKOuJCvV1+dbx21GbYyS+jNN/P3KW5j0/dIM7dWO9KvGu04ddQhZ1bjItk8W9Bw886TCMwp8xqPLyqwfsXkECiLicyTNUKEOczGZMcyQzC4myv5YfwFjnz1BgftFyaLznD8t9sQo9QQxMI3tz6f+Iww2SibEcw7VwNTtyB+MYEJY5YFNv/IY3C4QZttOA/hLL3NRCBL/2kARoOBeOSUFZqb6229k9SwpUO+9gbk57lemkxO1aNpQ/Lf7L04oPqpZFd38+MP0Fh/vWiZYDzuF+JrMMP1x3dBlX/au907m8wlYaSOFDdwsT2Ev0v9/Y9kv2V5t8Rz+re04sGOZi02aL4AbfHiSSIXBWdo2wThZFxHnuAUBu4yg/rw/u6xIfnDeeWoCS9w83AZv3Wm/zucnEF7GbIo0ACI5K2PoanGVSpcpLSBdr2YCeENoLyDh0HLFwsEjvJyXfjcyX2rP+86AKzXl93vTNjlYaCD6YI7F9NN9WkuwLmY6ErStmbL2pONbCrfGzaiz4sq9ABaTpbmYUaWm5Tk+CntaRcq7+imWKz2i7HxfLnaMvJqIJTkIOWfPfDjYfVsTF8FO3Bps/sWnWApcvZ2ho1TEBPc0UPgz/idxS/ss1E0u4QFIjpaWftNuqQBcJ0CuALnNah8arBgm5s2NEQna3UEO9iyhQ/yjN+f/tAp7/WgrPhPaEqXVaIAA",
  "gfl-act-15": "data:image/webp;base64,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",
};
      const GFL_LOGO_META = [
  { id: "gfl-kcco", label: "K.C.C.O", folder: "faction", render: "mask", w: 256, h: 132 },
  { id: "gfl-paradeus", label: "Paradeus", folder: "faction", render: "mask", w: 256, h: 154 },
  { id: "gfl-gk", label: "G.K", folder: "faction", render: "mask", w: 256, h: 190 },
  { id: "gfl-sf", label: "S.F", folder: "faction", render: "mask", w: 256, h: 246 },
  { id: "gfl-saros", label: "沙罗蚀相", folder: "activity", render: "mask", w: 226, h: 256 },
  { id: "gfl-reversible", label: "裂变链接", folder: "activity", render: "compose", w: 256, h: 252, geom: { star: [0.0, 0.0, 1.0, 1.0], word: [0.0447, 0.3442, 0.9085, 0.3095] } },
  { id: "gfl-poincare", label: "熵减焓增", folder: "activity", render: "raster", w: 256, h: 46 },
  { id: "gfl-mirror", label: "镜像论", folder: "activity", render: "raster", w: 256, h: 83 },
  { id: "gfl-polarized", label: "偏振光", folder: "activity", render: "raster", w: 256, h: 95 },
  { id: "gfl-wavetech", label: "WAVE_TECH", folder: "faction", render: "mask", w: 126, h: 173 },
  { id: "gfl-isomer", label: "异构体", folder: "activity", render: "raster", w: 256, h: 108 },
  { id: "gfl-dual", label: "双联乱数", folder: "activity", render: "raster", w: 256, h: 106 },
  { id: "gfl-longitudinal", label: "纵向应变", folder: "activity", render: "raster", w: 256, h: 54 },
  { id: "gfl-continuum", label: "有序紊流", folder: "activity", render: "raster", w: 256, h: 27 },
  { id: "gfl-singularity", label: "坍缩点", folder: "activity", render: "raster", w: 256, h: 61 },
  { id: "gfl-zerocharge", label: "零电荷", folder: "activity", render: "raster", w: 256, h: 43 },
  { id: "gfl-slowshock", label: "慢休克", folder: "activity", render: "raster", w: 256, h: 40 },
  { id: "gfl-act-01", label: "Activity LOGO_01", folder: "activity", render: "raster", w: 70, h: 69 },
  { id: "gfl-act-02", label: "Activity LOGO_02", folder: "activity", render: "raster", w: 73, h: 83 },
  { id: "gfl-act-03", label: "Activity LOGO_03", folder: "activity", render: "raster", w: 57, h: 67 },
  { id: "gfl-act-04", label: "Activity LOGO_04", folder: "activity", render: "raster", w: 45, h: 60 },
  { id: "gfl-act-05", label: "Activity LOGO_05", folder: "activity", render: "raster", w: 73, h: 73 },
  { id: "gfl-act-06", label: "Activity LOGO_06", folder: "activity", render: "raster", w: 47, h: 62 },
  { id: "gfl-act-07", label: "Activity LOGO_07", folder: "activity", render: "raster", w: 53, h: 47 },
  { id: "gfl-act-08", label: "Activity LOGO_08", folder: "activity", render: "raster", w: 60, h: 88 },
  { id: "gfl-act-09", label: "Activity LOGO_09", folder: "activity", render: "raster", w: 68, h: 76 },
  { id: "gfl-act-10", label: "Activity LOGO_10", folder: "activity", render: "raster", w: 75, h: 66 },
  { id: "gfl-act-11", label: "Activity LOGO_11", folder: "activity", render: "raster", w: 70, h: 66 },
  { id: "gfl-act-12", label: "Activity LOGO_12", folder: "activity", render: "raster", w: 83, h: 69 },
  { id: "gfl-act-13", label: "Activity LOGO_13", folder: "activity", render: "raster", w: 54, h: 63 },
  { id: "gfl-act-14", label: "Activity LOGO_14", folder: "activity", render: "raster", w: 75, h: 80 },
  { id: "gfl-act-15", label: "Activity LOGO_15", folder: "activity", render: "raster", w: 66, h: 72 },
];
      const GFL_LOGO_BOX = (() => {
        const out = {};
        for (const meta of GFL_LOGO_META) {
          const k = 150 / Math.max(meta.w, meta.h);
          out[meta.id] = [Math.round(meta.w * k * 10) / 10, Math.round(meta.h * k * 10) / 10];
        }
        return out;
      })();

      const logoMarkup = (spec, color) => {
        const parts = [];
        for (const d of spec.fills) parts.push('<path d="' + d + '" fill="' + color + '"/>');
        for (const pair of spec.strokes) parts.push('<path d="' + pair[0] + '" fill="none" stroke="' + color + '" stroke-width="' + pair[1] + '" stroke-linecap="round"/>');
        return parts.join('');
      };
      const LOGO_SIZES = {"default":[150,74.1],"text":[150,18.64],"mark":[150,46.95],"exv":[119,63.87],"exv_condensed":[101,63.9]};
      let logoArtNow = '';
      const syncLogoArt = (preset) => {
        /* 2.9.2：'local:loc-xxxx' 是本地导入的图，不跟主题色、原样显示 */
        const isLocalLogo = /^local:/.test(String(preset));
        const localLogo = isLocalLogo ? localArtEntry(String(preset).slice(6)) : null;
        const id = (LOGO_VECTOR[preset] || GFL_LOGO_META.some((item) => item.id === preset) || (isLocalLogo && localLogo))
          ? preset
          : 'default';
        if (id === logoArtNow) return;
        logoArtNow = id;
        logo.dataset.preset = id;
        if (isLocalLogo && localLogo) {
          logo.classList.add('pl-logo-raster');
          logo.classList.remove('pl-logo-compose');
          const k = 150 / Math.max(localLogo.w || 150, localLogo.h || 150);
          logo.style.width = Math.round((localLogo.w || 150) * k * 10) / 10 + 'px';
          logo.style.height = Math.round((localLogo.h || 150) * k * 10) / 10 + 'px';
          const img = document.createElement('img');
          img.alt = '';
          img.src = localLogo.url;
          logo.innerHTML = '';
          logo.appendChild(img);
          return;
        }
        if (LOGO_VECTOR[id]) {
          logo.classList.remove('pl-logo-raster', 'pl-logo-compose');
          const spec = LOGO_VECTOR[id];
          const size = LOGO_SIZES[id] || LOGO_SIZES.default;
          logo.style.width = size[0] + 'px';
          logo.style.height = size[1] + 'px';
          logo.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + spec.vb + '" width="100%" height="100%" aria-hidden="true">' + logoMarkup(spec, 'currentColor') + '</svg>';
          return;
        }
        /* 2.9.2-gfl：阵营/沙罗蚀相 = 蒙版填主题色；裂变链接 = 星芒蒙版 + 字标原色；其余活动 = 原色位图（不挂泛光） */
        const meta = GFL_LOGO_META.find((item) => item.id === id) || null;
        const box = GFL_LOGO_BOX[id] || [150, 150];
        logo.style.width = box[0] + 'px';
        logo.style.height = box[1] + 'px';
        const isCompose = Boolean(meta && meta.render === 'compose');
        const art = isCompose ? GFL_LOGO_ART[id + ':star'] : GFL_LOGO_ART[id];
        if (!meta || !art) {
          logo.classList.remove('pl-logo-raster', 'pl-logo-compose');
          logo.innerHTML = '';
          return;
        }
        if (isCompose) {
          logo.classList.remove('pl-logo-raster');
          logo.classList.add('pl-logo-compose');
          logo.style.position = 'relative';
          const g = meta.geom;
          const pct = (v) => (v * 100) + '%';
          logo.innerHTML = '';
          const star = document.createElement('div');
          star.style.cssText = 'position:absolute;left:' + pct(g.star[0]) + ';top:' + pct(g.star[1])
            + ';width:' + pct(g.star[2]) + ';height:' + pct(g.star[3]) + ';background:currentColor;'
            + '-webkit-mask-image:url(' + art + ');mask-image:url(' + art + ');'
            + '-webkit-mask-size:100% 100%;mask-size:100% 100%;'
            + '-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;';
          const word = document.createElement('img');
          word.alt = '';
          word.decoding = 'async';
          word.src = GFL_LOGO_ART[id + ':word'];
          word.style.cssText = 'position:absolute;left:' + pct(g.word[0]) + ';top:' + pct(g.word[1])
            + ';width:' + pct(g.word[2]) + ';height:' + pct(g.word[3]) + ';';
          logo.append(star, word);
        } else if (meta.render === 'mask') {
          logo.classList.remove('pl-logo-raster', 'pl-logo-compose');
          const shape = document.createElement('div');
          shape.style.cssText = 'width:100%;height:100%;background:currentColor;'
            + '-webkit-mask-image:url(' + art + ');mask-image:url(' + art + ');'
            + '-webkit-mask-size:contain;mask-size:contain;'
            + '-webkit-mask-position:center;mask-position:center;'
            + '-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;';
          logo.innerHTML = '';
          logo.appendChild(shape);
        } else {
          logo.classList.add('pl-logo-raster');
          logo.classList.remove('pl-logo-compose');
          const img = document.createElement('img');
          img.alt = '';
          img.decoding = 'async';
          img.src = art;
          logo.innerHTML = '';
          logo.appendChild(img);
        }
      };
      syncLogoArt('default');
      logos.appendChild(logoInner);

      const vvLayer = layer('vv', 34);
      const vvWrap = document.createElement('div');
      vvWrap.className = 'pl-vv-wrap';
      const vv = document.createElement('img');
      vv.className = 'pl-vv';
      vv.src = ASSETS.vv;
      vv.alt = '';
      vv.draggable = false;
      vvWrap.appendChild(vv);
      const live2dCanvas = document.createElement('canvas');
      live2dCanvas.className = 'pl-live2d';
      live2dCanvas.style.display = 'none';
      vvWrap.appendChild(live2dCanvas);
      vvLayer.appendChild(vvWrap);

      root.append(background, rain, logos, vvLayer);
      document.body.insertBefore(root, document.body.firstChild);

      const store = window.__DSH_EXV__;
      let config = store ? store.get() : null;
      /* 主色只在启动时读一次：换色要重启 DSH 才生效（与 cyan 一致）；
         2.7.1 起界面比例也一样，是启动常量。 */
      accentHexNow = accentHexOf(config);
      /* 2.7.1：格阵几何在启动时算一次（格子大小 + 界面比例决定的间距），
         点阵规则跟着它走；界面比例换档仍然要重启 DSH。 */
      gridGeomNow = gridGeometryOf(config);
      /* 网格点阵跟着主色与格子几何走（CSS 里的 data URL 不能吃变量，只能整条规则重写） */
      syncGridAccent();

      /* 第58棒：视觉增强包的「动态主人物+」用 overrides['theme.vv'] 接管主人物时，
         本体主人物（静态图 / 动态 Live2D）暂停并隐藏，让出生态位；接管解除后自动回来。
         ⚠️ 必须声明在 startRain 之前：startRain 构造时会同步调用 vv 目标 getter，
         之前放在 applyConfig 前导致 TDZ（Cannot access 'vvTakenOver' before initialization），
         parallax 整个 mount 失败、只剩默认静态立绘 —— 第58棒第一版踩过。 */
      let vvTakenOver = false;
      const vvOverrideOn = () => {
        try {
          const list = window.__DSH_EXV_VISUAL_PACKS__;
          if (!Array.isArray(list)) return false;
          for (const pack of list) {
            const o = pack && pack.overrides;
            if (o && typeof o === 'object' && Object.prototype.hasOwnProperty.call(o, 'theme.vv')) return true;
          }
        } catch (error) { /* ignore */ }
        return false;
      };
      const rainControl = startRain(canvas, gridCanvas, () => config, () => (config && config.vv.mode !== 'none' && !vvTakenOver ? vv : null));

      /* 格子大小是即时滑条：不重建视图，只换几何 + 重排雨丝 + 重写点阵规则 */
      if (store && typeof store.subscribe === 'function') {
        let lastCellSize = Number(config && config.rain ? config.rain.cellSize : 16);
        store.subscribe((next) => {
          const cellSize = Number(next && next.rain ? next.rain.cellSize : 16);
          if (cellSize === lastCellSize) return;
          lastCellSize = cellSize;
          try {
            if (rainControl.setGeometry) rainControl.setGeometry(next);
            gridGeomNow = rainControl.geometry ? rainControl.geometry() : gridGeometryOf(next);
            syncGridAccent();
          } catch (error) { /* 单次换档失败不影响背景 */ }
        });
      }

      /* 2.7.1：每层的基准位移（px，targetX/Y 是 -1..1），配置里的 strength 是它的百分比 */
      /* 组件层（HUD）单独一份基准位移：不再寄生在 LOGO 层上，关掉 LOGO 视差它也能自己跟鼠标 */
      const PARALLAX_BASE = { bg: 8, rain: 16, logos: 18, vv: 48, widget: 18 };
      const strengths = PARALLAX_BASE;
      const damping = { bg: 0.05, rain: 0.07, logos: 0.14, vv: 0.035 };
      /* 层名 → 配置键：格阵和代码雨是同一个壳（rain），配置里叫 grid */
      const PARALLAX_KEY = { bg: 'bg', rain: 'grid', logos: 'logos', vv: 'vv', widget: 'widget' };
      const parallaxEntry = (cfg, layer) => {
        const item = cfg && cfg[PARALLAX_KEY[layer] || layer];
        return item && typeof item === 'object' ? item : null;
      };
      const nodeLayerEnabled = (cfg, layer) => {
        const item = parallaxEntry(cfg, layer);
        return !item || item.enabled !== false;
      };
      const layerPercent = (cfg, layer) => {
        const item = parallaxEntry(cfg, layer);
        const value = item ? Number(item.strength) : 100;
        return Number.isFinite(value) ? Math.max(0, Math.min(200, value)) : 100;
      };
      const nodes = Array.from(root.querySelectorAll('.pl')).map((el) => ({
        el,
        strength: strengths[el.dataset.layer] || 0,
        ease: damping[el.dataset.layer] || 0.08,
        x: 0,
        y: 0,
      }));

      const LIVE2D_CACHE_LIMIT = 2;
      /* 2.3.1：微表情只碰脸。运行时按模型实际存在的参数建动作池，
         不支持的参数直接跳过；UMP45 的池子里因此没有眉毛相关。 */
      const FACE_PARAM_IDS = [
        'ParamBrowLY', 'ParamBrowRY', 'ParamBrowLForm', 'ParamBrowRForm',
        'ParamEyeLSmile', 'ParamEyeRSmile', 'ParamMouthForm',
        'ParamEyeBallX', 'ParamEyeBallY',
      ];
      /* 2.3.1 按模型微调：pool 限定可用动作，furrowScale 调整皱眉幅度，
         invertSmile 用于绑定方向相反的模型。 */
      const FACE_PROFILES = {
        ar15_4508: { pool: ['browOne', 'browBoth'] },
        ar15mod_n: { invertSmile: true },
        hk416_805: { pool: ['browOne', 'browBoth', 'browFurrow', 'lookAround'], furrowScale: 0.55 },
        m4a1mod: { pool: ['browFurrow', 'smile', 'lookAround'] },
        ro635_4504: { pool: ['browFurrow', 'lookAround'] },
        ro635mod: { pool: ['browOne', 'browBoth', 'lookAround'] },
        ump45mod_n: { pool: ['lookAround'] },
        vector_1901: { pool: [] },
        vector_6701_n: { pool: ['browOne', 'browBoth', 'smile', 'lookAround'] },
      };
      const live2d = {
        app: null,
        model: null,
        currentEntry: null,
        cache: new Map(),
        pending: new Map(),
        loaded: false,
        loading: false,
        failed: false,
        token: 0,
        currentId: '',
        targetId: '',
        /* 2.7.1：视差位移改成「画布内位移」——见 applyLive2DOffset 的注释 */
        anchorX: 0,
        anchorY: 0,
        offsetX: 0,
        offsetY: 0,
        playEntrance: null,
        manager: null,
        startIdle: null,
        entrancePending: false,
        /* 第49棒：登录入场被开场动画挡住时的等待定时器 / 开始等待的时刻（见 playEntrance） */
        entranceWait: 0,
        entranceQueuedAt: 0,
        idleStarting: false,
        idleTimer: 0,
        head: { active: false, startX: 0, startY: 0, x: 0, y: 0, tx: 0, ty: 0 },
        focusX: 0,
        focusY: 0,
        eyeX: 0,
        eyeY: 0,
        eyeEnabled: true,
        /* 2.2：待机时偶尔朝屏幕中心瞟一眼。lastMoveAt 记录最后一次指针活动，
           glance 是这一次“看屏幕前的人”的短动作状态。 */
        lastMoveAt: 0,
        glance: { active: false, start: 0, dur: 0, x: 0, y: 0, nextAt: 0 },
        /* 2.3.1：一次瞟一眼最多带一个微表情 */
        face: { active: false, model: null, id: '', start: 0, dur: 0, attack: 0, release: 0, side: 'L', dir: 1 },
        faceLastId: '',
        /* 2.8.1：待机变体的播放状态（一次只播一条，播完由 motionFinish 回待机） */
        variantName: '',
        variantUntil: 0,
      };

      /* 2.8.1：待机变体（wait_* / daiji_idle_01_short / repeat）。
         它们和微表情共用同一个「偷瞄」节奏：每次瞟一眼时随机挑一个，
         播一遍就回待机；偷瞄的眼/头偏移照常叠在上面，所以两件事不互相抢。 */
      const IDLE_VARIANT_KINDS = ['wait', 'short-idle', 'repeat'];
      const idleVariantsOf = (build) => (((build || {}).library) || [])
        .filter((item) => IDLE_VARIANT_KINDS.indexOf(item.kind) >= 0
          && Number.isFinite(item.index) && item.index >= 0);
      const variantShortLabel = (name) => {
        const base = String(name || '').toLowerCase();
        const wait = /^wait_(\d+)/.exec(base);
        if (wait) return 'W' + wait[1];
        if (base.indexOf('short') >= 0) return 'S';
        if (base.indexOf('repeat') >= 0) return 'RP';
        return base.replace(/\.motion3\.json$/, '').slice(0, 3).toUpperCase();
      };
      /* 第45棒：动作开始事件 —— 功能增强包的 CV 语音靠它跟动作。
         detail = { modelId, motion, kind, group, index, duration, trigger }
         trigger: action（超级菜单「动作」母格 / 外部 play()）| glance（偷瞄时的待机变体）| entrance（入场 login）
         只广播「确实开播了」的动作；被动作队列拒掉的、加载失败的都不广播。 */
      const notifyMotion = (spec, trigger) => {
        if (!spec) return;
        try {
          const probe = window.__DSH_EXV_LIVE2D_MOTION_PROBE__ || (window.__DSH_EXV_LIVE2D_MOTION_PROBE__ = { dispatched: 0, last: null });
          probe.dispatched += 1;
          probe.last = { modelId: live2d.currentId || live2d.targetId, motion: spec.name, trigger, at: Date.now() };
        } catch (error) { /* 探针失败无所谓 */ }
        try {
          window.dispatchEvent(new CustomEvent('dsh-exv-live2d-motion', {
            detail: {
              modelId: live2d.currentId || live2d.targetId,
              motion: spec.name,
              kind: spec.kind || '',
              group: spec.group,
              index: spec.index,
              duration: spec.duration,
              trigger,
            },
          }));
        } catch (error) { /* 事件只是广播，失败不影响动作本身 */ }
      };

      /* 给本体（cyan-theme）用的动作口：
         list()  = 当前模型的待机变体（调试条用；超级菜单不用它）
         all()   = 当前模型的全部动作（超级菜单「动作」母格用，kind 交给本体过滤待机变体）
         play()  = 播任意一条动作（FORCE 优先级，播完由 motionFinish 回待机） */
      window.__DSH_EXV_LIVE2D_MOTIONS__ = {
        list: () => {
          const id = live2d.currentId || live2d.targetId;
          return idleVariantsOf(LIVE2D_ASSETS[id]).map((item) => ({
            name: item.name,
            short: variantShortLabel(item.name),
            duration: item.duration,
          }));
        },
        all: () => {
          const id = live2d.currentId || live2d.targetId;
          /* 注意：这些模型的动作全在「空字符串」这个 motion group 里（FileReferences.Motions 的
             键就是 ""），所以不能按 group 非空过滤，否则整张表会被清空——第一版就栽在这。 */
          return (((LIVE2D_ASSETS[id] || {}).library) || [])
            .filter((item) => Number.isFinite(item.index) && item.index >= 0)
            .map((item) => ({
              name: item.name,
              kind: item.kind,
              group: item.group,
              index: item.index,
              duration: item.duration,
              loop: item.loop === true,
            }));
        },
        play: (name) => {
          const model = live2d.model;
          if (!model) return Promise.resolve({ ok: false, reason: '模型还没就绪' });
          if (typeof model.__dshPlayMotion === 'function') return model.__dshPlayMotion(name);
          if (typeof model.__dshPlayVariant === 'function') return model.__dshPlayVariant(name);
          return Promise.resolve({ ok: false, reason: '模型还没就绪' });
        },
      };

      /* Rewrite all file references to data URLs so the model loads without
         needing a static file server next to the plugin bundle. */
      const live2dSettings = (build) => {
        const settings = JSON.parse(JSON.stringify(build.settings));
        const file = settings.FileReferences || (settings.FileReferences = {});
        file.Moc = `data:application/octet-stream;base64,${build.moc3}`;
        file.Textures = (build.textures || []).map((texture) => `data:image/webp;base64,${texture}`);
        if (build.physics) file.Physics = `data:application/json;base64,${build.physics}`;
        else if (file.Physics) file.Physics = null;
        if (file.Pose) file.Pose = null;
        if (file.DisplayInfo) file.DisplayInfo = null;
        if (file.Expressions) file.Expressions = [];
        if (file.UserData) file.UserData = null;
        if (file.Motions) {
          for (const group of Object.values(file.Motions)) {
            for (const item of group) {
              if (!item || !item.File) continue;
              const name = item.File.split(/[\\/]/).pop();
              const data = (build.motions && build.motions[name]) || build.motion;
              item.File = `data:application/json;base64,${data}`;
            }
          }
        }
        return settings;
      };

      /* 2.7.1：Live2D 的视差位移画在画布「里面」，不再平移整块画布。
         以前 vv 层会被 translate3d 推来推去，画布下边缘跟着抬进屏幕，于是
         「位置 / 大小」把下半身裁到屏幕外时，鼠标移到上半屏就能看见一条把角色
         切断的硬边。模型在画布坐标里本来就画到约 1.5 屏高（全身都在渲染），
         把它在画布内挪同样的像素，观感完全一样，但裁切线永远停在窗口底边。 */
      const applyLive2DOffset = () => {
        if (!live2d.model) return;
        live2d.model.position.set(live2d.anchorX + live2d.offsetX, live2d.anchorY + live2d.offsetY);
      };
      const layoutLive2D = () => {
        if (!live2d.app || !live2d.model) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        live2d.app.renderer.resize(width, height);
        const iw = live2d.model.internalModel.width || 1;
        const ih = live2d.model.internalModel.height || 1;
        const id = live2d.currentId || (config && config.vv ? config.vv.live2d : 'ar15_4508');
        const item = (config && config.vv && config.vv.live2dConfig && config.vv.live2dConfig[id])
          || { scale: 180, x: -9, y: 52, eye: true };
        const base = Math.min((height * 0.94) / ih, (width * 0.96) / iw);
        live2d.eyeEnabled = item.eye !== false;
        live2d.model.scale.set(base * (item.scale / 100));
        live2d.anchorX = width / 2 + (item.x / 100) * width;
        live2d.anchorY = height + (item.y / 100) * height;
        applyLive2DOffset();
      };

      const readFaceSupport = (model) => {
        const support = {};
        const core = model && model.internalModel && model.internalModel.coreModel;
        if (!core || typeof core.getParameterIndex !== 'function') return support;
        for (const id of FACE_PARAM_IDS) {
          try {
            const index = core.getParameterIndex(id);
            if (!Number.isFinite(index) || index < 0) continue;
            const min = core.getParameterMinimumValue(index);
            const max = core.getParameterMaximumValue(index);
            if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) continue;
            support[id] = { index, min, max };
          } catch (error) {
            /* parameter absent */
          }
        }
        return support;
      };

      const buildFacePool = (support, profile) => {
        const has = (id) => Boolean(support && support[id]);
        const pool = [];
        if (has('ParamBrowLY') || has('ParamBrowRY')) pool.push({ id: 'browOne' });
        if (has('ParamBrowLY') && has('ParamBrowRY')) pool.push({ id: 'browBoth' });
        if (has('ParamBrowLForm') || has('ParamBrowRForm')) pool.push({ id: 'browFurrow' });
        if (has('ParamEyeLSmile') || has('ParamEyeRSmile') || has('ParamMouthForm')) pool.push({ id: 'smile' });
        if (has('ParamEyeBallX') || has('ParamEyeBallY')) pool.push({ id: 'lookAround' });
        const allowed = profile && Array.isArray(profile.pool) ? profile.pool : null;
        return allowed ? pool.filter((entry) => allowed.indexOf(entry.id) >= 0) : pool;
      };

      const clearGlanceFace = () => {
        live2d.face.active = false;
        live2d.face.model = null;
        live2d.face.id = '';
      };

      const startGlanceFace = (model, now, enabled) => {
        clearGlanceFace();
        if (!enabled || !model) return;
        const pool = model.__dshFacePool || [];
        if (pool.length === 0) return;
        let candidates = pool;
        if (pool.length > 1 && live2d.faceLastId) {
          const filtered = pool.filter((item) => item.id !== live2d.faceLastId);
          if (filtered.length > 0) candidates = filtered;
        }
        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        const support = model.__dshFaceSupport || {};
        let side = Math.random() < 0.5 ? 'L' : 'R';
        if (!support.ParamBrowLY && support.ParamBrowRY) side = 'R';
        if (support.ParamBrowLY && !support.ParamBrowRY) side = 'L';
        const glance = live2d.glance;
        const startRatio = 0.26 + Math.random() * 0.10;
        const maxDur = Math.max(180, glance.dur * (0.94 - startRatio));
        const wanted = pick.id === 'lookAround'
          ? 1200 + Math.random() * 300
          : 900 + Math.random() * 600;
        live2d.face = {
          active: true,
          model,
          id: pick.id,
          start: glance.start + glance.dur * startRatio,
          dur: Math.min(wanted, maxDur),
          attack: 220,
          release: 320,
          side,
          dir: Math.random() < 0.5 ? -1 : 1,
        };
        live2d.faceLastId = pick.id;
      };

      const faceOffsetsAt = (model, now) => {
        const face = live2d.face;
        if (!face.active || face.model !== model) return null;
        const elapsed = now - face.start;
        if (elapsed <= 0 || elapsed >= face.dur) return null;
        const attack = face.attack > 0 ? Math.min(1, elapsed / face.attack) : 1;
        const release = face.release > 0 ? Math.min(1, (face.dur - elapsed) / face.release) : 1;
        let weight = Math.min(attack, release);
        weight = weight * weight * (3 - 2 * weight);
        const progress = Math.max(0, Math.min(1, elapsed / face.dur));
        const support = model.__dshFaceSupport || {};
        const profile = model.__dshFaceProfile || {};
        const eyeSmileSign = profile.invertSmile === true ? -1 : 1;
        const mouthSign = profile.invertSmile === true ? -1 : 1;
        const furrowAmp = 0.45 * (Number.isFinite(profile.furrowScale) ? profile.furrowScale : 1);
        const out = { params: {}, eyeX: 0, eyeY: 0, headX: 0 };
        const range = (id) => (support[id] ? support[id].max - support[id].min : 0);
        const put = (id, delta) => {
          if (!support[id] || Math.abs(delta) <= 1e-4) return;
          out.params[id] = delta * weight;
        };
        const left = face.side === 'L';
        if (face.id === 'browOne') {
          put(left ? 'ParamBrowLY' : 'ParamBrowRY', 0.24 * range(left ? 'ParamBrowLY' : 'ParamBrowRY'));
          put(left ? 'ParamBrowLForm' : 'ParamBrowRForm', 0.10 * range(left ? 'ParamBrowLForm' : 'ParamBrowRForm'));
        } else if (face.id === 'browBoth') {
          put('ParamBrowLY', 0.28 * range('ParamBrowLY'));
          put('ParamBrowRY', 0.28 * range('ParamBrowRY'));
          put('ParamBrowLForm', 0.10 * range('ParamBrowLForm'));
          put('ParamBrowRForm', 0.10 * range('ParamBrowRForm'));
        } else if (face.id === 'browFurrow') {
          put('ParamBrowLForm', furrowAmp * range('ParamBrowLForm'));
          put('ParamBrowRForm', furrowAmp * range('ParamBrowRForm'));
        } else if (face.id === 'smile') {
          put('ParamEyeLSmile', eyeSmileSign * 0.70 * range('ParamEyeLSmile'));
          put('ParamEyeRSmile', eyeSmileSign * 0.70 * range('ParamEyeRSmile'));
          put('ParamMouthForm', mouthSign * 0.40 * range('ParamMouthForm'));
        } else if (face.id === 'lookAround') {
          /* 一次完整的左右环顾：0 → 左 → 右 → 0，眼睛接近鼠标横扫，头也跟着小幅转 */
          const sweep = Math.sin(progress * Math.PI * 2) * face.dir;
          out.eyeX = sweep * 0.40 * range('ParamEyeBallX') * weight;
          out.headX = sweep * 0.50 * weight;
          out.eyeY = 0;
        }
        return out;
      };

      const applyEyeAndHead = (model) => {
        const now = performance.now();
        if (!live2d.lastMoveAt) live2d.lastMoveAt = now;
        const glance = live2d.glance;
        const vvConfig = (config && config.vv) || {};
        const glanceConfig = vvConfig.glance && typeof vvConfig.glance === 'object' ? vvConfig.glance : {};
        const glanceEnabled = glanceConfig.enabled !== false;
        const expressionEnabled = glanceConfig.expression !== false;
        if (!glanceEnabled) {
          glance.active = false;
          glance.nextAt = now + 8000;
          clearGlanceFace();
        } else if (glance.active && now - glance.start >= glance.dur) {
          glance.active = false;
          glance.nextAt = now + 8000 + Math.random() * 8000;
          clearGlanceFace();
        } else if (!glance.active && !live2d.head.active
          && now >= glance.nextAt && now - live2d.lastMoveAt > 7000) {
          /* 鼠标安静 7 秒后，每隔 8–16 秒随机瞟一眼屏幕中心：像不经意看屏幕前的人一眼 */
          glance.active = true;
          glance.start = now;
          glance.dur = 2400 + Math.random() * 2400;
          glance.x = (Math.random() * 2 - 1) * 0.12;
          glance.y = (Math.random() * 2 - 1) * 0.08;
          /* 2.8.1：待机变体和微表情共用一个池子——这一眼随机挑一个：
             要么一个微表情，要么播一条待机变体（变体播放期间偷瞄照样叠加）。
             模型没有微表情时（例如 VECTOR 1901），变体就是池子里唯一的选项。 */
          const variantPool = expressionEnabled ? (model.__dshIdleVariants || []) : [];
          const facePool = model.__dshFacePool || [];
          const variantFree = performance.now() >= (live2d.variantUntil || 0) && !live2d.entrancePending;
          const useVariant = variantPool.length > 0 && variantFree
            && (facePool.length === 0 || Math.random() < 0.45);
          if (useVariant) {
            const picked = variantPool[Math.floor(Math.random() * variantPool.length)].name;
            window.setTimeout(() => {
              if (live2d.model === model && typeof model.__dshPlayVariant === 'function') {
                model.__dshPlayVariant(picked);
              }
            }, 0);
          } else {
            startGlanceFace(model, now, expressionEnabled);
          }
        } else if (!expressionEnabled && live2d.face.active) {
          clearGlanceFace();
        }
        if (live2d.face.active && live2d.face.model !== model) clearGlanceFace();
        let baseX = live2d.eyeEnabled ? live2d.focusX : 0;
        let baseY = live2d.eyeEnabled ? live2d.focusY : 0;
        if (glance.active) {
          const progress = Math.min(1, Math.max(0, (now - glance.start) / glance.dur));
          /* 前 22% 转过去，中间停住看一会儿，最后 32% 转回鼠标方向 */
          const weight = progress < 0.22
            ? progress / 0.22
            : progress > 0.68
              ? Math.max(0, (1 - progress) / 0.32)
              : 1;
          baseX = baseX * (1 - weight) + glance.x * weight;
          baseY = baseY * (1 - weight) + glance.y * weight;
        }
        const targetX = baseX;
        const targetY = baseY;
        live2d.eyeX += (targetX - live2d.eyeX) * 0.12;
        live2d.eyeY += (targetY - live2d.eyeY) * 0.12;
        live2d.head.x += (live2d.head.tx - live2d.head.x) * 0.18;
        live2d.head.y += (live2d.head.ty - live2d.head.y) * 0.18;
        const core = model.internalModel.coreModel;
        const applied = model.__dshAppliedOffsets || (model.__dshAppliedOffsets = {});
        const add = (param, value) => {
          try {
            const info = model.__dshFaceSupport && model.__dshFaceSupport[param];
            if (info) {
              const current = core.getParameterValueById(param);
              const next = Math.min(info.max, Math.max(info.min, current + value));
              const actual = next - current;
              if (Math.abs(actual) < 1e-6) return;
              core.setParameterValueById(param, next);
              applied[param] = actual;
              return;
            }
            core.setParameterValueById(param, core.getParameterValueById(param) + value);
            applied[param] = value;
          } catch (error) { /* parameter absent */ }
        };
        const face = faceOffsetsAt(model, now);
        const faceHeadX = face ? face.headX : 0;
        add('ParamEyeBallX', live2d.eyeX + (face ? face.eyeX : 0));
        add('ParamEyeBallY', -live2d.eyeY + (face ? face.eyeY : 0));
        add('ParamAngleX', live2d.eyeX * 18 + live2d.head.x * 30 + faceHeadX * 18);
        add('ParamAngleY', -live2d.eyeY * 18 - live2d.head.y * 20);
        add('ParamAngleZ', live2d.eyeX * 3 + live2d.head.x * 6 + faceHeadX * 3);
        add('ParamBodyAngleX', live2d.eyeX * 5 + live2d.head.x * 10 + faceHeadX * 5);
        add('ParamBodyAngleY', -live2d.head.y * 6);
        if (face) {
          for (const [param, delta] of Object.entries(face.params)) add(param, delta);
        }
      };

      const live2dSettingsUrl = (build) => URL.createObjectURL(new Blob(
        [JSON.stringify(live2dSettings(build))],
        { type: 'application/json' },
      ));

      /* Build the per-model runtime wrapper exactly once. The wrapper owns the
         focus offsets for that model, so cached models cannot subtract a
         different model's offsets when they become current again. */
      const prepareLive2DModel = (id, model, build) => {
        const entry = { id, model, build, manager: null, startIdle: null, playEntrance: null };
        const variants = idleVariantsOf(build);
        entry.variants = variants;
        /* 2.9.0：这个模型的全部动作（含待机 / 入场 / 互动 / 婚纱 / 摇晃 / 故障 / 其他），
           超级菜单「动作」母格用；kind 由本体决定要不要过滤掉待机变体。
           这些模型的动作都在空字符串 motion group 里，不能按 group 非空过滤。 */
        const allMotions = (((build || {}).library) || [])
          .filter((item) => Number.isFinite(item.index) && item.index >= 0);
        entry.allMotions = allMotions;
        /* 2.9.0：一次性动作（手动播的动作 / 待机变体 / 入场）播完，模型不会自己回默认——
           动作里改过、而 idle 不驱动的参数会一直留着。vv 报的两个现象就是它：
           HK416 3401N 的 touch_4 播完一直保持「拉近」，另有一条动作让瞳孔一直很小、嘴合不拢。
           做法：动作结束那一刻记下所有偏离默认值的参数，之后 260ms 里从当时的数值 ease-out 回默认值。
           写在 motion 更新之前，idle 自己会覆盖它驱动的那些参数，只有没人管的残留才会被抹掉。 */
        const settle = { active: false, start: 0, duration: 450, indices: [], from: [], to: [] };
        const beginSettle = () => {
          try {
            const coreModel = model.internalModel.coreModel;
            const count = coreModel.getParameterCount();
            const indices = [];
            const from = [];
            const to = [];
            for (let index = 0; index < count; index += 1) {
              const value = coreModel.getParameterValueByIndex(index);
              const base = coreModel.getParameterDefaultValue(index);
              if (Math.abs(value - base) > 0.0005) {
                indices.push(index);
                from.push(value);
                to.push(base);
              }
            }
            if (indices.length === 0) {
              settle.active = false;
              return;
            }
            settle.active = true;
            settle.start = performance.now();
            settle.indices = indices;
            settle.from = from;
            settle.to = to;
          } catch (error) {
            settle.active = false;
          }
        };
        const applySettle = () => {
          if (!settle.active) return;
          const progress = Math.min(1, (performance.now() - settle.start) / settle.duration);
          if (progress >= 1) settle.active = false;
          const eased = 1 - Math.pow(1 - progress, 3);
          const coreModel = model.internalModel.coreModel;
          for (let index = 0; index < settle.indices.length; index += 1) {
            const value = settle.from[index] + (settle.to[index] - settle.from[index]) * eased;
            try { coreModel.setParameterValueByIndex(settle.indices[index], value); } catch (error) { /* ignore */ }
          }
        };
        entry.beginSettle = beginSettle;
        entry.cancelSettle = () => { settle.active = false; };
        const manager = model.internalModel.motionManager;
        if (!manager) return entry;
        const core = model.internalModel.coreModel;
        model.__dshAppliedOffsets = {};
        model.__dshFaceSupport = readFaceSupport(model);
        model.__dshFaceProfile = FACE_PROFILES[id] || {};
        model.__dshFacePool = buildFacePool(model.__dshFaceSupport, model.__dshFaceProfile);
        const originalMotionUpdate = manager.update.bind(manager);
        manager.update = (...args) => {
          const offsets = model.__dshAppliedOffsets || (model.__dshAppliedOffsets = {});
          for (const [param, value] of Object.entries(offsets)) {
            try { core.setParameterValueById(param, core.getParameterValueById(param) - value); } catch (error) { /* parameter absent */ }
          }
          for (const key of Object.keys(offsets)) delete offsets[key];
          applySettle();
          originalMotionUpdate(...args);
          applyEyeAndHead(model);
        };
        entry.manager = manager;

        const startIdle = () => {
          if (live2d.model === model) {
            live2d.variantName = '';
            live2d.variantUntil = 0;
          }
          /* 第49棒：开场遮罩还在时入场动作处于排队态（entrancePending=true），
             不能让 syncPageActivity 的 1.5s 自愈或 motionFinish 提前把待机拉起来。 */
          if (live2d.model !== model || live2d.idleStarting || live2d.entrancePending) return;
          window.clearTimeout(live2d.idleTimer);
          const prepareIdleMotion = (motion) => {
            if (!motion) return;
            if (motion.setIsLoop) motion.setIsLoop(true);
            if (motion.setIsLoopFadeIn) motion.setIsLoopFadeIn(false);
            /* 2.9.0：回待机的淡入。以前这里是 0——动作一结束，idle 第一帧就把参数瞬间拉过去，
               vv 说的「瞬移」就是它。框架的淡入是 sine ease-in-out（getEasingSine），而且只作用于
               「开始播放」这一下：循环边界仍由 setIsLoopFadeIn(false) 关着，不会重新出现顿挫。
               0.45s 是 vv 定的（比 0.3 更绵、不显生硬）。 */
            if (motion.setFadeInTime) motion.setFadeInTime(0.45);
            if (motion.setFadeOutTime) motion.setFadeOutTime(0);
          };
          const beginIdle = (motion) => {
            if (live2d.model !== model) {
              live2d.idleStarting = false;
              return;
            }
            prepareIdleMotion(motion);
            const started = manager.startMotion(build.idle.group, build.idle.index, 2);
            Promise.resolve(started).then((ok) => {
              if (ok === true || live2d.model !== model) return;
              /* 待机被队列拒掉（优先级还没复位 / 同一帧里刚结束一条动作）时补一次，
                 否则会停在最后一个姿势上等到下一次 checkIdle。 */
              window.setTimeout(() => {
                if (live2d.model === model && !live2d.idleStarting
                  && manager.isFinished && manager.isFinished()) startIdle();
              }, 120);
            }).finally(() => {
              if (live2d.model === model) live2d.idleStarting = false;
            });
          };
          if (build.idle) {
            live2d.idleStarting = true;
            const loadedIdle = manager.motionGroups
              && manager.motionGroups[build.idle.group]
              && manager.motionGroups[build.idle.group][build.idle.index];
            if (loadedIdle) {
              beginIdle(loadedIdle);
            } else {
              Promise.resolve(manager.loadMotion(build.idle.group, build.idle.index))
                .then((motion) => { beginIdle(motion); })
                .catch(() => { if (live2d.model === model) live2d.idleStarting = false; });
            }
          } else {
            manager.startRandomMotion('', 2);
            live2d.idleStarting = false;
          }
          const idleSeconds = Math.max(1, Number(build.idleDuration) || 8);
          const checkIdle = () => {
            if (live2d.model !== model) return;
            if (manager.isFinished && manager.isFinished()) startIdle();
            else live2d.idleTimer = window.setTimeout(checkIdle, idleSeconds * 1000);
          };
          live2d.idleTimer = window.setTimeout(checkIdle, idleSeconds * 1000);
        };
        manager.on('motionFinish', () => {
          if (live2d.model !== model) return;
          /* 2.9.0：动作刚播完的这一帧，参数还是它最后一帧的值——就在这里记下来，
             后面 450ms 内抹回默认值，否则 idle 不驱动的那些参数会一直挂着。
             450ms 和回待机的淡入（prepareIdleMotion 里的 0.45）对齐，两段过渡同相。 */
          beginSettle();
          /* 这个事件是在 manager.update() 里、state.complete() 之前同步发出的：
             此刻 currentPriority 还是刚播完那条动作的优先级，直接 startIdle 会被
             Cubism4MotionState.reserve() 拒掉（入场刚播完也会卡在这里）。
             推到下一轮宏任务，等优先级复位再开待机。 */
          window.setTimeout(() => {
            if (live2d.model === model) startIdle();
          }, 0);
        });
        entry.startIdle = startIdle;
        /* 第49棒（vv）：开场动画 × 登录语音/入场动作。
           以前模型一激活就播 login：视觉包或基座的开场遮罩还盖在上面时，动作与入场语音已经偷偷跑完。
           现在 entrance 先排队（entrancePending=true，playSpec 照旧拒绝手动动作、startIdle 不抢跑），
           等真正的开场层收场（播完 / 点击或按键跳过 / 安全关闭）再开播：
             · 只看实际遮罩状态（__DSH_EXV_BOOT_ACTIVE__ 或 [data-dsh-exv-boot]），不改视觉包生成器；
             · 刚挂载时开场可能还差一帧才开播：文档未加载完继续等，加载完给 260ms 通告窗（boot 还没 PLAYED 时）；
             · 隐藏时等回前台再开；最长 18s 兜底（开场自身安全超时是 16s），不会永久卡在排队；
             · 换模型 / 关动态 / 关入场开关 / 卸载都会撤掉等待，旧的等待回调凭 model 身份自行作废。
           跳过的 pointerdown/keydown 在 window 捕获阶段已被 boot 的 skipOnce 拦下，
           随后遮罩移除；入场事件派发后由 theme-function 的 CV 引擎在首次手势里补播被自动播放策略拦下的语音。 */
        const cancelEntranceWait = () => {
          if (live2d.entranceWait) {
            window.clearTimeout(live2d.entranceWait);
            live2d.entranceWait = 0;
          }
          live2d.entranceQueuedAt = 0;
        };
        const markEntranceGate = (state) => {
          try {
            const probe = window.__DSH_EXV_LIVE2D_MOTION_PROBE__
              || (window.__DSH_EXV_LIVE2D_MOTION_PROBE__ = { dispatched: 0, last: null });
            probe.entranceGate = {
              state,
              at: Date.now(),
              bootActive: Boolean(window.__DSH_EXV_BOOT_ACTIVE__),
              bootNode: Boolean(document.querySelector('[data-dsh-exv-boot]')),
              bootPlayed: Boolean(window.__DSH_EXV_BOOT_PLAYED__),
            };
          } catch (error) { /* 探针失败不影响动作 */ }
        };
        const entranceStillOn = () => !(config && config.vv && config.vv.entrance === false);
        const entranceCovered = () => Boolean(window.__DSH_EXV_BOOT_ACTIVE__)
          || Boolean(document.querySelector('[data-dsh-exv-boot]'));
        const maybeStartEntrance = () => {
          live2d.entranceWait = 0;
          if (live2d.model !== model) return;
          if (!entranceStillOn()) {
            live2d.entrancePending = false;
            live2d.entranceQueuedAt = 0;
            markEntranceGate('cancelled');
            startIdle();
            return;
          }
          const now = performance.now();
          const waited = now - (live2d.entranceQueuedAt || now);
          const bootPending = document.readyState === 'loading';
          const bootAnnouncing = !bootPending && !window.__DSH_EXV_BOOT_PLAYED__ && waited < 260;
          const timedOut = waited >= 18000;
          if (!timedOut && (bootPending || bootAnnouncing || entranceCovered() || document.hidden)) {
            live2d.entranceWait = window.setTimeout(maybeStartEntrance, 40);
            markEntranceGate('waiting');
            return;
          }
          live2d.entranceQueuedAt = 0;
          markEntranceGate(timedOut ? 'timeout' : 'started');
          window.clearTimeout(live2d.idleTimer);
          live2d.idleTimer = 0;
          const started = manager.startMotion(build.entrance.group, build.entrance.index, 2);
          Promise.resolve(started).then((ok) => {
            if (live2d.model !== model) return;
            if (ok === true) {
              const entranceSpec = (build.library || []).find((item) => item.kind === 'entrance');
              if (entranceSpec) notifyMotion(entranceSpec, 'entrance');
            }
            const entranceMotion = manager.motionGroups
              && manager.motionGroups[build.entrance.group]
              && manager.motionGroups[build.entrance.group][build.entrance.index];
            if (entranceMotion && entranceMotion.setFadeOutTime) entranceMotion.setFadeOutTime(0);
          }).finally(() => {
            if (live2d.model === model) live2d.entrancePending = false;
          });
          const entranceSeconds = Math.max(1, Number(build.entranceDuration) || 3);
          live2d.idleTimer = window.setTimeout(() => {
            if (live2d.model !== model) return;
            if (manager.isFinished && manager.isFinished()) {
              live2d.entrancePending = false;
              startIdle();
            }
          }, entranceSeconds * 1000);
        };
        entry.playEntrance = () => {
          if (live2d.model !== model) return;
          /* 2.7.1：入场动画开关（vv.entrance）。关掉后切到动态模式直接进待机，
             不播 login 动作；模型本身没有 login 动作时本来就走这个分支。 */
          if (build.entrance && entranceStillOn()) {
            if (live2d.entrancePending) return;
            cancelEntranceWait();
            window.clearTimeout(live2d.idleTimer);
            live2d.idleTimer = 0;
            live2d.entrancePending = true;
            live2d.entranceQueuedAt = performance.now();
            maybeStartEntrance();
          } else {
            cancelEntranceWait();
            live2d.entrancePending = false;
            startIdle();
          }
        };
        /* 2.8.1：播一条待机变体——走和入场同一条路（一次性播放，播完 motionFinish 回待机），
           只是淡入保留默认值，和待机之间的过渡柔和一点。
           优先级必须是 FORCE(3)：待机是用 NORMAL(2) 循环播的，同优先级的请求会被
           Cubism4MotionState.reserve() 直接拒掉（这就是第一版点了没反应的原因）。 */
        const playSpec = (spec, trigger) => new Promise((resolve) => {
          if (live2d.model !== model || live2d.entrancePending) {
            resolve({ ok: false, reason: '还没就绪（入场中）' });
            return;
          }
          /* 新动作要接手参数：上一轮「抹回默认值」的过渡立刻作废，不然会和它抢 */
          settle.active = false;
          window.clearTimeout(live2d.idleTimer);
          live2d.idleTimer = 0;
          const begin = (motion) => {
            if (!motion || live2d.model !== model) {
              resolve({ ok: false, reason: '动作没加载起来' });
              return;
            }
            if (motion.setIsLoop) motion.setIsLoop(false);
            if (motion.setIsLoopFadeIn) motion.setIsLoopFadeIn(false);
            if (motion.setFadeOutTime) motion.setFadeOutTime(0);
            live2d.variantName = spec.name;
            live2d.variantUntil = performance.now() + (Number(spec.duration) || 5) * 1000;
            let started = null;
            try {
              started = manager.startMotion(spec.group, spec.index, 3);
            } catch (error) {
              started = Promise.resolve(false);
            }
            Promise.resolve(started).then((ok) => {
              if (ok === true) {
                notifyMotion(spec, trigger || 'action');
                resolve({ ok: true, reason: '' });
                return;
              }
              if (live2d.model === model) startIdle();
              resolve({ ok: false, reason: '被动作队列拒绝（优先级/正在播同一条）' });
            }, () => {
              if (live2d.model === model) startIdle();
              resolve({ ok: false, reason: '动作队列报错' });
            });
          };
          const loaded = manager.motionGroups
            && manager.motionGroups[spec.group]
            && manager.motionGroups[spec.group][spec.index];
          if (loaded) begin(loaded);
          else {
            Promise.resolve(manager.loadMotion(spec.group, spec.index))
              .then(begin)
              .catch(() => {
                if (live2d.model === model) startIdle();
                resolve({ ok: false, reason: '动作加载失败' });
              });
          }
        });
        entry.playVariant = (name) => {
          const spec = variants.find((item) => item.name === name);
          if (!spec) return Promise.resolve({ ok: false, reason: '这个模型没有这条动作' });
          return playSpec(spec, 'glance');
        };
        /* 2.9.0：超级菜单「动作」母格——播当前模型的任意一条动作（原始动画名） */
        entry.playMotion = (name) => {
          const spec = allMotions.find((item) => item.name === name);
          if (!spec) return Promise.resolve({ ok: false, reason: '这个模型没有这条动作' });
          return playSpec(spec, 'action');
        };
        model.__dshIdleVariants = variants;
        model.__dshPlayVariant = entry.playVariant;
        model.__dshPlayMotion = entry.playMotion;
        return entry;
      };

      const createLive2DModel = async (id) => {
        const build = LIVE2D_ASSETS[id] || LIVE2D_ASSETS.ar15_4508;
        const settingsUrl = live2dSettingsUrl(build);
        let model;
        try {
          model = await PIXI.live2d.Live2DModel.from(settingsUrl, {
            autoInteract: false,
            autoUpdate: false,
          });
        } finally {
          URL.revokeObjectURL(settingsUrl);
        }
        if (model.anchor) model.anchor.set(0.5, 1);
        model.autoUpdate = false;
        return prepareLive2DModel(id, model, build);
      };

      const rememberLive2DEntry = (id, entry) => {
        if (!id || !entry) return;
        if (live2d.cache.get(id) === entry) live2d.cache.delete(id);
        live2d.cache.set(id, entry);
      };

      const disposeLive2DEntry = (entry) => {
        if (!entry || !entry.model) return;
        try {
          if (entry.model.parent) entry.model.parent.removeChild(entry.model);
        } catch (error) { /* already removed */ }
        try {
          entry.model.autoUpdate = false;
          entry.model.destroy();
        } catch (error) { /* already gone */ }
      };

      const trimLive2DCache = () => {
        while (live2d.cache.size > LIVE2D_CACHE_LIMIT) {
          let victim = null;
          for (const [id, entry] of live2d.cache) {
            if (id === live2d.currentId || id === live2d.targetId) continue;
            victim = [id, entry];
            break;
          }
          if (!victim) break;
          live2d.cache.delete(victim[0]);
          disposeLive2DEntry(victim[1]);
        }
      };

      const setLive2DActive = (active) => {
        if (!live2d.app) return;
        if (active && live2d.model) {
          live2d.app.start();
          if (!live2d.model.autoUpdate) live2d.model.autoUpdate = true;
        } else {
          window.clearTimeout(live2d.idleTimer);
          live2d.idleTimer = 0;
          if (live2d.model && live2d.model.autoUpdate) live2d.model.autoUpdate = false;
          live2d.app.stop();
          live2d.glance.active = false;
          clearGlanceFace();
        }
      };

      const applyLive2DFps = () => {
        const raw = Number(config && config.vv ? config.vv.fps : 120);
        const fps = [30, 60, 90, 120].includes(raw) ? raw : 120;
        if (window.PIXI && PIXI.Ticker && PIXI.Ticker.shared) PIXI.Ticker.shared.maxFPS = fps;
        if (live2d.app && live2d.app.ticker) live2d.app.ticker.maxFPS = fps;
      };

      const activateLive2DModel = (id, entry) => {
        if (!entry || !entry.model || !live2d.app) return;
        const previous = live2d.model;
        if (previous && previous !== entry.model) {
          try { live2d.app.stage.removeChild(previous); } catch (error) { /* already removed */ }
          previous.autoUpdate = false;
          if (live2d.currentEntry) rememberLive2DEntry(live2d.currentId, live2d.currentEntry);
        }
        window.clearTimeout(live2d.idleTimer);
        live2d.idleTimer = 0;
        if (live2d.entranceWait) { window.clearTimeout(live2d.entranceWait); live2d.entranceWait = 0; }
        live2d.entranceQueuedAt = 0;
        live2d.entrancePending = false;
        live2d.idleStarting = false;
        live2d.variantName = '';
        live2d.variantUntil = 0;
        live2d.model = entry.model;
        live2d.currentEntry = entry;
        live2d.currentId = id;
        live2d.targetId = id;
        live2d.manager = entry.manager;
        live2d.startIdle = entry.startIdle;
        live2d.playEntrance = entry.playEntrance;
        live2d.playVariant = entry.playVariant;
        /* 换了模型：本体那边的动作按钮（调试条 / 以后的超级菜单）要跟着刷新列表 */
        try { window.dispatchEvent(new CustomEvent('dsh-exv-live2d-motions')); } catch (error) { /* ignore */ }
        if (entry.model.parent !== live2d.app.stage) live2d.app.stage.addChild(entry.model);
        rememberLive2DEntry(id, entry);
        trimLive2DCache();
        const live = Boolean(config && config.vv.mode === 'live2d' && !document.hidden);
        setLive2DActive(live);
        layoutLive2D();
        live2d.loaded = true;
        live2d.loading = false;
        if (live) {
          live2dCanvas.style.display = '';
          vv.style.display = 'none';
          if (entry.playEntrance) entry.playEntrance();
        }
      };

      const loadLive2DModel = (id) => {
        if (!live2d.app) return;
        const token = ++live2d.token;
        live2d.targetId = id;
        window.clearTimeout(live2d.idleTimer);
        live2d.idleTimer = 0;
        if (live2d.entranceWait) { window.clearTimeout(live2d.entranceWait); live2d.entranceWait = 0; }
        live2d.entranceQueuedAt = 0;
        live2d.entrancePending = false;
        live2d.idleStarting = false;
        const cached = live2d.cache.get(id);
        if (cached) {
          live2d.loading = false;
          activateLive2DModel(id, cached);
          return;
        }
        live2d.loading = true;
        let task = live2d.pending.get(id);
        if (!task) {
          task = createLive2DModel(id).finally(() => {
            live2d.pending.delete(id);
          });
          live2d.pending.set(id, task);
        }
        task.then((entry) => {
          if (!live2d.app) {
            disposeLive2DEntry(entry);
            return;
          }
          rememberLive2DEntry(id, entry);
          if (token !== live2d.token) {
            trimLive2DCache();
            return;
          }
          activateLive2DModel(id, entry);
        }).catch((error) => {
          if (token !== live2d.token) return;
          live2d.loading = false;
          console.warn('[dsh-theme] Live2D model failed', id, error);
          if (!live2d.model) {
            live2dCanvas.style.display = 'none';
            vv.style.display = '';
          }
        });
      };


      /* 2.7.1：Live2D 渲染倍率。auto = 跟屏幕 DPR（上限 2×），其余就是字面倍率。 */
      const live2dResolution = () => {
        const raw = config && config.vv ? config.vv.renderScale : 'auto';
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (raw === undefined || raw === 'auto') return dpr;
        const value = Number(raw);
        return Number.isFinite(value) && value > 0 ? Math.min(3, Math.max(0.5, value)) : dpr;
      };
      const ensureLive2D = () => {
        if (live2d.app || live2d.failed) return;
        try {
          if (!window.PIXI || !PIXI.live2d || !PIXI.live2d.Live2DModel) {
            throw new Error('Live2D runtime unavailable');
          }
          const app = new PIXI.Application({
            view: live2dCanvas,
            width: window.innerWidth,
            height: window.innerHeight,
            backgroundAlpha: 0,
            antialias: true,
            autoDensity: true,
            resolution: live2dResolution(),
          });
          live2d.app = app;
          applyLive2DFps();
          loadLive2DModel((config && config.vv.live2d) || 'ar15_4508');
        } catch (error) {
          live2d.failed = true;
          console.warn('[dsh-theme] Live2D runtime failed', error);
          live2dCanvas.style.display = 'none';
          vv.style.display = '';
        }
      };

      window.addEventListener('pointermove', (event) => {
        if (!live2d.loaded) return;
        live2d.lastMoveAt = performance.now();
        if (live2d.glance.active) {
          live2d.glance.active = false;
          live2d.glance.nextAt = live2d.lastMoveAt + 8000 + Math.random() * 8000;
        }
        if (live2d.face.active) clearGlanceFace();
        live2d.focusX = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth) * 2 - 1));
        live2d.focusY = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight) * 2 - 1));
        if (live2d.head.active) {
          live2d.head.tx = Math.max(-1, Math.min(1, (event.clientX - live2d.head.startX) / 180));
          live2d.head.ty = Math.max(-1, Math.min(1, (event.clientY - live2d.head.startY) / 180));
        }
      });
      window.addEventListener('pointerdown', (event) => {
        if (!live2d.loaded || !config || config.vv.mode !== 'live2d') return;
        if (event.button !== 0) return;
        const desktop = document.body.hasAttribute('data-dsh-desktop');
        if (!desktop && !event.altKey) return;
        if (desktop) {
          const target = event.target;
          if (target && target.closest && target.closest('button, a, input, textarea, select, [contenteditable="true"], [role="button"], [data-dsh-composer], .dsh-tools, .dsh-bg-panel, .dsh-widget.is-editing')) return;
        }
        live2d.head.active = true;
        live2d.head.startX = event.clientX;
        live2d.head.startY = event.clientY;
        live2d.head.tx = 0;
        live2d.head.ty = 0;
        document.body.style.cursor = 'grabbing';
        event.preventDefault();
      });
      window.addEventListener('pointerup', () => {
        if (!live2d.head.active) return;
        live2d.head.active = false;
        live2d.head.tx = 0;
        live2d.head.ty = 0;
        document.body.style.cursor = '';
      });
      window.addEventListener('resize', layoutLive2D);

      const applyConfig = (next) => {
        const wasLive = Boolean(config && config.vv.mode === 'live2d' && !vvTakenOver);
        config = next;
        vvTakenOver = vvOverrideOn();
        const vvMode = vvTakenOver ? 'none' : next.vv.mode;
        const preset = BACKGROUND_PRESETS[next.background.preset] || BACKGROUND_PRESETS.default;
        /* 2.9.2：本地壁纸优先（对齐方式：cover/contain/fill/tile/center）。图没了就退回内置背景 */
        const localBg = next.background.preset === 'local'
          ? localArtEntry((next.background.local || {}).id)
          : null;
        if (localBg) {
          const localConf = next.background.local || {};
          const fit = localConf.fit || 'cover';
          const scale = Math.max(0.1, Math.min(3, (Number(localConf.scale) || 100) / 100));
          const offX = Math.max(-100, Math.min(100, Number(localConf.x) || 0));
          const offY = Math.max(-100, Math.min(100, Number(localConf.y) || 0));
          bg.style.backgroundImage = 'url("' + localBg.url + '")';
          bg.style.backgroundRepeat = fit === 'tile' ? 'repeat' : 'no-repeat';
          if (fit === 'center') {
            /* 「居中」= 原图按 scale 缩放后摆在正中，再用 x/y（视口百分比）挪开 —— 和增强包的超高清背景一个手感 */
            bg.style.backgroundSize = Math.round((localBg.w || 1) * scale) + 'px ' + Math.round((localBg.h || 1) * scale) + 'px';
            bg.style.backgroundPosition = 'calc(50% + ' + offX + 'vw) calc(50% + ' + offY + 'vh)';
          } else {
            bg.style.backgroundSize = { cover: 'cover', contain: 'contain', fill: '100% 100%', tile: 'auto' }[fit] || 'cover';
            bg.style.backgroundPosition = 'center';
          }
        } else {
          bg.style.backgroundImage = preset.image;
          bg.style.backgroundSize = preset.size;
          bg.style.backgroundRepeat = 'no-repeat';
          bg.style.backgroundPosition = 'center';
        }
        bg.style.backgroundColor = next.background.preset === 'solid' ? solidColorOf(next.background.solidColor) : '';
        /* 2.7.1：背景亮度 = 黑色遮罩不透明度（100 → 0，0 → 1） */
        const bgBrightness = Number.isFinite(Number(next.background.brightness)) ? Number(next.background.brightness) : 100;
        bgDim.style.opacity = String(Math.max(0, Math.min(100, 100 - bgBrightness)) / 100);
        /* 2.5.0：两层各管各的开关；循环只要有一层开着就继续跑 */
        rainLayer.style.display = next.rain.enabled ? '' : 'none';
        /* 2.7.1：代码雨整层不透明度（0 = 只剩格阵，100 = 原样） */
        const rainOpacityRaw = Number.isFinite(Number(next.rain.opacity)) ? Number(next.rain.opacity) : 100;
        rainLayer.style.opacity = String(Math.max(0, Math.min(100, rainOpacityRaw)) / 100);
        gridLayer.style.display = next.rain.grid ? '' : 'none';
        rainControl.setEnabled(next.rain.enabled || next.rain.grid);
        rainControl.setResolution(next.rain.resolution);
        rainControl.setDensity(next.rain.density);
        applyLive2DFps();
        logoInner.style.display = next.logos.enabled ? '' : 'none';
        logoInner.style.transform = `scale(${next.logos.size / 150})`;
        logoInner.dataset.corner = ['tr', 'tl', 'br', 'bl'].indexOf(next.logos.corner) >= 0 ? next.logos.corner : 'tr';
        /* 2.9.2：边距变量（四角决定参考边，X/Y 都是「往里」量） */
        logoInner.style.setProperty('--pl-logo-x', Math.max(0, Number(next.logos.marginX) || 0) + 'px');
        logoInner.style.setProperty('--pl-logo-y', Math.max(0, Number(next.logos.marginY) || 0) + 'px');
        syncLogoArt(next.logos.preset);
        vvWrap.style.display = vvMode === 'none' ? 'none' : '';
        vvWrap.dataset.mode = vvMode;
        const live = vvMode === 'live2d';
        vv.style.display = live && live2d.loaded ? 'none' : '';
        live2dCanvas.style.display = live && live2d.loaded ? '' : 'none';
        if (live) {
          ensureLive2D();
          if (live2d.app && (live2d.targetId || live2d.currentId) && (live2d.targetId || live2d.currentId) !== next.vv.live2d) {
            loadLive2DModel(next.vv.live2d);
          } else if (!wasLive && live2d.loaded && !live2d.loading && !document.hidden && live2d.playEntrance) {
            live2d.playEntrance();
          }
          if (live2d.model) setLive2DActive(!document.hidden);
        } else {
          /* 第49棒：切离动态模式时撤掉还在等开场的入场；之后切回动态会重新走 playEntrance。 */
          if (live2d.entranceWait) { window.clearTimeout(live2d.entranceWait); live2d.entranceWait = 0; }
          live2d.entranceQueuedAt = 0;
          live2d.entrancePending = false;
          setLive2DActive(false);
        }
        const vvLocalPreset = /^local:/.test(String(next.vv.preset)) ? localArtEntry(String(next.vv.preset).slice(6)) : null;
        const vvImage = vvLocalPreset ? vvLocalPreset.url : (VV_PRESETS[next.vv.preset] || VV_PRESETS.vv);
        if (vv.src !== vvImage) vv.src = vvImage;
        /* 静态主人物的位置与大小（2.5）：100% = 原来的 94vh，x/y 为视口百分比 */
        const staticCfg = next.vv.staticConfig || { scale: 100, x: 0, y: 0 };
        vv.style.setProperty('--vv-scale', String(Math.max(0.5, Math.min(2, (Number(staticCfg.scale) || 100) / 100))));
        vv.style.setProperty('--vv-x', String(Number(staticCfg.x) || 0));
        vv.style.setProperty('--vv-y', String(Number(staticCfg.y) || 0));
        if (live2d.loaded) layoutLive2D();
      };

      /* 2.9.2：本地素材是异步从 IndexedDB 载入的，到齐后重放一次（LOGO 的早退要一起清掉） */
      try {
        window.addEventListener('dsh-exv-local-art', () => {
          logoArtNow = '';
          if (config) applyConfig(config);
        });
      } catch (error) { /* ignore */ }

      if (store) {
        applyConfig(config);
        var unsubscribe = store.subscribe(applyConfig);
      }
      /* 第58棒：视觉增强包配置变化（动态主人物+ 接管 / 解除接管）时立即重算一次 */
      try {
        window.addEventListener('dsh-exv-visual-config', () => { if (config) applyConfig(config); });
      } catch (error) { /* ignore */ }

      let targetX = 0;
      let targetY = 0;
      let raf = 0;
      let gridLast = 0;
      let pressActive = false;
      let lastPointerAt = 0;
      let lastLayerWrite = 0;
      /* 不再读取 prefers-reduced-motion，理由见 startRain 顶部注释。 */

      const updatePressGlow = () => {
        const press = (config && config.pointer && config.pointer.press) || { enabled: true, brightness: 100, radius: 108 };
        const brightness = Math.max(0, Math.min(200, Number(press.brightness) || 0));
        const radius = Math.max(40, Math.min(600, Number(press.radius) || 108));
        /* 光斑直径跟着「拖拽范围」走，透明度和「拖拽亮度」走 */
        const size = Math.max(120, radius * 2);
        pressGlow.style.width = `${size}px`;
        pressGlow.style.height = `${size}px`;
        pressGlow.style.margin = `-${size / 2}px 0 0 -${size / 2}px`;
        pressGlow.style.opacity = press.enabled === false ? '0' : String(Math.min(0.55, 0.10 + (brightness / 200) * 0.5));
      };

      const onPointerMove = (event) => {
        lastPointerAt = performance.now();
        targetX = (event.clientX / window.innerWidth - 0.5) * 2;
        targetY = (event.clientY / window.innerHeight - 0.5) * 2;
        pressGlow.style.left = `${event.clientX}px`;
        pressGlow.style.top = `${event.clientY}px`;
        if (pressActive) updatePressGlow();
      };
      const onPointerLeave = () => {
        targetX = 0;
        targetY = 0;
      };
      const onPressDown = (event) => {
        if (event.button !== 0) return;
        pressActive = true;
        pressGlow.style.left = `${event.clientX}px`;
        pressGlow.style.top = `${event.clientY}px`;
        updatePressGlow();
      };
      const onPressUp = () => {
        pressActive = false;
        pressGlow.style.opacity = '0';
      };

      const tick = () => {
        raf = requestAnimationFrame(tick);
        try {
        if (window.__dshExvDebug) window.__dshExvDebug.parallaxFrames += 1;
        const nowMs = performance.now();
        const time = nowMs / 1000;
        /* 指针静止时只有“呼吸”在动，15fps 足够（肉眼看不出来）；
           每帧写 transform 会让下面的毛玻璃面板反复重算背景模糊，代价很高。 */
        const pointerActive = pressActive || nowMs - lastPointerAt < 600;
        if (!pointerActive && nowMs - lastLayerWrite < 66) return;
        lastLayerWrite = nowMs;
        let widgetX = 0;
        let widgetY = 0;
        const rainConfig = config && config.rain ? config.rain : null;
        if (rainConfig && rainConfig.grid && time - gridLast >= 0.1) {
          gridLast = time;
          const strength = rainConfig.gridBreathing && rainConfig.gridBreathing.enabled !== false ? rainConfig.gridBreathing.amplitude / 100 : 0;
          const phase = 1 - 0.5 * strength * (0.5 - 0.5 * Math.cos(time * (Math.PI * 2 / 6)));
          grid.style.opacity = String((rainConfig.gridBrightness / 200) * phase);
        }
        const parallaxConfig = (config && config.parallax) || {};
        const layerStrength = (layer) => {
          if (!nodeLayerEnabled(parallaxConfig, layer)) return 0;
          return ((PARALLAX_BASE[layer] || 0) * layerPercent(parallaxConfig, layer)) / 100;
        };
        for (const node of nodes) {
          const layer = node.el.dataset.layer;
          const baseStrength = layerStrength(layer);
          const nextX = targetX * baseStrength;
          const nextY = targetY * baseStrength;
          node.x += (nextX - node.x) * node.ease;
          node.y += (nextY - node.y) * node.ease;
          const group = BREATH_GROUP[layer];
          const breathing = config && group && config[group] ? config[group].breathing : null;
          const amplitude = !breathing || breathing.enabled === false ? 0 : breathing.amplitude;
          const breatheX = Math.sin(time * 0.22) * amplitude;
          const breatheY = Math.cos(time * 0.27) * amplitude * (8 / 12);
          const direction = layer === 'vv' ? 1 : -1;
          const x = direction * (node.x + breatheX);
          const y = direction * (node.y + breatheY);
          /* 2.7.1：Live2D 模式下 vv 层不整体平移——平移会把画布下边缘推进屏幕，
             露出切断角色的硬边。改成同一份位移画在画布内（applyLive2DOffset）。 */
          if (layer === 'vv' && live2d.model && config && config.vv && config.vv.mode === 'live2d') {
            live2d.offsetX = x;
            live2d.offsetY = y;
            applyLive2DOffset();
            if (node.el.style.transform) node.el.style.transform = '';
            continue;
          }
          node.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        }
        /* 组件层：用自己的开关 + 强度直接跟鼠标（独立于 LOGO 层），
           呼吸也用自己那份（3.0 从 LOGO 层拆出来，以前是借 logos.breathing）。 */
        const widgetOn = nodeLayerEnabled(parallaxConfig, 'widget');
        const widgetStrength = (PARALLAX_BASE.widget * layerPercent(parallaxConfig, 'widget')) / 100;
        const widgetTargetX = widgetOn ? targetX * widgetStrength : 0;
        const widgetTargetY = widgetOn ? targetY * widgetStrength : 0;
        widgetX += (widgetTargetX - widgetX) * 0.09;
        widgetY += (widgetTargetY - widgetY) * 0.09;
        const widgetCfg = config && config.parallax ? config.parallax.widget : null;
        const widgetBreathing = widgetCfg ? widgetCfg.breathing : null;
        const widgetAmplitude = !widgetBreathing || widgetBreathing.enabled === false ? 0 : widgetBreathing.amplitude;
        const widgetBreatheX = Math.sin(time * 0.22) * widgetAmplitude;
        const widgetBreatheY = Math.cos(time * 0.27) * widgetAmplitude * (8 / 12);
        window.__dshWidgetMotion = { x: -(widgetX + widgetBreatheX), y: -(widgetY + widgetBreatheY) };
        } catch (error) {
          /* 单帧异常不能杀死背景循环 */
          if (!tick.reported) {
            tick.reported = true;
            console.error('[dsh-exv] parallax frame failed', error);
          }
        }
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('pointerdown', onPressDown);
      window.addEventListener('pointerup', onPressUp);
      window.addEventListener('pointercancel', onPressUp);
      window.addEventListener('blur', onPressUp);
      let pageActive = !document.hidden;
      const syncPageActivity = () => {
        /* 窗口有焦点时用户一定在看，即使 Chromium 把页面误判为 hidden 也照常跑 */
        pageActive = !document.hidden || document.hasFocus();
        if (window.__dshExvDebug) {
          window.__dshExvDebug.hidden = document.hidden;
          window.__dshExvDebug.focus = document.hasFocus();
          window.__dshExvDebug.pageActive = pageActive;
          window.__dshExvDebug.parallaxRaf = Boolean(raf);
        }
        if (pageActive) {
          if (!raf) tick();
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        rainControl.setActive(pageActive);
        vvTakenOver = vvOverrideOn();
        setLive2DActive(pageActive && Boolean(config && config.vv.mode === 'live2d') && !vvTakenOver);
        if (pageActive && live2d.model && config && config.vv.mode === 'live2d' && !vvTakenOver
          && !live2d.entrancePending
          && live2d.manager && live2d.manager.isFinished && live2d.manager.isFinished()
          && live2d.startIdle) {
          live2d.startIdle();
        }
      };
      document.addEventListener('visibilitychange', syncPageActivity);
      syncPageActivity();
      /* 自愈：窗口可见但循环停了（单帧异常或漏掉的可见性事件）时自动拉起 */
      const activityTimer = window.setInterval(syncPageActivity, 1500);

      return () => {
        cancelAnimationFrame(raf);
        window.clearInterval(activityTimer);
        document.removeEventListener('visibilitychange', syncPageActivity);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('pointerdown', onPressDown);
        window.removeEventListener('pointerup', onPressUp);
        window.removeEventListener('pointercancel', onPressUp);
        window.removeEventListener('blur', onPressUp);
        if (unsubscribe) unsubscribe();
        delete window.__dshWidgetMotion;
        delete window.__dshExvDebug;
        window.clearTimeout(live2d.idleTimer);
        if (live2d.entranceWait) { window.clearTimeout(live2d.entranceWait); live2d.entranceWait = 0; }
        live2d.entranceQueuedAt = 0;
        live2d.entrancePending = false;
        for (const [, entry] of live2d.cache) disposeLive2DEntry(entry);
        live2d.cache.clear();
        live2d.model = null;
        live2d.currentEntry = null;
        if (live2d.app) {
          try { live2d.app.destroy(true, { children: true }); } catch (error) { /* already gone */ }
          live2d.app = null;
        }
        rainControl.dispose();
        root.remove();
        style.remove();
      };
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.effect(() => {
          try {
            return mount();
          } catch (error) {
            /* 挂载异常会被宿主吞掉，这里留一份可查的现场 */
            window.__dshExvDebug = window.__dshExvDebug || {};
            window.__dshExvDebug.mountError = String((error && error.stack) || error);
            console.error('[dsh-exv] parallax mount failed', error);
            return () => {};
          }
        });
      },
    };
  },
});

