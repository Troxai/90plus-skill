import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './rmv_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 10: "Đau lòng lắm": Một câu của Mourinho vạch trần luật mới ở Real Madrid!
// Khung #10 "Một câu nói mở khoá" (Tifo Football) — hoàn tất trọn bộ 10/10 khung sườn!
// Thumbnail: tactical (bảng chiến thuật sân cỏ) + accent #FEBE10 (vàng hoàng gia Real Madrid)
// QUY TẮC TỐC ĐỘ: KHÓA CỨNG PLAYBACK = 1.0 (SPD = 1.15x từ tts_build.py)
const PLAYBACK = 1.0;
const SPD = 1.15 * PLAYBACK;
const T0: [number, number][] = [
	[0.0, 6.202], [6.522, 13.938], [14.258, 19.794], [20.114, 26.601],
	[26.921, 31.86], [32.18, 37.89], [38.21, 44.114], [44.434, 52.033],
	[52.353, 60.242], [60.562, 65.611], [65.93, 72.102], [72.422, 79.818],
	[80.138, 86.005], [86.325, 94.886], [95.206, 102.051], [102.371, 108.502],
	[108.822, 114.526], [114.846, 120.206], [120.526, 126.356], [126.676, 134.902],
	[135.222, 141.751], [142.071, 148.466], [148.786, 155.691], [156.012, 161.681],
	[162.001, 168.181], [168.501, 175.428], [175.748, 182.837], [183.157, 190.189],
	[190.509, 197.702],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const RMV_DUR = Math.round((197.702 / SPD + 2.8) * 30) / 30; // ~174.73s (160-180s Shorts, PLAYBACK=1.0!)

const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414';
const RM_NAVY = '#0E1F40';
const RM_GOLD = '#FEBE10';
const RM_GOLD_DK = '#9A6B00';
const BARCA = '#A50044';
const IVORY = '#D97706';
const ALARM = '#C62828';
const GREEN = '#2E7D32';
const cl = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const E = (t: number, a: number, b: number, e = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...cl, easing: e});
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const SIZE: Record<string, [number, number]> = SIZES as unknown as Record<string, [number, number]>;
const r = (i: number, f = 0) => T[i][0] + (T[i][1] - T[i][0]) * f;

const Paper: React.FC<{children?: React.ReactNode}> = ({children}) => (
	<AbsoluteFill style={{background: '#e9e9e7'}}>
		<Img src={staticFile('mz/paper.jpg')} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55, mixBlendMode: 'multiply'}} />
		{children}
	</AbsoluteFill>
);

const RealCrest: React.FC<{size?: number}> = ({size = 40}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<path d="M 32 22 L 38 10 L 50 18 L 62 10 L 68 22 Z" fill={RM_GOLD} stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
		<circle cx="50" cy="58" r="34" fill="#FFFFFF" stroke={RM_GOLD} strokeWidth="6" />
		<line x1="28" y1="36" x2="72" y2="80" stroke={RM_NAVY} strokeWidth="10" />
		<text x="50" y="65" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize="22" fill={RM_NAVY} letterSpacing="-1">RM</text>
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name: string; c: string; tc?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name, c, tc = '#f5f1e8', rot = -2.2, size = 22, crest = false}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 5, background: c, padding: `${size * 0.28}px ${size * 0.54}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.26)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 10}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.18) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><RealCrest size={size * 1.4} /></span>}
			<span style={{position: 'relative', fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: size * 0.08, color: tc, whiteSpace: 'nowrap'}}>{name}</span>
		</div>
	);
};

const Circle: React.FC<{x: number; y: number; r: number; c: string; t: number; a: number}> = ({x, y, r: rr, c, t, a}) => {
	const u = E(t, a, a + 0.5, Easing.out(Easing.back(1.35)));
	return <div style={{position: 'absolute', left: x - rr, top: y - rr, width: 2 * rr, height: 2 * rr, borderRadius: '50%', background: c, transform: `scale(${u})`, filter: 'url(#rough)', zIndex: 1}} />;
};

const Ground: React.FC<{y: number; t: number; a: number}> = ({y, t, a}) => (
	<div style={{position: 'absolute', left: 70, top: y, height: 4, width: 940 * E(t, a, a + 0.45), background: INK, zIndex: 2}} />
);

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string}> = ({t, a, txt, y = 410, x = 0, w = W, size = 320, c = RM_GOLD}) => {
	const u = E(t, a, a + 0.45, Easing.out(Easing.back(1.2)));
	const drift = Math.sin(t * 0.9) * 8;
	const scale = lerp(1.12, 1.0, u) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.005));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', zIndex: 1, opacity: u * 0.94, transform: `translateY(${drift}px) scale(${scale})`, fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: size, lineHeight: 0.92, color: c, WebkitTextStroke: `4px ${INK}`, textShadow: '12px 16px 0 rgba(0,0,0,.14)'}}>
			{txt}
		</div>
	);
};

const Fig: React.FC<{src: string; sizeKey: string; x: number; y: number; h: number; t: number; a: number; from?: 'left' | 'right' | 'up' | 'none'; ghost?: boolean}> = ({src, sizeKey, x, y, h, t, a, from = 'none', ghost = true}) => {
	const [w0, h0] = SIZE[sizeKey] ?? [460, 1200];
	const w = (w0 / h0) * h;
	const u = E(t, a, a + 0.55, Easing.out(Easing.back(1.3)));
	const dx = (from === 'left' ? -680 * (1 - u) : from === 'right' ? 680 * (1 - u) : 0) + Math.sin(t * 0.8 + x * 0.01) * 7;
	const dy = from === 'up' ? -220 * (1 - u) : from === 'none' ? 40 * (1 - E(t, a, a + 0.45)) : 0;
	const gx = h * 0.019, gy = h * 0.003;
	const breathe = (1 + 0.01 * Math.sin(t * 1.4 + x)) * (1 + Math.min(0.035, Math.max(0, t - a) * 0.005));
	const im = (gh: boolean) => (
		<Img src={staticFile(src)} style={{position: 'absolute', left: gh ? -gx : 0, top: gh ? gy : 0, width: w, height: h, filter: gh ? 'grayscale(1) brightness(.3)' : undefined, opacity: gh ? 0.35 : 1}} />
	);
	return (
		<div style={{position: 'absolute', left: x - w / 2 + dx, top: y - h + dy, width: w, height: h, zIndex: 2, transformOrigin: '50% 100%', transform: `scale(${breathe})`, opacity: Math.min(1, u * 1.4)}}>
			{ghost && im(true)}
			{im(false)}
		</div>
	);
};

const S: React.FC<{x: number; y: number; t: number; a: number; size?: number; c?: string; w?: number; children: React.ReactNode}> = ({x, y, t, a, size = 46, c = INK, w = 940, children}) => {
	const u = E(t, a, a + 0.42);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: SERIF, fontSize: size, color: c, lineHeight: 1.18, opacity: Math.min(1, u * 2), clipPath: `inset(-20% ${(1 - u) * 100}% -20% 0)`, transform: `translateX(${(1 - u) * -32}px)`, zIndex: 4}}>
			{children}
		</div>
	);
};
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = RM_GOLD_DK}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string}> = ({x, y, label, val, t, a, w = 940, vc = RM_NAVY, bar = GREEN}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -28}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 19, letterSpacing: 1.4, textTransform: 'uppercase', opacity: 0.86, maxWidth: w * 0.65}}>{label}</span>
				<span style={{fontSize: 40, fontWeight: 700, color: vc, whiteSpace: 'nowrap'}}>{val}</span>
			</div>
			<div style={{height: 6, background: bar, width: `${E(t, a + 0.15, a + 0.7) * 100}%`, marginTop: 8}} />
		</div>
	);
};

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, text, c = ALARM, rot = -6, size = 24}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.25, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${lerp(1.45, 1, u)})`, opacity: u, border: `6px solid ${c}`, color: c, fontFamily: MONO, fontWeight: 700, fontSize: size, padding: '6px 16px', letterSpacing: 2, zIndex: 6, background: 'rgba(233,233,231,.94)', whiteSpace: 'nowrap'}}>
			{text}
		</div>
	);
};

const Clip: React.FC<{x: number; y: number; w?: number; t: number; a: number; src: string; rot?: number; border?: string; children: React.ReactNode}> = ({x, y, w = 940, t, a, src, rot = -1, border = INK, children}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(1.7)));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${u}) rotate(${rot}deg)`, transformOrigin: '0 0', opacity: Math.min(1, u), background: '#faf8f2', padding: '16px 22px', boxShadow: '10px 14px 0 rgba(0,0,0,.2)', borderTop: `7px solid ${border}`, zIndex: 4}}>
			<div style={{fontFamily: MONO, fontSize: 16, letterSpacing: 2, color: '#666', textTransform: 'uppercase', marginBottom: 6}}>{src}</div>
			<div style={{fontFamily: SERIF, fontSize: 29, lineHeight: 1.28, color: INK}}>{children}</div>
		</div>
	);
};

const Arrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = RM_NAVY, w = 8}) => {
	const u = E(t, a, a + dur, Easing.out(Easing.cubic));
	if (u <= 0) return null;
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5}}>
			<path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray="18 14" strokeLinecap="round" opacity={u} style={{clipPath: `inset(0 ${(1 - u) * 100}% 0 0)`}} />
		</svg>
	);
};

// Sơ đồ minh hoạ "Cánh trái hai chiều" của Mourinho (Tifo Football Khung #10)
const TwoWayWingPitch: React.FC<{t: number; a: number; y?: number}> = ({t, a, y = 372}) => {
	const u = E(t, a, a + 0.45);
	const up = E(t, a + 0.4, a + 1.4, Easing.inOut(Easing.cubic));
	const dn = E(t, a + 1.0, a + 2.1, Easing.inOut(Easing.cubic));
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, height: 420, opacity: u, zIndex: 3, perspective: 1800}}>
			<div style={{position: 'relative', width: 940, height: 420, transform: 'rotateX(22deg)', transformStyle: 'preserve-3d', background: 'rgba(255,255,255,.62)', border: `4px solid ${INK}`, boxShadow: '0 22px 34px rgba(0,0,0,.18)'}}>
				<svg width={940} height={420} style={{position: 'absolute', inset: 0}}>
					{/* Left-wing corridor highlighted */}
					<rect x={22} y={22} width={285} height={340} fill="rgba(254,190,16,.24)" stroke={RM_GOLD_DK} strokeWidth={4} strokeDasharray="14 10" />
					{/* Pitch lines */}
					<line x1={0} y1={210} x2={940} y2={210} stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
					<circle cx={470} cy={210} r={62} fill="none" stroke={INK} strokeWidth={3} />
					<rect x={320} y={0} width={300} height={88} fill="rgba(14,31,64,.06)" stroke={INK} strokeWidth={3} />
					<rect x={320} y={332} width={300} height={88} fill="rgba(14,31,64,.06)" stroke={INK} strokeWidth={3} />
					{/* Attack arrow UP */}
					<path d="M 110 295 L 110 72" fill="none" stroke={GREEN} strokeWidth={11} strokeLinecap="round" strokeDasharray="240" strokeDashoffset={(1 - up) * 240} />
					<polygon points="110,44 90,82 130,82" fill={GREEN} opacity={up} />
					<text x={110} y={334} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={15} fill={GREEN}>CÔNG ↑</text>
					{/* Defend arrow DOWN */}
					<path d="M 225 72 L 225 295" fill="none" stroke={ALARM} strokeWidth={11} strokeLinecap="round" strokeDasharray="240" strokeDashoffset={(1 - dn) * 240} />
					<polygon points="225,322 205,284 245,284" fill={ALARM} opacity={dn} />
					<text x={225} y={54} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={15} fill={ALARM}>THỦ ↓</text>
					{/* Central Mbappé marker */}
					<circle cx={470} cy={96} r={22} fill={RM_NAVY} stroke={RM_GOLD} strokeWidth={4} />
					<text x={470} y={102} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={14} fill="#fff">KM9</text>
					<text x={515} y={102} fontFamily={MONO} fontWeight={700} fontSize={16} fill={RM_NAVY}>MBAPPÉ (TRUNG LỘ)</text>
					{/* Diomande / Vini dual marker */}
					<circle cx={167} cy={190} r={26} fill={RM_GOLD} stroke={INK} strokeWidth={4} />
					<text x={167} y={196} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={15} fill={INK}>LW</text>
					<text x={335} y={248} fontFamily={MONO} fontWeight={700} fontSize={18} fill={INK}>← HÀNH LANG CÁNH TRÁI</text>
					<text x={335} y={278} fontFamily={MONO} fontSize={15} fill="#555">Yêu cầu: Đột biến + Bọc lót phòng ngự</text>
					<text x={26} y={400} fontFamily={MONO} fontWeight={700} fontSize={15} fill="#555">SƠ ĐỒ MINH HOẠ · HỆ THỐNG REAL MADRID 2026/27</text>
				</svg>
			</div>
		</div>
	);
};

// Thẻ đỏ rút thẳng (10/10/2026 vs Villarreal)
const RedCardPop: React.FC<{x: number; y: number; t: number; a: number}> = ({x, y, t, a}) => {
	const u = E(t, a, a + 0.35, Easing.out(Easing.back(2.0)));
	if (u <= 0) return null;
	return (
		<div style={{position: 'absolute', left: x, top: y, width: 175, height: 240, borderRadius: 16, background: ALARM, border: `6px solid ${INK}`, boxShadow: '12px 16px 0 rgba(0,0,0,.28)', transform: `rotate(-8deg) scale(${u})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, zIndex: 6}}>
			<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: '#fff', letterSpacing: 2}}>10/10</div>
			<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 19, color: '#fff', textAlign: 'center', padding: '0 8px'}}>THẺ ĐỎ<br />4 TRẬN</div>
		</div>
	);
};

const Scene: React.FC<{t: number; start: number; end: number; children: React.ReactNode}> = ({t, start, end, children}) => {
	if (t < start - 0.35 || t > end + 0.35) return null;
	const enter = E(t, start - 0.3, start + 0.08, Easing.out(Easing.cubic));
	const exit = E(t, end - 0.08, end + 0.3, Easing.in(Easing.cubic));
	const dx = (1 - enter) * 140 - exit * 140;
	const op = Math.min(1, enter * 1.4) * (1 - exit);
	return <AbsoluteFill style={{transform: `translateX(${dx}px)`, opacity: op}}>{children}</AbsoluteFill>;
};

export const RMVVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = RMV_DUR;
	const s = (i: number) => T[i][0];

	return (
		<AbsoluteFill style={{background: '#e9e9e7', overflow: 'hidden'}}>
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<defs>
					<filter id="rough">
						<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" result="n" />
						<feDisplacementMap in="SourceGraphic" in2="n" scale="16" />
					</filter>
				</defs>
			</svg>

			<Paper>
				{/* SCENE 1A (lines 0-1): Khung #10 Câu nói mở khoá — "Đau lòng lắm" */}
				<Scene t={t} start={0} end={s(2)}>
					<ClubBadge x={70} y={92} t={t} a={0.05} name="REAL MADRID · 20/12/2026" c={RM_NAVY} crest size={19} />
					<Stamp x={575} y={99} t={t} a={r(0, 0.2)} text="KHUNG #10 · TIFO" c={RM_GOLD_DK} rot={3} size={18} />
					<div style={{position: 'absolute', left: 70, top: 205, width: 940, fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 108, lineHeight: 1.0, color: RM_NAVY, opacity: E(t, 0.06, 0.45), zIndex: 4}}>
						“Đau lòng lắm!”
					</div>
					<S x={70} y={338} t={t} a={0.22} size={42}>
						— <B c={RM_NAVY}>José Mourinho</B> khi cất <B c={ALARM}>Vinícius Júnior</B> trên ghế dự bị
					</S>
					{/* Scoreboard Card at line 1 */}
					<div style={{position: 'absolute', left: 70, top: 500, width: 940, background: '#faf8f2', padding: '22px 26px', borderTop: `8px solid ${RM_GOLD}`, boxShadow: '10px 12px 0 rgba(0,0,0,.2)', zIndex: 4, opacity: E(t, s(1), s(1) + 0.35)}}>
						<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 18, fontWeight: 700, color: '#555'}}>
							<span>ESTADIO ABANCA-RIAZOR · LA LIGA</span>
							<span style={{color: ALARM}}>PHÚT 81'</span>
						</div>
						<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12}}>
							<span style={{fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: INK}}>Deportivo</span>
							<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 54, color: RM_NAVY, background: RM_GOLD, padding: '4px 20px'}}>0 – 3</span>
							<span style={{fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: RM_NAVY}}>Real Madrid</span>
						</div>
						<div style={{fontFamily: MONO, fontSize: 17, color: '#444', marginTop: 12}}>
							Mbappé lập cú đúp sinh nhật 28 tuổi · Bellingham ấn định · <b style={{color: ALARM}}>Số 7 chỉ vào đá 9 phút cuối</b>
						</div>
					</div>
					{/* Bench silhouette */}
					<div style={{position: 'absolute', left: 70, top: 760, width: 940, opacity: E(t, s(1) + 0.3, s(1) + 0.7), zIndex: 3}}>
						<svg width={940} height={82} viewBox="0 0 940 82">
							<rect x={10} y={14} width={920} height={26} fill={RM_NAVY} stroke={INK} strokeWidth={4} />
							<rect x={40} y={40} width={22} height={36} fill={INK} />
							<rect x={878} y={40} width={22} height={36} fill={INK} />
							<text x={470} y={33} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={17} fill={RM_GOLD} letterSpacing={4}>GHẾ DỰ BỊ · VINÍCIUS JÚNIOR (#7)</text>
						</svg>
					</div>
					<Circle x={540} y={1420} r={275} c={RM_GOLD} t={t} a={0.12} />
					<Fig src="rmv/rmv_mourinho.png" sizeKey="rmv_mourinho" x={540} y={1845} h={865} t={t} a={0.12} from="up" />
					<Ground y={1845} t={t} a={0.08} />
				</Scene>

				{/* SCENE 1B (lines 2-4): Riazor chế giễu, Arsenal 0' & Câu hỏi lớn */}
				<Scene t={t} start={s(2)} end={s(5)}>
					<ClubBadge x={70} y={92} t={t} a={s(2) + 0.05} name="VINÍCIUS #7 · CÂU HỎI LỚN" c={RM_NAVY} crest size={21} />
					<Clip x={70} y={208} w={940} t={t} a={s(2)} src="BEIN SPORTS · SÂN RIAZOR (20/12/2026)" border={RM_GOLD} rot={-0.8}>
						Khán đài hát trêu <B c={ALARM}>“cầu thủ dự bị!”</B> — Vinícius đáp lại bằng cái nhún vai và <B c={RM_NAVY}>chỉ tay lên bảng tỷ số 3–0</B>.
					</Clip>
					<BigNum t={t} a={s(3) + 0.08} txt="0'" x={35} w={500} y={455} size={320} c={ALARM} />
					<Stamp x={70} y={795} t={t} a={s(3) + 0.25} text="VS ARSENAL 4–2 · 09/12" c={ALARM} rot={-5} size={23} />
					<div style={{position: 'absolute', left: 70, top: 895, width: 515, background: RM_NAVY, padding: '18px 22px', borderLeft: `10px solid ${RM_GOLD}`, boxShadow: '8px 10px 0 rgba(0,0,0,.2)', opacity: E(t, s(3) + 0.35, s(3) + 0.7), zIndex: 4}}>
						<div style={{fontFamily: MONO, fontSize: 16, color: RM_GOLD, fontWeight: 700}}>CHAMPIONS LEAGUE · LONDON</div>
						<div style={{fontFamily: SERIF, fontSize: 31, color: '#fff', marginTop: 6, lineHeight: 1.25}}>Không đá 1 phút nào trước chính đội từng theo đuổi mình mùa hè!</div>
					</div>
					<S x={70} y={1180} t={t} a={s(4)} size={42} w={515}>
						Vì sao một người từng <B c={RM_NAVY}>bất khả xâm phạm</B> ở Bernabéu lại bị cất trên băng ghế <B c={ALARM}>lạnh lẽo</B> đến thế?
					</S>
					<Circle x={815} y={1450} r={225} c={RM_NAVY} t={t} a={s(2) + 0.1} />
					<Fig src="rmv/rmv_vinicius.png" sizeKey="rmv_vinicius" x={815} y={1845} h={820} t={t} a={s(2) + 0.1} from="right" />
					<Arrow d="M 555 560 Q 650 610 730 980" t={t} a={s(3) + 0.2} c={ALARM} w={7} />
					<Ground y={1845} t={t} a={s(2) + 0.1} />
				</Scene>

				{/* SCENE 2 (lines 5-9): Công cụ trung tâm "Cánh trái hai chiều" + Mbappé 38 + Courtois 7 */}
				<Scene t={t} start={s(5)} end={s(10)}>
					<ClubBadge x={70} y={92} t={t} a={s(5) + 0.05} name="TRIẾT LÝ 90+ · CÁNH TRÁI HAI CHIỀU" c={RM_GOLD} tc={INK} size={20} />
					<S x={70} y={204} t={t} a={s(5) + 0.08} size={46}>
						Một câu nói mở khóa luật mới của <B c={RM_NAVY}>Mourinho</B>
					</S>
					<TwoWayWingPitch t={t} a={s(5) + 0.15} y={365} />
					<div style={{position: 'absolute', left: 70, top: 830, width: 940, display: 'flex', gap: 16, zIndex: 4}}>
						<div style={{flex: 1, background: '#faf8f2', borderTop: `7px solid ${GREEN}`, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, s(6), s(6) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 16, color: GREEN, fontWeight: 700}}>CÓ BÓNG ✓</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 28, color: INK, marginTop: 4}}>Đột biến &amp; qua người 1v1</div>
						</div>
						<div style={{flex: 1, background: '#faf8f2', borderTop: `7px solid ${ALARM}`, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, s(6) + 0.25, s(6) + 0.65)}}>
							<div style={{fontFamily: MONO, fontSize: 16, color: ALARM, fontWeight: 700}}>KHÔNG BÓNG ✓</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 28, color: INK, marginTop: 4}}>Lùi sâu, tắc bóng &amp; pressing</div>
						</div>
					</div>
					<BigNum t={t} a={s(7) + 0.08} txt="38" x={30} w={520} y={1000} size={290} c={RM_GOLD} />
					<div style={{position: 'absolute', left: 70, top: 1300, width: 515, fontFamily: MONO, fontSize: 18, fontWeight: 700, color: RM_NAVY, opacity: E(t, s(7) + 0.2, s(7) + 0.55), zIndex: 4}}>
						MBAPPÉ · SINH NHẬT 28 · 38 BÀN / 2026
					</div>
					<Stat x={70} y={1365} label="xG VS DEPORTIVO (14 SÚT)" val="3,31" t={t} a={s(8)} w={500} vc={RM_NAVY} bar={RM_GOLD} />
					<Stat x={70} y={1495} label="COURTOIS PHẢI CỨU THUA" val="7 LẦN" t={t} a={s(8) + 0.25} w={500} vc={ALARM} bar={ALARM} />
					<Circle x={810} y={1460} r={220} c={RM_NAVY} t={t} a={s(7)} />
					<Fig src="rmv/rmv_mbappe.png" sizeKey="rmv_mbappe" x={810} y={1845} h={775} t={t} a={s(7)} from="right" />
					<Ground y={1845} t={t} a={s(6)} />
				</Scene>

				{/* SCENE 3A (lines 9-11): Yan Diomande — 54 pha rê bóng ngang Vinícius 2021-22 */}
				<Scene t={t} start={s(9)} end={s(12)}>
					<ClubBadge x={70} y={92} t={t} a={s(9) + 0.05} name="BỜ BIỂN NGÀ · YAN DIOMANDE #25" c={IVORY} size={21} />
					<S x={70} y={208} t={t} a={s(9) + 0.08} size={46}>
						Khi có bóng: ngang <B c={RM_NAVY}>đỉnh cao</B> của chính <B c={RM_GOLD_DK}>Vinícius!</B>
					</S>
					<BigNum t={t} a={s(10) + 0.08} txt="54" x={30} w={540} y={390} size={325} c={RM_GOLD} />
					<Stamp x={70} y={735} t={t} a={s(10) + 0.28} text="KỶ LỤC 10 MÙA LA LIGA" c={RM_NAVY} rot={-5} size={23} />
					{/* Dual equal bar comparison */}
					<div style={{position: 'absolute', left: 70, top: 860, width: 525, background: '#faf8f2', padding: '20px 22px', borderTop: `7px solid ${RM_GOLD}`, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', zIndex: 4}}>
						<div style={{fontFamily: MONO, fontSize: 16, fontWeight: 700, color: '#555', marginBottom: 14}}>RÊ BÓNG THÀNH CÔNG · 18 VÒNG (GOAL.COM)</div>
						{[
							{name: 'DIOMANDE (26/27)', val: '54', pct: 100, c: RM_GOLD, tc: INK, at: s(10)},
							{name: 'VINÍCIUS (21/22)', val: '54', pct: 100, c: RM_NAVY, tc: RM_GOLD, at: s(11)},
						].map((row, idx) => (
							<div key={idx} style={{marginBottom: idx === 0 ? 18 : 0}}>
								<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 18, fontWeight: 700, color: INK}}>
									<span>{row.name}</span><span style={{color: idx === 0 ? RM_GOLD_DK : RM_NAVY}}>{row.val}</span>
								</div>
								<div style={{height: 28, background: '#e5e5e0', marginTop: 6}}>
									<div style={{height: '100%', background: row.c, width: `${row.pct * E(t, row.at, row.at + 0.7)}%`}} />
								</div>
							</div>
						))}
						<div style={{fontFamily: SERIF, fontSize: 25, color: '#444', marginTop: 14, lineHeight: 1.25}}>
							Mùa 2021–22 chính là năm Vinícius ghi bàn định đoạt chung kết <b style={{color: RM_NAVY}}>Champions League #14</b>.
						</div>
					</div>
					<Circle x={810} y={1450} r={225} c={RM_GOLD} t={t} a={s(9) + 0.15} />
					<Fig src="rmv/rmv_diomande.png" sizeKey="rmv_diomande" x={810} y={1845} h={805} t={t} a={s(9) + 0.15} from="left" />
					<Stamp x={70} y={1470} t={t} a={s(11) + 0.3} text="20 TUỔI · NGANG ĐỈNH!" c={GREEN} rot={-5} size={25} />
					<Ground y={1845} t={t} a={s(9)} />
				</Scene>

				{/* SCENE 3B (lines 12-14): Killer Stat 53 tackles & interceptions + G+A 11 vs 8 */}
				<Scene t={t} start={s(12)} end={s(15)}>
					<ClubBadge x={70} y={92} t={t} a={s(12) + 0.05} name="VŨ KHÍ THẦM LẶNG · GOAL.COM" c={RM_NAVY} crest size={20} />
					<S x={70} y={208} t={t} a={s(12) + 0.08} size={46}>
						Dẫn đầu <B c={ALARM}>phòng ngự hàng công</B> cả Real &amp; Barca!
					</S>
					<BigNum t={t} a={s(12) + 0.15} txt="53" x={580} w={420} y={350} size={295} c={ALARM} />
					{/* 4-bar defensive chart */}
					<div style={{position: 'absolute', left: 70, top: 375, width: 525, background: '#faf8f2', padding: '18px 22px', borderTop: `7px solid ${ALARM}`, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', zIndex: 4}}>
						<div style={{fontFamily: MONO, fontSize: 15, fontWeight: 700, color: '#555', marginBottom: 12}}>TẮC BÓNG + ĐÁNH CHẶN (LA LIGA 26/27)</div>
						{[
							{name: 'DIOMANDE (RM)', val: '53', pct: 100, c: RM_GOLD, at: s(12) + 0.2},
							{name: 'BELLINGHAM (RM)', val: '49', pct: 92, c: RM_NAVY, at: s(13)},
							{name: 'ARDA GÜLER (RM)', val: '36', pct: 68, c: '#666', at: s(13) + 0.2},
							{name: 'LAMINE YAMAL (FCB)', val: '34', pct: 64, c: BARCA, at: s(13) + 0.4},
						].map((row, idx) => (
							<div key={idx} style={{marginBottom: idx < 3 ? 13 : 0}}>
								<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 16, fontWeight: 700, color: INK}}>
									<span>{row.name}</span><span style={{color: idx === 0 ? ALARM : INK}}>{row.val}</span>
								</div>
								<div style={{height: 22, background: '#e5e5e0', marginTop: 4}}>
									<div style={{height: '100%', background: row.c, width: `${row.pct * E(t, row.at, row.at + 0.6)}%`}} />
								</div>
							</div>
						))}
					</div>
					{/* G+A card */}
					<div style={{position: 'absolute', left: 70, top: 880, width: 525, display: 'flex', flexDirection: 'column', gap: 14, zIndex: 4}}>
						<div style={{background: RM_NAVY, borderLeft: `10px solid ${RM_GOLD}`, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.2)', opacity: E(t, s(14), s(14) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 15, color: RM_GOLD, fontWeight: 700}}>DIOMANDE · 23 TRẬN (MỌI ĐẤU TRƯỜNG)</div>
							<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4}}>
								<span style={{fontFamily: SERIF, fontWeight: 700, fontSize: 30, color: '#fff'}}>5 bàn + 6 kiến tạo</span>
								<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: RM_GOLD}}>11 G+A</span>
							</div>
						</div>
						<div style={{background: '#faf8f2', borderLeft: `10px solid #888`, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.15)', opacity: E(t, s(14) + 0.25, s(14) + 0.65)}}>
							<div style={{fontFamily: MONO, fontSize: 15, color: '#666', fontWeight: 700}}>VINÍCIUS · 20 TRẬN (17 ĐÁ CHÍNH)</div>
							<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4}}>
								<span style={{fontFamily: SERIF, fontWeight: 700, fontSize: 30, color: INK}}>5 bàn + 3 kiến tạo</span>
								<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: '#555'}}>8 G+A</span>
							</div>
						</div>
					</div>
					<Circle x={815} y={1460} r={220} c={RM_NAVY} t={t} a={s(12) + 0.1} />
					<Fig src="rmv/rmv_diomande.png" sizeKey="rmv_diomande" x={815} y={1845} h={775} t={t} a={s(12) + 0.1} from="right" />
					<Arrow d="M 760 1070 Q 540 1200 320 1370" t={t} a={s(12) + 0.45} c={ALARM} w={8} />
					<Stamp x={70} y={1470} t={t} a={s(14) + 0.3} text="HƠN CẢ CÔNG & THỦ!" c={GREEN} rot={-5} size={24} />
					<Ground y={1845} t={t} a={s(12)} />
				</Scene>

				{/* SCENE 4 (lines 15-17): 8/8 wins without Vini starting + 6/6 UCL */}
				<Scene t={t} start={s(15)} end={s(18)}>
					<ClubBadge x={70} y={92} t={t} a={s(15) + 0.05} name="CON SỐ GÂY SỐC · 2026/27" c={GREEN} size={21} />
					<S x={70} y={208} t={t} a={s(15) + 0.08} size={46}>
						Không <B c={RM_NAVY}>Vinícius</B> đá chính: Real Madrid <B c={GREEN}>toàn thắng cả 8!</B>
					</S>
					<BigNum t={t} a={s(15) + 0.15} txt="8/8" x={0} w={W} y={355} size={315} c={GREEN} />
					<Stamp x={650} y={405} t={t} a={s(15) + 0.4} text="100% TOÀN THẮNG" c={GREEN} rot={7} size={21} />
					{/* Split record card */}
					<div style={{position: 'absolute', left: 70, top: 715, width: 940, background: '#faf8f2', padding: '22px 26px', borderTop: `7px solid ${RM_NAVY}`, boxShadow: '8px 12px 0 rgba(0,0,0,.18)', zIndex: 4}}>
						<div style={{marginBottom: 22}}>
							<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 19, fontWeight: 700, color: INK}}>
								<span>KHÔNG ĐÁ CHÍNH (8 TRẬN)</span><span style={{color: GREEN}}>8T · 0H · 0B</span>
							</div>
							<div style={{height: 30, background: '#e5e5e0', marginTop: 8}}>
								<div style={{height: '100%', background: GREEN, width: `${100 * E(t, s(15) + 0.2, s(15) + 0.85)}%`}} />
							</div>
						</div>
						<div>
							<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 19, fontWeight: 700, color: INK}}>
								<span>ĐÁ CHÍNH (17 TRẬN)</span><span style={{color: ALARM}}>13T · 1H · 3B</span>
							</div>
							<div style={{display: 'flex', height: 30, background: '#e5e5e0', marginTop: 8, overflow: 'hidden'}}>
								<div style={{height: '100%', background: RM_NAVY, width: `${76.5 * E(t, s(16), s(16) + 0.65)}%`}} />
								<div style={{height: '100%', background: '#94a3b8', width: `${5.9 * E(t, s(16) + 0.2, s(16) + 0.7)}%`}} />
								<div style={{height: '100%', background: ALARM, width: `${17.6 * E(t, s(16) + 0.3, s(16) + 0.8)}%`}} />
							</div>
						</div>
						<div style={{fontFamily: MONO, fontSize: 15, color: '#666', marginTop: 14}}>
							Nguồn: Goal.com / Foot Africa · Đủ 25 trận (14T–1H–3B La Liga · 6T UCL · 1T Cúp Nhà vua)
						</div>
					</div>
					{/* UCL 6/6 box */}
					<div style={{position: 'absolute', left: 70, top: 1080, width: 525, background: RM_NAVY, borderTop: `8px solid ${RM_GOLD}`, padding: '22px 24px', boxShadow: '10px 12px 0 rgba(0,0,0,.22)', opacity: E(t, s(17), s(17) + 0.4), zIndex: 4}}>
						<div style={{fontFamily: MONO, fontSize: 16, color: RM_GOLD, fontWeight: 700}}>UEFA CHAMPIONS LEAGUE 2026/27</div>
						<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 54, color: '#fff', marginTop: 6}}>6/6 toàn thắng</div>
						<div style={{fontFamily: MONO, fontSize: 17, color: '#e2e8f0', marginTop: 8, lineHeight: 1.45}}>
							Đội duy nhất toàn thắng cả vòng bảng · Sớm vào vòng 16 đội · Hạ Arsenal 4–2 ngay tại Emirates!
						</div>
					</div>
					<Circle x={810} y={1455} r={220} c={RM_GOLD} t={t} a={s(16)} />
					<Fig src="rmv/rmv_mourinho.png" sizeKey="rmv_mourinho" x={810} y={1845} h={775} t={t} a={s(16)} from="right" />
					<Stamp x={70} y={1495} t={t} a={s(17) + 0.35} text="DUY NHẤT CHÂU ÂU!" c={RM_NAVY} rot={-5} size={24} />
					<Ground y={1845} t={t} a={s(15)} />
				</Scene>

				{/* SCENE 5A (lines 18-20): Cú lật ngày 06/08/2026 & €140M Diomande */}
				<Scene t={t} start={s(18)} end={s(21)}>
					<ClubBadge x={70} y={92} t={t} a={s(18) + 0.05} name="CÚ LẬT · BƯỚC NGOẶT LỊCH SỬ" c={ALARM} size={21} />
					<BigNum t={t} a={s(18) + 0.1} txt="06/08" x={0} w={W} y={208} size={275} c={RM_NAVY} />
					<div style={{position: 'absolute', left: 0, width: W, top: 485, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, letterSpacing: 4, color: ALARM, opacity: E(t, s(18) + 0.3, s(18) + 0.65), zIndex: 4}}>
						CÙNG MỘT NGÀY · NĂM 2026
					</div>
					{/* Twin contract cards */}
					<div style={{position: 'absolute', left: 70, top: 555, width: 940, display: 'flex', gap: 16, zIndex: 4}}>
						<div style={{flex: 1, background: '#faf8f2', borderTop: `8px solid ${RM_NAVY}`, padding: '18px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: E(t, s(19), s(19) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 15, color: '#555', fontWeight: 700}}>VINÍCIUS JÚNIOR</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 38, color: RM_NAVY, marginTop: 4}}>Gia hạn 2032</div>
							<div style={{fontFamily: MONO, fontSize: 16, color: '#444', marginTop: 4}}>6 năm · Khép tin đồn Arsenal</div>
						</div>
						<div style={{flex: 1, background: RM_NAVY, borderTop: `8px solid ${RM_GOLD}`, padding: '18px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)', opacity: E(t, s(19) + 0.3, s(19) + 0.7)}}>
							<div style={{fontFamily: MONO, fontSize: 15, color: RM_GOLD, fontWeight: 700}}>YAN DIOMANDE</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 38, color: '#fff', marginTop: 4}}>Từ RB Leipzig</div>
							<div style={{fontFamily: MONO, fontSize: 16, color: '#e2e8f0', marginTop: 4}}>HĐ 7 năm tới 2033</div>
						</div>
					</div>
					<BigNum t={t} a={s(20) + 0.1} txt="140M€" x={25} w={565} y={880} size={205} c={RM_GOLD} />
					<Clip x={70} y={1140} w={515} t={t} a={s(20) + 0.2} src="THE ATHLETIC · BBC SPORT" border={RM_GOLD} rot={-1}>
						<B c={RM_NAVY}>€125M + €15M phụ phí</B> — phá kỷ lục Real Madrid (Bellingham) và kỷ lục châu Phi của <B c={IVORY}>Nicolas Pépé</B>!
					</Clip>
					<Circle x={815} y={1460} r={220} c={RM_GOLD} t={t} a={s(19)} />
					<Fig src="rmv/rmv_vinicius.png" sizeKey="rmv_vinicius" x={815} y={1845} h={765} t={t} a={s(19)} from="right" />
					<Stamp x={70} y={1495} t={t} a={s(20) + 0.4} text="TRỚ TRÊU TỘT ĐỘ!" c={ALARM} rot={-5} size={25} />
					<Ground y={1845} t={t} a={s(19)} />
				</Scene>

				{/* SCENE 5B (lines 21-23): Dòng thời gian Alonso → Thẻ đỏ 10/10 → 3 kỷ lục Diomande */}
				<Scene t={t} start={s(21)} end={s(24)}>
					<ClubBadge x={70} y={92} t={t} a={s(21) + 0.05} name="TỪ SIÊU KINH ĐIỂN → THẺ ĐỎ" c={RM_NAVY} crest size={20} />
					<S x={70} y={208} t={t} a={s(21) + 0.08} size={45}>
						Quyền lực đổi chiều chỉ sau <B c={ALARM}>12 tháng!</B>
					</S>
					{/* 3-step timeline */}
					<div style={{position: 'absolute', left: 70, top: 380, width: 560, display: 'flex', flexDirection: 'column', gap: 18, zIndex: 4}}>
						<div style={{background: '#faf8f2', borderLeft: `10px solid #555`, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, s(21), s(21) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 15, color: '#555', fontWeight: 700}}>10/2025 → 01/2026 (BÁO TÂY BAN NHA)</div>
							<div style={{fontFamily: SERIF, fontSize: 28, color: INK, marginTop: 4}}>Cơn giận Siêu kinh điển &amp; <B c={RM_NAVY}>Xabi Alonso</B> rời ghế</div>
						</div>
						<div style={{background: ALARM, borderLeft: `10px solid ${RM_GOLD}`, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.2)', opacity: E(t, s(22), s(22) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 15, color: RM_GOLD, fontWeight: 700}}>10/10/2026 · VS VILLARREAL</div>
							<div style={{fontFamily: SERIF, fontSize: 28, color: '#fff', marginTop: 4}}>Kéo tóc Nathan Saliba → treo giò <b>4 trận</b>, lỡ El Clásico!</div>
						</div>
						<div style={{background: RM_NAVY, borderLeft: `10px solid ${GREEN}`, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.2)', opacity: E(t, s(23), s(23) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 15, color: '#86efac', fontWeight: 700}}>DIOMANDE NẮM THỜI CƠ (WIKIPEDIA)</div>
							<div style={{fontFamily: MONO, fontSize: 18, color: '#fff', marginTop: 8, lineHeight: 1.55}}>
								✓ Ghi bàn duy nhất 1–0 Villarreal<br />
								✓ Vượt Bellingham (La Liga, vs Sevilla)<br />
								✓ Vượt Guti 1999 (UCL, vs RB Leipzig)
							</div>
						</div>
					</div>
					<RedCardPop x={735} y={390} t={t} a={s(22) + 0.1} />
					<Circle x={815} y={1460} r={220} c={ALARM} t={t} a={s(21) + 0.15} />
					<Fig src="rmv/rmv_vinicius.png" sizeKey="rmv_vinicius" x={815} y={1845} h={775} t={t} a={s(21) + 0.15} from="right" />
					<Stamp x={70} y={1485} t={t} a={s(23) + 0.35} text="TRỖI DẬY TRONG 2 TUẦN!" c={GREEN} rot={-5} size={23} />
					<Ground y={1845} t={t} a={s(21)} />
				</Scene>

				{/* SCENE 6 (lines 24-25): Đội trưởng Federico Valverde — Hay nhất tháng 12 */}
				<Scene t={t} start={s(24)} end={s(26)}>
					<ClubBadge x={70} y={92} t={t} a={s(24) + 0.05} name="HAY NHẤT THÁNG 12 · 23/12/2026" c={RM_GOLD} tc={INK} size={20} />
					<S x={70} y={208} t={t} a={s(24) + 0.08} size={46}>
						Đội trưởng <B c={RM_NAVY}>Valverde</B> đánh bại cả <B c={RM_GOLD_DK}>Mbappé lẫn Vinícius!</B>
					</S>
					<BigNum t={t} a={s(25) + 0.08} txt="50" x={30} w={480} y={390} size={315} c={RM_NAVY} />
					<div style={{position: 'absolute', left: 70, top: 710, width: 480, fontFamily: MONO, fontSize: 18, fontWeight: 700, color: RM_GOLD_DK, letterSpacing: 1.5, zIndex: 4}}>
						SỐ TRẬN RA SÂN NĂM 2026 (#1 REAL)
					</div>
					{/* 3-column bar chart */}
					<div style={{position: 'absolute', left: 70, top: 765, width: 510, height: 340, background: '#faf8f2', padding: '22px 24px 18px', borderTop: `7px solid ${RM_NAVY}`, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', display: 'flex', alignItems: 'flex-end', gap: 28, zIndex: 4}}>
						{[
							{name: 'VALVERDE', val: 50, h: 215, c: RM_GOLD, at: s(25) + 0.1},
							{name: 'VINÍCIUS', val: 49, h: 192, c: RM_NAVY, at: s(25) + 0.25},
							{name: 'GÜLER', val: 48, h: 170, c: '#64748b', at: s(25) + 0.4},
						].map((col, idx) => {
							const grow = E(t, col.at, col.at + 0.65);
							return (
								<div key={idx} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: idx === 0 ? RM_GOLD_DK : INK, opacity: grow}}>{col.val}</div>
									<div style={{width: '100%', height: col.h * grow, background: col.c, border: `3px solid ${INK}`}} />
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 14, color: INK}}>{col.name}</div>
								</div>
							);
						})}
					</div>
					<Clip x={70} y={1180} w={510} t={t} a={s(24) + 0.3} src="GIA HẠN 2031 · NGÀY 04/12/2026" border={RM_GOLD} rot={-0.8}>
						391 trận · 14 danh hiệu · gánh cả <B c={RM_NAVY}>tiền vệ lẫn hậu vệ phải</B> dưới tay Mourinho!
					</Clip>
					<Circle x={810} y={1445} r={225} c={RM_GOLD} t={t} a={s(24) + 0.1} />
					<Fig src="rmv/rmv_valverde.png" sizeKey="rmv_valverde" x={810} y={1845} h={805} t={t} a={s(24) + 0.1} from="right" />
					<Stamp x={70} y={1490} t={t} a={s(25) + 0.35} text="TINH THẦN TẬP THỂ!" c={RM_NAVY} rot={-5} size={24} />
					<Ground y={1845} t={t} a={s(24)} />
				</Scene>

				{/* SCENE 7 (lines 26-28): Góc nhìn công bằng & Khép vòng "Đau lòng lắm" */}
				<Scene t={t} start={s(26)} end={D - 2.55}>
					<ClubBadge x={70} y={92} t={t} a={s(26) + 0.05} name="GÓC NHÌN CÔNG BẰNG · 90+" c={RM_NAVY} crest size={20} />
					<div style={{position: 'absolute', left: 70, top: 202, width: 940, display: 'flex', gap: 16, zIndex: 4}}>
						<div style={{flex: 1, background: BARCA, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.2)', opacity: E(t, s(26), s(26) + 0.4)}}>
							<div style={{fontFamily: MONO, fontSize: 15, color: '#fde68a', fontWeight: 700}}>1. BARCELONA · LA LIGA</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: '#fff'}}>51 điểm</div>
							<div style={{fontFamily: MONO, fontSize: 15, color: '#f1f5f9'}}>Năm 2026: 99 điểm (Forbes)</div>
						</div>
						<div style={{flex: 1, background: RM_NAVY, padding: '16px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.2)', opacity: E(t, s(26) + 0.2, s(26) + 0.6)}}>
							<div style={{fontFamily: MONO, fontSize: 15, color: RM_GOLD, fontWeight: 700}}>2. REAL MADRID · KÉM 8Đ</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: '#fff'}}>43 điểm</div>
							<div style={{fontFamily: MONO, fontSize: 15, color: '#e2e8f0'}}>Năm 2026: 87 điểm (3 HLV)</div>
						</div>
					</div>
					<Clip x={70} y={405} w={940} t={t} a={s(27)} src="JOSÉ MOURINHO · BEIN SPORTS" border={RM_GOLD} rot={-0.6}>
						“Chúng tôi sẽ cần cậu ấy ở <B c={ALARM}>vòng loại trực tiếp Champions League sống còn</B>!” — Vinícius đã đáp lại bằng bàn vào lưới <B c={RM_NAVY}>Osasuna 5–0</B> &amp; <B c={RM_NAVY}>Real Ávila 3–1</B>.
					</Clip>
					<div style={{position: 'absolute', left: 70, top: 675, width: 940, textAlign: 'center', zIndex: 4, opacity: E(t, s(28), s(28) + 0.4)}}>
						<div style={{display: 'inline-block', background: RM_GOLD, color: INK, fontFamily: MONO, fontWeight: 700, fontSize: 22, padding: '6px 20px', letterSpacing: 3, marginBottom: 18}}>
							“ĐAU LÒNG LẮM”
						</div>
						<div style={{fontFamily: SERIF, fontSize: 44, lineHeight: 1.24, color: INK}}>
							Hợp đồng 2032 không còn là <B c={ALARM}>vé miễn tử</B> — anh em đứng về phía <B c={RM_NAVY}>Mourinho</B> hay <B c={RM_GOLD_DK}>Vinícius?</B>
						</div>
					</div>
					<Circle x={265} y={1495} r={205} c={RM_NAVY} t={t} a={s(27) + 0.1} />
					<Fig src="rmv/rmv_vinicius.png" sizeKey="rmv_vinicius" x={265} y={1845} h={685} t={t} a={s(27) + 0.1} from="left" />
					<Circle x={815} y={1495} r={205} c={RM_GOLD} t={t} a={s(27) + 0.25} />
					<Fig src="rmv/rmv_diomande.png" sizeKey="rmv_diomande" x={815} y={1845} h={685} t={t} a={s(27) + 0.25} from="right" />
					<div style={{position: 'absolute', left: '50%', top: 1475, transform: 'translate(-50%, -50%) rotate(-8deg)', background: '#fff', color: INK, border: `6px solid ${INK}`, padding: '12px 24px', fontFamily: MONO, fontWeight: 700, fontSize: 48, letterSpacing: 4, boxShadow: '8px 10px 0 rgba(0,0,0,.25)', zIndex: 6, opacity: E(t, s(27) + 0.35, s(27) + 0.65)}}>
						VS
					</div>
					<Ground y={1845} t={t} a={s(27)} />
				</Scene>
			</Paper>

			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 2.65, D - 2.35)), zIndex: 10}} />

			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 15, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 2.65, D - 2.35)), zIndex: 10}}>
				hình minh hoạ · nguồn: beIN SPORTS, Goal.com, BBC, The Athletic, UEFA, La Liga, Forbes
			</div>

			<AbsoluteFill style={{opacity: E(t, D - 2.65, D - 2.25), zIndex: 12, pointerEvents: 'none'}}>
				<Paper>
					<Img
						src={staticFile('mu/logo.png')}
						style={{
							position: 'absolute',
							left: 540 - 230,
							top: 960 - 330,
							width: 460,
							height: 460,
							borderRadius: '50%',
							transform: `scale(${lerp(0.6, 1, E(t, D - 2.5, D - 1.9, Easing.out(Easing.back(1.6))))}) rotate(${lerp(-8, 0, E(t, D - 2.5, D - 1.9))}deg)`,
							filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,.25))',
						}}
					/>
					<div style={{position: 'absolute', top: 1220, width: 1080, textAlign: 'center', fontFamily: SERIF, fontSize: 44, color: INK, opacity: E(t, D - 1.85, D - 1.45)}}>
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: RM_NAVY}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice (Natural 1.15x, PLAYBACK = 1.0) */}
			<Audio src={staticFile('rmv/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
