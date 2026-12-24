import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './liv_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 11: £364 triệu thay Salah — nhưng kẻ cứu Liverpool lại là người suýt bị bán!
// Khung #5 "Nghịch lý con số" (Lóng) — không lặp 3 tập gần nhất (#3 Lazio, #8 Chelsea-Villa, #10 Real Madrid)
// Thumbnail: versus (Chia Đôi Đối Đầu) + accent #C8102E (đỏ Liverpool) vs accent2 #0F4C5C (xanh Liverbird/Trabzonspor)
// QUY TẮC TỐC ĐỘ: KHÓA CỨNG PLAYBACK = 1.0 (SPD = 1.15x từ tts_build.py)
const PLAYBACK = 1.0;
const SPD = 1.15 * PLAYBACK;
const T0: [number, number][] = [
	[0.0, 6.336], [6.656, 11.889], [12.209, 19.46], [19.78, 25.755],
	[26.075, 32.798], [33.118, 39.988], [40.308, 49.115], [49.435, 55.844],
	[56.164, 62.034], [62.354, 67.593], [67.913, 74.988], [75.308, 80.584],
	[80.904, 87.189], [87.509, 94.86], [95.18, 102.701], [103.021, 110.135],
	[110.455, 115.929], [116.249, 121.958], [122.278, 127.886], [128.206, 135.502],
	[135.822, 140.932], [141.252, 148.999], [149.319, 157.769], [158.089, 165.272],
	[165.592, 173.387], [173.707, 179.796], [180.116, 187.116],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const LIV_DUR = Math.round((187.116 / SPD + 3.29) * 30) / 30; // ~166.0s (160-180s Shorts, PLAYBACK=1.0!)

const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414';
const LFC = '#C8102E';
const LFC_DK = '#8B0018';
const TEAL = '#0F4C5C';
const TRAB = '#6D1A36';
const GOLD = '#C89B3C';
const GREEN = '#2E7D32';
const ALARM = '#C62828';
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

const LfcCrest: React.FC<{size?: number; bg?: string; fg?: string}> = ({size = 38, bg = '#FFFFFF', fg = LFC}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<path d="M50 6 L84 18 L80 62 C76 80 62 90 50 96 C38 90 24 80 20 62 L16 18 Z" fill={bg} stroke={INK} strokeWidth="3.5" />
		<text x="50" y="54" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize="24" fill={fg} letterSpacing="-1">LFC</text>
		<path d="M36 66 Q50 56 64 66" fill="none" stroke={fg} strokeWidth="5" strokeLinecap="round" />
		<circle cx="50" cy="76" r="4" fill={fg} />
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name: string; c: string; tc?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name, c, tc = '#f5f1e8', rot = -2.2, size = 21, crest = false}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 5, background: c, padding: `${size * 0.28}px ${size * 0.54}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.26)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 10}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.18) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><LfcCrest size={size * 1.45} /></span>}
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string; op?: number}> = ({t, a, txt, y = 390, x = 0, w = W, size = 300, c = LFC, op = 0.94}) => {
	const u = E(t, a, a + 0.45, Easing.out(Easing.back(1.2)));
	const drift = Math.sin(t * 0.9) * 8;
	const scale = lerp(1.12, 1.0, u) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.005));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', zIndex: 1, opacity: u * op, transform: `translateY(${drift}px) scale(${scale})`, fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: size, lineHeight: 0.92, color: c, WebkitTextStroke: `4px ${INK}`, textShadow: '12px 16px 0 rgba(0,0,0,.14)'}}>
			{txt}
		</div>
	);
};

const Fig: React.FC<{src: string; sizeKey: string; x: number; y: number; h: number; t: number; a: number; from?: 'left' | 'right' | 'up' | 'none'; ghost?: boolean}> = ({src, sizeKey, x, y, h, t, a, from = 'none', ghost = true}) => {
	const [w0, h0] = SIZE[sizeKey] ?? [480, 1200];
	const w = (w0 / h0) * h;
	const u = E(t, a, a + 0.55, Easing.out(Easing.back(1.25)));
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

const S: React.FC<{x: number; y: number; t: number; a: number; size?: number; c?: string; w?: number; children: React.ReactNode}> = ({x, y, t, a, size = 44, c = INK, w = 940, children}) => {
	const u = E(t, a, a + 0.42);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: SERIF, fontSize: size, color: c, lineHeight: 1.18, opacity: Math.min(1, u * 2), clipPath: `inset(-20% ${(1 - u) * 100}% -20% 0)`, transform: `translateX(${(1 - u) * -32}px)`, zIndex: 4}}>
			{children}
		</div>
	);
};
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = LFC}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string; pct?: number}> = ({x, y, label, val, t, a, w = 940, vc = LFC, bar = TEAL, pct = 1}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -28}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 19, letterSpacing: 1.4, textTransform: 'uppercase', opacity: 0.86, maxWidth: w * 0.65}}>{label}</span>
				<span style={{fontSize: 40, fontWeight: 700, color: vc, whiteSpace: 'nowrap'}}>{val}</span>
			</div>
			<div style={{height: 10, background: 'rgba(0,0,0,0.1)', marginTop: 8, width: '100%'}}>
				<div style={{height: '100%', background: bar, width: `${E(t, a + 0.15, a + 0.7) * pct * 100}%`}} />
			</div>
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
			<div style={{fontFamily: SERIF, fontSize: 28, lineHeight: 1.28, color: INK}}>{children}</div>
		</div>
	);
};

const Arrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = TEAL, w = 8}) => {
	const u = E(t, a, a + dur, Easing.out(Easing.cubic));
	if (u <= 0) return null;
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5}}>
			<path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray="18 14" strokeLinecap="round" opacity={u} style={{clipPath: `inset(0 ${(1 - u) * 100}% 0 0)`}} />
		</svg>
	);
};

const Scene: React.FC<{t: number; start: number; end: number; children: React.ReactNode}> = ({t, start, end, children}) => {
	if (t < start - 0.1 || t > end + 0.3) return null;
	const fadeIn = E(t, start, start + 0.35);
	const fadeOut = 1 - E(t, end - 0.15, end + 0.25);
	const zoom = 1 + 0.02 * E(t, start, end, Easing.linear);
	return (
		<AbsoluteFill style={{opacity: Math.min(fadeIn, fadeOut), transform: `scale(${zoom})`, transformOrigin: '50% 45%'}}>
			{children}
		</AbsoluteFill>
	);
};

// Sân chiến thuật minh họa sự chồng lấn cánh trái/giữa và khoảng trống cánh phải của Salah
const OverlapPitch: React.FC<{t: number; a: number; aGap: number; y?: number}> = ({t, a, aGap, y = 370}) => {
	const u = E(t, a, a + 0.45);
	const zU = E(t, a + 0.4, a + 1.1);
	const gapU = E(t, aGap, aGap + 0.6);
	const pulse = 0.55 + 0.35 * Math.sin(t * 5);
	return (
		<div style={{position: 'absolute', left: 70, top: y, width: 940, height: 610, opacity: u, zIndex: 3, perspective: 2000}}>
			<div style={{width: '100%', height: '100%', background: '#0E2E26', border: `6px solid ${INK}`, boxShadow: '12px 16px 0 rgba(0,0,0,.22)', transform: 'rotateX(22deg)', transformOrigin: '50% 60%', position: 'relative', overflow: 'hidden'}}>
				<svg viewBox="0 0 940 610" width="940" height="610">
					{/* Lines */}
					<rect x="34" y="34" width="872" height="542" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
					<line x1="34" y1="305" x2="906" y2="305" stroke="rgba(255,255,255,0.4)" strokeWidth="4" />
					<circle cx="470" cy="305" r="78" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="4" />
					<rect x="245" y="34" width="450" height="128" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
					<rect x="355" y="34" width="230" height="52" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
					<text x="470" y="592" textAnchor="middle" fontFamily={MONO} fontSize="15" fill="rgba(255,255,255,0.55)" letterSpacing="3">SƠ ĐỒ MINH HOẠ · HƯỚNG TẤN CÔNG LÊN TRÊN</text>

					{/* LW Zone: Barcola */}
					<ellipse cx="195" cy="215" rx={115 * zU} ry={130 * zU} fill="rgba(200,16,46,0.34)" stroke="#FF6B6B" strokeWidth="3" strokeDasharray="10 8" />
					<circle cx="185" cy="220" r="28" fill={LFC} stroke="#FFFFFF" strokeWidth="4" />
					<text x="185" y="227" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="20" fill="#FFFFFF">29</text>
					<text x="185" y="274" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="17" fill="#FFFFFF">BARCOLA (LW)</text>

					{/* CAM Zone: Wirtz */}
					<ellipse cx="385" cy="285" rx={105 * zU} ry={105 * zU} fill="rgba(200,155,60,0.34)" stroke={GOLD} strokeWidth="3" strokeDasharray="10 8" />
					<circle cx="385" cy="285" r="28" fill={GOLD} stroke="#FFFFFF" strokeWidth="4" />
					<text x="385" y="292" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="20" fill={INK}>7</text>
					<text x="385" y="339" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="17" fill="#FDE68A">WIRTZ (#10)</text>

					{/* ST Zone: Isak */}
					<ellipse cx="470" cy="145" rx={100 * zU} ry={68 * zU} fill="rgba(255,255,255,0.2)" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="10 8" />
					<circle cx="470" cy="145" r="28" fill={LFC} stroke="#FFFFFF" strokeWidth="4" />
					<text x="470" y="152" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="20" fill="#FFFFFF">9</text>
					<text x="470" y="198" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="17" fill="#FFFFFF">ISAK (ST)</text>

					{/* Overlap arrows */}
					<path d="M 215 215 Q 290 225 352 268" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="8 6" opacity={zU} />
					<path d="M 412 260 Q 435 200 455 170" fill="none" stroke={GOLD} strokeWidth="4" strokeDasharray="8 6" opacity={zU} />

					{/* Empty RW Salah Void */}
					<g opacity={gapU}>
						<ellipse cx="760" cy="240" rx="125" ry="155" fill={`rgba(239,68,68,${0.26 * pulse})`} stroke="#FF4D4D" strokeWidth="6" strokeDasharray="14 10" />
						<text x="760" y="218" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="24" fill="#FFD1D1">KHOẢNG TRỐNG</text>
						<text x="760" y="254" textAnchor="middle" fontFamily={SERIF} fontWeight="700" fontStyle="italic" fontSize="36" fill="#FFFFFF">Cánh phải Salah</text>
						<text x="760" y="294" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="20" fill="#FF8A8A">KHÔNG AI THAY!</text>
					</g>
				</svg>
			</div>
		</div>
	);
};

export const LIVVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = LIV_DUR;
	const s = (i: number) => T[i][0];

	const numFlip = t >= s(2);
	const displayBig = numFlip ? '23' : '364M';
	const bigColor = numFlip ? TEAL : LFC;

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
				{/* SCENE 1 (lines 0-3): Nghịch lý 364M -> 23 bàn & Gakpo bước ra */}
				<Scene t={t} start={0} end={s(4)}>
					<ClubBadge x={70} y={88} t={t} a={0.05} name="LIVERPOOL · 24/12/2026" c={LFC} crest size={19} />
					<Stamp x={580} y={95} t={t} a={r(0, 0.15)} text="KHUNG #5 · NGHỊCH LÝ" c={TEAL} rot={2.5} size={18} />

					<BigNum t={t} a={0.06} txt={displayBig} y={210} size={numFlip ? 360 : 255} c={bigColor} />

					{!numFlip && (
						<>
							<S x={70} y={485} t={t} a={0.2} size={42} w={940}>
								Hơn <B c={LFC}>12.000 tỷ đồng</B> cho đúng <B c={TEAL}>3 ngôi sao tấn công</B> trong 2 mùa hè liên tiếp
							</S>
							{/* Stacked cost bar */}
							<div style={{position: 'absolute', left: 70, top: 645, width: 940, opacity: E(t, s(1), s(1) + 0.35), zIndex: 4}}>
								<div style={{display: 'flex', height: 64, width: `${E(t, s(1), s(1) + 0.65) * 100}%`, border: `4px solid ${INK}`, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', overflow: 'hidden'}}>
									<div style={{flex: 125, background: LFC, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 20}}>ISAK £125M</div>
									<div style={{flex: 116, background: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center', color: INK, fontFamily: MONO, fontWeight: 700, fontSize: 20}}>WIRTZ £116M</div>
									<div style={{flex: 123, background: TEAL, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 19}}>BARCOLA £123M</div>
								</div>
								<div style={{marginTop: 14, fontFamily: MONO, fontSize: 19, fontWeight: 700, color: '#444'}}>
									≈ MUA TRỌN ĐỘI HÌNH XUẤT PHÁT 1 CLB TẦM TRUNG NGOẠI HẠNG ANH
								</div>
							</div>
							<Circle x={210} y={1450} r={145} c={LFC} t={t} a={0.2} />
							<Circle x={540} y={1450} r={145} c={GOLD} t={t} a={0.35} />
							<Circle x={870} y={1450} r={145} c={TEAL} t={t} a={0.5} />
							<Fig src="liv/liv_isak.png" sizeKey="liv_isak" x={210} y={1845} h={650} t={t} a={0.2} from="left" />
							<Fig src="liv/liv_wirtz.png" sizeKey="liv_wirtz" x={540} y={1845} h={670} t={t} a={0.35} from="up" />
							<Fig src="liv/liv_barcola.png" sizeKey="liv_barcola" x={870} y={1845} h={650} t={t} a={0.5} from="right" />
						</>
					)}

					{numFlip && (
						<>
							<Stamp x={70} y={595} t={t} a={s(2) + 0.1} text="CHỈ 23 BÀN / 16 VÒNG PL" c={ALARM} rot={-4} size={23} />
							<div style={{position: 'absolute', left: 70, top: 700, width: 520, background: '#faf8f2', padding: '18px 22px', borderLeft: `10px solid ${LFC}`, boxShadow: '8px 10px 0 rgba(0,0,0,.2)', opacity: E(t, s(2) + 0.25, s(2) + 0.6), zIndex: 4}}>
								<div style={{fontFamily: MONO, fontSize: 16, color: '#666', fontWeight: 700}}>HIỆU SUẤT HÀNG CÔNG 2026/27</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: LFC, marginTop: 4}}>1,44 bàn/trận</div>
								<div style={{fontFamily: MONO, fontSize: 17, color: INK, marginTop: 4}}>Hạng 4 · 29 điểm · Kém Arsenal 8 điểm</div>
							</div>
							<S x={70} y={960} t={t} a={s(3)} size={42} w={520}>
								Nghịch lý: người giữ ghế Top 4 lại là cầu thủ Liverpool <B c={LFC}>suýt bán cho Man City!</B>
							</S>
							<Stamp x={70} y={1240} t={t} a={s(3) + 0.35} text="SUÝT BÁN £80M!" c={GOLD} rot={-5} size={25} />
							<Circle x={805} y={1445} r={220} c={LFC} t={t} a={s(3) + 0.05} />
							<Fig src="liv/liv_gakpo.png" sizeKey="liv_gakpo" x={805} y={1845} h={820} t={t} a={s(3) + 0.05} from="right" />
							<Arrow d="M 520 1280 Q 620 1320 680 1220" t={t} a={s(3) + 0.35} c={LFC} w={8} />
						</>
					)}
					<Ground y={1845} t={t} a={0.08} />
				</Scene>

				{/* SCENE 2 (lines 4-7): Chia tay Salah & Triều đại Slot -> Iraola */}
				<Scene t={t} start={s(4)} end={s(8)}>
					<ClubBadge x={70} y={88} t={t} a={s(4) + 0.05} name="DI SẢN SALAH · 9 NĂM ANFIELD" c={TRAB} size={20} />

					{t < s(6) ? (
						<>
							<S x={70} y={196} t={t} a={s(4)} size={43} w={940}>
								Mùa hè 2026: <B c={TRAB}>Mohamed Salah</B> rời Anfield sang <B c={TEAL}>Trabzonspor</B>
							</S>
							<BigNum t={t} a={s(5) + 0.08} txt="47" x={45} w={500} y={405} size={320} c={GOLD} />
							<div style={{position: 'absolute', left: 70, top: 735, width: 510, background: TRAB, color: '#fff', padding: '18px 22px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)', opacity: E(t, s(5) + 0.1, s(5) + 0.5), zIndex: 4}}>
								<div style={{fontFamily: MONO, fontSize: 16, color: '#99E1F5', fontWeight: 700}}>SALAH · MÙA VÔ ĐỊCH 2024/25</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 40, marginTop: 4}}>29 bàn · 18 kiến tạo</div>
								<div style={{fontFamily: MONO, fontSize: 17, color: '#FDE68A', marginTop: 6}}>Liverpool đăng quang với 86 bàn / 38 vòng</div>
							</div>
							<Circle x={810} y={1425} r={225} c={TEAL} t={t} a={s(4) + 0.1} />
							<Fig src="liv/liv_salah.png" sizeKey="liv_salah" x={810} y={1845} h={845} t={t} a={s(4) + 0.1} from="right" />
						</>
					) : (
						<>
							<S x={70} y={196} t={t} a={s(6)} size={43} w={940}>
								1 năm sau chức vô địch, <B c={ALARM}>Arne Slot</B> mất ghế — kỷ nguyên <B c={TEAL}>Andoni Iraola</B> bắt đầu
							</S>
							<div style={{position: 'absolute', left: 70, top: 385, width: 525, display: 'flex', flexDirection: 'column', gap: 18, zIndex: 4}}>
								<div style={{background: '#faf8f2', padding: '16px 20px', borderLeft: `10px solid ${GREEN}`, boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, s(6), s(6) + 0.4)}}>
									<div style={{fontFamily: MONO, fontSize: 16, color: GREEN, fontWeight: 700}}>2024/25 · VÔ ĐỊCH ANH</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 33}}>84 điểm · 86 bàn thắng</div>
								</div>
								<div style={{background: '#faf8f2', padding: '16px 20px', borderLeft: `10px solid ${ALARM}`, boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, s(6) + 0.25, s(6) + 0.65)}}>
									<div style={{fontFamily: MONO, fontSize: 16, color: ALARM, fontWeight: 700}}>30/05/2026 · SA THẢI SLOT</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 33}}>60 điểm · Trắng tay toàn tập</div>
								</div>
								<div style={{background: TEAL, color: '#fff', padding: '16px 20px', borderLeft: `10px solid ${GOLD}`, boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, s(7), s(7) + 0.45)}}>
									<div style={{fontFamily: MONO, fontSize: 16, color: '#FDE68A', fontWeight: 700}}>04/06/2026 · BỔ NHIỆM MỚI</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 33}}>Andoni Iraola + £364M</div>
								</div>
							</div>
							<Circle x={810} y={1435} r={220} c={TEAL} t={t} a={s(7) + 0.05} />
							<Fig src="liv/liv_iraola.png" sizeKey="liv_iraola" x={810} y={1845} h={845} t={t} a={s(7) + 0.05} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(4)} />
				</Scene>

				{/* SCENE 3 (lines 8-11): 3 thương vụ >£100M leo thang */}
				<Scene t={t} start={s(8)} end={s(12)}>
					<ClubBadge x={70} y={88} t={t} a={s(8) + 0.05} name="CHUỖI BOM TẤN · £364 TRIỆU" c={LFC} crest size={20} />

					{t < s(9) && (
						<>
							<BigNum t={t} a={s(8)} txt="£125M" y={230} size={235} c={LFC} />
							<S x={70} y={495} t={t} a={s(8) + 0.1} size={44}>
								<B c={LFC}>Alexander Isak</B> · từ Newcastle (09/2025)
							</S>
							<Stamp x={70} y={625} t={t} a={s(8) + 0.35} text="KỶ LỤC CHUYỂN NHƯỢNG ANH!" c={LFC_DK} rot={-3} size={24} />
							<Circle x={540} y={1430} r={260} c={LFC} t={t} a={s(8) + 0.08} />
							<Fig src="liv/liv_isak.png" sizeKey="liv_isak" x={540} y={1845} h={865} t={t} a={s(8) + 0.08} from="left" />
						</>
					)}

					{t >= s(9) && t < s(10) && (
						<>
							<BigNum t={t} a={s(9)} txt="£116M" y={230} size={235} c={GOLD} />
							<S x={70} y={495} t={t} a={s(9) + 0.1} size={44}>
								<B c={TEAL}>Florian Wirtz</B> · £100M + £16M từ Leverkusen
							</S>
							<Stamp x={70} y={625} t={t} a={s(9) + 0.35} text="06/2025 · KỶ LỤC BUNDESLIGA" c={TEAL} rot={3} size={23} />
							<Circle x={540} y={1430} r={260} c={GOLD} t={t} a={s(9) + 0.08} />
							<Fig src="liv/liv_wirtz.png" sizeKey="liv_wirtz" x={540} y={1845} h={865} t={t} a={s(9) + 0.08} from="up" />
						</>
					)}

					{t >= s(10) && t < s(11) && (
						<>
							<BigNum t={t} a={s(10)} txt="£123M" y={230} size={235} c={TEAL} />
							<S x={70} y={495} t={t} a={s(10) + 0.1} size={44}>
								<B c={TEAL}>Bradley Barcola</B> · £106M + £17M từ PSG
							</S>
							<Stamp x={70} y={625} t={t} a={s(10) + 0.35} text="08/2026 · KỶ LỤC RỜI LIGUE 1" c={LFC} rot={-3} size={23} />
							<Circle x={540} y={1430} r={260} c={TEAL} t={t} a={s(10) + 0.08} />
							<Fig src="liv/liv_barcola.png" sizeKey="liv_barcola" x={540} y={1845} h={865} t={t} a={s(10) + 0.08} from="right" />
						</>
					)}

					{t >= s(11) && (
						<>
							<S x={70} y={240} t={t} a={s(11)} size={48}>
								Bóc tách từng người sau <B c={LFC}>16 vòng Ngoại hạng Anh</B>
							</S>
							<BigNum t={t} a={s(11) + 0.05} txt="11 BÀN" y={420} size={210} c={ALARM} />
							<div style={{position: 'absolute', left: 70, top: 650, width: 940, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, opacity: E(t, s(11) + 0.2, s(11) + 0.55)}}>
								TỔNG CỘNG CẢ BỘ BA TRONG 16 VÒNG PL (ISAK 7 · WIRTZ 3 · BARCOLA 1)
							</div>
							<Circle x={210} y={1460} r={145} c={LFC} t={t} a={s(11)} />
							<Circle x={540} y={1460} r={145} c={GOLD} t={t} a={s(11) + 0.1} />
							<Circle x={870} y={1460} r={145} c={TEAL} t={t} a={s(11) + 0.2} />
							<Fig src="liv/liv_isak.png" sizeKey="liv_isak" x={210} y={1845} h={650} t={t} a={s(11)} />
							<Fig src="liv/liv_wirtz.png" sizeKey="liv_wirtz" x={540} y={1845} h={670} t={t} a={s(11) + 0.1} />
							<Fig src="liv/liv_barcola.png" sizeKey="liv_barcola" x={870} y={1845} h={650} t={t} a={s(11) + 0.2} />
						</>
					)}
					<Ground y={1845} t={t} a={s(8)} />
				</Scene>

				{/* SCENE 4 (lines 12-15): Hiệu suất từng người & Biểu đồ cột PL */}
				<Scene t={t} start={s(12)} end={s(16)}>
					<ClubBadge x={70} y={88} t={t} a={s(12) + 0.05} name="SỐ LIỆU THẬT · 16 VÒNG PL" c={TEAL} size={20} />

					{t < s(15) ? (
						<>
							{t < s(13) && (
								<>
									<div style={{position: 'absolute', left: 70, top: 210, width: 520, zIndex: 4}}>
										<div style={{fontFamily: MONO, fontSize: 19, color: LFC, fontWeight: 700}}>ISAK #9 · £125M</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 78, color: INK, lineHeight: 1.0}}>7 bàn</div>
									</div>
									<Stat x={70} y={400} w={520} label="Bàn thắng vs xG (8,8 xG)" val="7 / 8,8" t={t} a={s(12) + 0.1} vc={LFC} bar={LFC} pct={0.79} />
									<Stat x={70} y={535} w={520} label="Kiến tạo Ngoại hạng Anh" val="0" t={t} a={s(12) + 0.25} vc={ALARM} bar={ALARM} pct={0.05} />
									<Stamp x={70} y={690} t={t} a={s(12) + 0.45} text="TỊT NGÒI 6 TRẬN LIỀN!" c={ALARM} rot={-5} size={24} />
									<S x={70} y={830} w={520} t={t} a={s(12) + 0.35} size={38}>
										Vẫn dẫn đầu danh sách ghi bàn, nhưng <B c={ALARM}>dưới kỳ vọng 1,8 bàn</B> và thiếu kết nối.
									</S>
									<Circle x={815} y={1445} r={220} c={LFC} t={t} a={s(12) + 0.05} />
									<Fig src="liv/liv_isak.png" sizeKey="liv_isak" x={815} y={1845} h={830} t={t} a={s(12) + 0.05} from="right" />
								</>
							)}

							{t >= s(13) && t < s(14) && (
								<>
									<div style={{position: 'absolute', left: 70, top: 210, width: 520, zIndex: 4}}>
										<div style={{fontFamily: MONO, fontSize: 19, color: TEAL, fontWeight: 700}}>BARCOLA #29 · £123M</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 72, color: INK, lineHeight: 1.0}}>5 kiến tạo</div>
									</div>
									<Stat x={70} y={400} w={520} label="Bàn thắng vs xG (2,6 xG)" val="1 / 2,6" t={t} a={s(13) + 0.1} vc={ALARM} bar={ALARM} pct={0.38} />
									<Stat x={70} y={535} w={520} label="Đạt 5 kiến tạo sau" val="13 trận" t={t} a={s(13) + 0.25} vc={GREEN} bar={GREEN} pct={0.92} />
									<Clip x={70} y={690} w={520} t={t} a={s(13) + 0.4} src="OPTA · LỊCH SỬ LIVERPOOL" border={TEAL} rot={-1}>
										Nhanh thứ 2 lịch sử CLB đạt 5 kiến tạo PL — chỉ kém <B c={TEAL}>Coutinho (12 trận)</B> đúng 1 trận!
									</Clip>
									<Circle x={815} y={1445} r={220} c={TEAL} t={t} a={s(13) + 0.05} />
									<Fig src="liv/liv_barcola.png" sizeKey="liv_barcola" x={815} y={1845} h={820} t={t} a={s(13) + 0.05} from="right" />
								</>
							)}

							{t >= s(14) && (
								<>
									<div style={{position: 'absolute', left: 70, top: 210, width: 520, zIndex: 4}}>
										<div style={{fontFamily: MONO, fontSize: 19, color: GOLD, fontWeight: 700}}>WIRTZ #7 · £116M</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 72, color: INK, lineHeight: 1.0}}>6 kiến tạo</div>
									</div>
									<Stat x={70} y={400} w={520} label="Kiến tạo bóng sống PL" val="#1 GIẢI" t={t} a={s(14) + 0.1} vc={GREEN} bar={GREEN} pct={1.0} />
									<Stat x={70} y={535} w={520} label="17 trận gần nhất (mọi đấu trường)" val="13 G+A" t={t} a={s(14) + 0.25} vc={TEAL} bar={GOLD} pct={0.85} />
									<Stamp x={70} y={690} t={t} a={s(14) + 0.4} text="HAY NHẤT THÁNG 11/2026" c={GREEN} rot={-3} size={22} />
									<S x={70} y={820} w={520} t={t} a={s(14) + 0.3} size={38}>
										Vượt thành tích cả mùa trước (8 G+A) chỉ trong <B c={TEAL}>16 vòng đấu!</B>
									</S>
									<Circle x={815} y={1445} r={220} c={GOLD} t={t} a={s(14) + 0.05} />
									<Fig src="liv/liv_wirtz.png" sizeKey="liv_wirtz" x={815} y={1845} h={825} t={t} a={s(14) + 0.05} from="right" />
								</>
							)}
						</>
					) : (
						<>
							<S x={70} y={206} t={t} a={s(15)} size={45}>
								Tổng bàn thắng sau <B c={LFC}>16 vòng Ngoại hạng Anh 26/27</B>
							</S>
							<div style={{position: 'absolute', left: 70, top: 375, width: 940, display: 'flex', flexDirection: 'column', gap: 26, zIndex: 4}}>
								{[
									{team: 'BRIGHTON', g: 32, c: '#0057B8'},
									{team: 'MAN CITY', g: 32, c: '#6CABDD'},
									{team: 'CHELSEA', g: 30, c: '#034694'},
									{team: 'ARSENAL', g: 28, c: '#EF0107'},
									{team: 'LIVERPOOL (CẢ ĐỘI)', g: 23, c: LFC},
									{team: 'BỘ BA £364M', g: 11, c: INK},
								].map((row, idx) => {
									const u = E(t, s(15) + 0.1 + idx * 0.1, s(15) + 0.65 + idx * 0.1);
									return (
										<div key={row.team} style={{opacity: u}}>
											<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, marginBottom: 6}}>
												<span>{row.team}</span>
												<span style={{color: row.c}}>{row.g} bàn</span>
											</div>
											<div style={{height: 36, background: 'rgba(0,0,0,0.08)', width: '100%'}}>
												<div style={{height: '100%', width: `${(row.g / 34) * 100 * u}%`, background: row.c}} />
											</div>
										</div>
									);
								})}
							</div>
							<Stamp x={70} y={1080} t={t} a={s(15) + 0.8} text="BỘ BA £364M = 11 BÀN (34%)" c={ALARM} rot={-2.5} size={25} />
							<div style={{position: 'absolute', left: 70, top: 1210, fontFamily: MONO, fontSize: 18, color: '#555'}}>
								Nguồn: Premier League Official &amp; NBC Sports (24/12/2026)
							</div>
						</>
					)}
					<Ground y={1845} t={t} a={s(12)} />
				</Scene>

				{/* SCENE 5 (lines 16-19): Bảng chiến thuật — Khoảng trống cánh phải Salah */}
				<Scene t={t} start={s(16)} end={s(20)}>
					<ClubBadge x={70} y={88} t={t} a={s(16) + 0.05} name="BẢNG CHIẾN THUẬT · VÌ SAO KẸT?" c={TEAL} size={20} />
					<S x={70} y={196} t={t} a={s(16)} size={42}>
						Cả 3 ngôi sao đều <B c={LFC}>lệch trái &amp; trung lộ</B> — không ai thay <B c={TRAB}>Salah!</B>
					</S>
					<OverlapPitch t={t} a={s(16) + 0.15} aGap={s(18)} y={355} />

					{t >= s(17) && t < s(19) && (
						<div style={{position: 'absolute', left: 70, top: 1015, width: 940, display: 'flex', gap: 14, zIndex: 4}}>
							<div style={{flex: 1, background: '#faf8f2', padding: '14px 16px', borderTop: `7px solid ${LFC}`, boxShadow: '6px 8px 0 rgba(0,0,0,.15)', opacity: E(t, s(17), s(17) + 0.35)}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 16, color: LFC}}>BARCOLA #29</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 27, marginTop: 4}}>Cánh trái (LW)</div>
							</div>
							<div style={{flex: 1, background: '#faf8f2', padding: '14px 16px', borderTop: `7px solid ${GOLD}`, boxShadow: '6px 8px 0 rgba(0,0,0,.15)', opacity: E(t, s(17) + 0.15, s(17) + 0.5)}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 16, color: GOLD}}>WIRTZ #7</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 27, marginTop: 4}}>Số 10 trung lộ</div>
							</div>
							<div style={{flex: 1, background: '#faf8f2', padding: '14px 16px', borderTop: `7px solid ${TEAL}`, boxShadow: '6px 8px 0 rgba(0,0,0,.15)', opacity: E(t, s(17) + 0.3, s(17) + 0.65)}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 16, color: TEAL}}>ISAK #9</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 27, marginTop: 4}}>Trung phong ST</div>
							</div>
						</div>
					)}

					{t >= s(18) && t < s(19) && (
						<Stamp x={70} y={1185} t={t} a={s(18) + 0.2} text="0 TIỀN ĐẠO CÁNH PHẢI TỰ NHIÊN!" c={ALARM} rot={-2} size={24} />
					)}

					{t >= s(19) && (
						<>
							<Clip x={70} y={1020} w={530} t={t} a={s(19)} src="THE GUARDIAN · 23/12/2026" border={LFC} rot={-1}>
								Liverpool hỏi mua đúng 2 cầu thủ vá biên phải nhưng đều bị từ chối:
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 21, color: ALARM, marginTop: 10}}>
									✗ Yankuba Minteh (Brighton)<br />✗ Ismaïla Sarr (Crystal Palace)
								</div>
							</Clip>
							<Circle x={820} y={1455} r={200} c={TRAB} t={t} a={s(19) + 0.05} />
							<Fig src="liv/liv_salah.png" sizeKey="liv_salah" x={820} y={1845} h={770} t={t} a={s(19) + 0.05} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(16)} />
				</Scene>

				{/* SCENE 6 (lines 20-21): Salah 10 bàn Thổ Nhĩ Kỳ vs Gakpo £37M */}
				<Scene t={t} start={s(20)} end={s(22)}>
					{t < s(21) ? (
						<>
							<ClubBadge x={70} y={88} t={t} a={s(20) + 0.05} name="TRABZONSPOR · SÜPER LIG" c={TRAB} size={20} />
							<BigNum t={t} a={s(20) + 0.05} txt="10" y={230} size={340} c={TRAB} />
							<S x={70} y={595} t={t} a={s(20) + 0.15} size={46}>
								Trong khi Anfield thiếu bàn thắng, <B c={TRAB}>Mohamed Salah</B> ghi <B c={TEAL}>10 bàn / 15 trận đầu</B> tại Thổ Nhĩ Kỳ!
							</S>
							<Circle x={540} y={1420} r={260} c={TRAB} t={t} a={s(20) + 0.08} />
							<Fig src="liv/liv_salah.png" sizeKey="liv_salah" x={540} y={1845} h={865} t={t} a={s(20) + 0.08} from="left" />
						</>
					) : (
						<>
							<ClubBadge x={70} y={88} t={t} a={s(21) + 0.05} name="CÚ LẬT TRỚ TRÊU · ANFIELD" c={LFC} crest size={20} />
							<BigNum t={t} a={s(21) + 0.06} txt="£37M" y={230} size={245} c={GREEN} />
							<S x={70} y={505} t={t} a={s(21) + 0.15} size={45}>
								Người cứu cả mùa giải lại là <B c={LFC}>Cody Gakpo</B> — mua từ PSV năm 2023 với giá cố định chỉ <B c={GREEN}>37 triệu bảng!</B>
							</S>
							<Stamp x={70} y={715} t={t} a={s(21) + 0.4} text="RẺ GẦN 1/10 BỘ BA £364M" c={GREEN} rot={-3} size={23} />
							<Circle x={540} y={1420} r={260} c={LFC} t={t} a={s(21) + 0.08} />
							<Fig src="liv/liv_gakpo.png" sizeKey="liv_gakpo" x={540} y={1845} h={860} t={t} a={s(21) + 0.08} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(20)} />
				</Scene>

				{/* SCENE 7 (lines 22-24): Cú lật lớn — Gakpo 20.5% -> 8.0% -> 15.2%, Spurs 2-1, 0.89 G+A/90 */}
				<Scene t={t} start={s(22)} end={s(25)}>
					<ClubBadge x={70} y={88} t={t} a={s(22) + 0.05} name="CODY GAKPO #18 · HỒI SINH" c={LFC} crest size={20} />

					{t < s(23) && (
						<>
							<S x={70} y={196} t={t} a={s(22)} size={42}>
								Tỷ lệ chuyển hóa cú sút <B c={LFC}>(Opta Analyst)</B>
							</S>
							<div style={{position: 'absolute', left: 70, top: 345, width: 940, display: 'flex', flexDirection: 'column', gap: 26, zIndex: 4}}>
								{[
									{yr: '2024/25 · VÔ ĐỊCH (18 BÀN)', pct: '20,5%', v: 0.95, c: GREEN},
									{yr: '2025/26 · TỤT DỐC (9 BÀN / 112 SÚT)', pct: '8,0%', v: 0.37, c: ALARM},
									{yr: '2026/27 · HỒI SINH (16 TRẬN)', pct: '15,2%', v: 0.72, c: TEAL},
								].map((row, i) => {
									const u = E(t, s(22) + i * 0.2, s(22) + 0.65 + i * 0.2);
									return (
										<div key={row.yr} style={{opacity: u}}>
											<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 21, color: INK, marginBottom: 6}}>
												<span>{row.yr}</span>
												<span style={{color: row.c, fontSize: 30}}>{row.pct}</span>
											</div>
											<div style={{height: 36, background: 'rgba(0,0,0,0.08)'}}>
												<div style={{height: '100%', width: `${row.v * 100 * u}%`, background: row.c}} />
											</div>
										</div>
									);
								})}
							</div>
							<Stamp x={70} y={765} t={t} a={s(22) + 0.55} text="HÈ 2026: MAN CITY £80M → HỦY!" c={ALARM} rot={-3} size={23} />
							<Fig src="liv/liv_gakpo.png" sizeKey="liv_gakpo" x={540} y={1845} h={820} t={t} a={s(22) + 0.1} />
						</>
					)}

					{t >= s(23) && t < s(24) && (
						<>
							<div style={{position: 'absolute', left: 70, top: 205, width: 940, background: '#faf8f2', padding: '24px 28px', borderTop: `8px solid ${LFC}`, boxShadow: '10px 12px 0 rgba(0,0,0,.2)', opacity: E(t, s(23), s(23) + 0.35), zIndex: 4}}>
								<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 18, fontWeight: 700, color: '#555'}}>
									<span>ANFIELD · 19/12/2026</span>
									<span style={{color: LFC}}>NGOẠI HẠNG ANH</span>
								</div>
								<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14}}>
									<span style={{fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: LFC}}>Liverpool</span>
									<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 56, color: '#fff', background: LFC, padding: '4px 24px'}}>2 – 1</span>
									<span style={{fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: INK}}>Tottenham</span>
								</div>
								<div style={{fontFamily: MONO, fontSize: 18, color: '#333', marginTop: 12}}>
									Gakpo lập cú đúp: <b style={{color: GOLD}}>Wirtz kiến tạo bàn 1</b> · <b style={{color: TEAL}}>Barcola kiến tạo bàn 2</b>
								</div>
							</div>
							<Circle x={210} y={1450} r={140} c={GOLD} t={t} a={s(23) + 0.1} />
							<Circle x={540} y={1400} r={190} c={LFC} t={t} a={s(23) + 0.15} />
							<Circle x={870} y={1450} r={140} c={TEAL} t={t} a={s(23) + 0.2} />
							<Fig src="liv/liv_wirtz.png" sizeKey="liv_wirtz" x={210} y={1845} h={640} t={t} a={s(23) + 0.1} from="left" />
							<Fig src="liv/liv_gakpo.png" sizeKey="liv_gakpo" x={540} y={1845} h={790} t={t} a={s(23) + 0.15} from="up" />
							<Fig src="liv/liv_barcola.png" sizeKey="liv_barcola" x={870} y={1845} h={640} t={t} a={s(23) + 0.2} from="right" />
							<Arrow d="M 270 1120 Q 380 1020 470 1090" t={t} a={s(23) + 0.4} c={GOLD} w={8} />
							<Arrow d="M 810 1120 Q 700 1020 610 1090" t={t} a={s(23) + 0.55} c={TEAL} w={8} />
						</>
					)}

					{t >= s(24) && (
						<>
							<BigNum t={t} a={s(24) + 0.05} txt="0.89" x={30} w={560} y={240} size={235} c={GREEN} />
							<div style={{position: 'absolute', left: 70, top: 495, width: 520, zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, color: GREEN}}>G+A MỖI 90 PHÚT · CAO NHẤT ĐỘI!</div>
								<div style={{fontFamily: SERIF, fontSize: 34, color: INK, marginTop: 8}}>5 bàn + 6 kiến tạo / 16 trận mọi đấu trường</div>
							</div>
							<Stat x={70} y={675} w={520} label="Cody Gakpo (#18 · £37M)" val="0,89 / 90'" t={t} a={s(24) + 0.2} vc={GREEN} bar={GREEN} pct={0.96} />
							<Stat x={70} y={805} w={520} label="Alexander Isak (#9 · £125M)" val="0,66 / 90'" t={t} a={s(24) + 0.35} vc={LFC} bar={LFC} pct={0.71} />
							<Circle x={815} y={1445} r={220} c={GREEN} t={t} a={s(24) + 0.1} />
							<Fig src="liv/liv_gakpo.png" sizeKey="liv_gakpo" x={815} y={1845} h={830} t={t} a={s(24) + 0.1} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(22)} />
				</Scene>

				{/* SCENE 8 (lines 25-26): Trích dẫn Wirtz 24/12 & Khép vòng Boxing Day */}
				<Scene t={t} start={s(25)} end={D - 3.0}>
					<ClubBadge x={70} y={88} t={t} a={s(25) + 0.05} name="BOXING DAY · 26/12/2026" c={LFC} crest size={20} />

					<Clip x={70} y={206} w={940} t={t} a={s(25)} src="FLORIAN WIRTZ · LIVERPOOL.COM (24/12/2026)" border={GOLD} rot={-0.7}>
						“Sự ăn ý đang tốt lên, nhưng <B c={LFC}>vẫn thay đổi từng trận</B> với các tiền đạo… chúng tôi vẫn đang tìm nhau.”
					</Clip>

					<div style={{position: 'absolute', left: 70, top: 475, width: 940, textAlign: 'center', zIndex: 4, opacity: E(t, s(26), s(26) + 0.45)}}>
						<div style={{display: 'inline-block', background: TEAL, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 22, padding: '8px 22px', letterSpacing: 3, marginBottom: 18}}>
							HULL CITY VS LIVERPOOL · MKM STADIUM
						</div>
						<div style={{fontFamily: SERIF, fontSize: 44, lineHeight: 1.24, color: INK}}>
							Liverpool <B c={GREEN}>không mua bom xịt</B>, họ chỉ xây sai cánh — <B c={LFC}>bộ ba £364M</B> có kịp bùng nổ?
						</div>
					</div>

					<Circle x={265} y={1485} r={205} c={TRAB} t={t} a={s(26) + 0.05} />
					<Fig src="liv/liv_salah.png" sizeKey="liv_salah" x={265} y={1845} h={710} t={t} a={s(26) + 0.05} from="left" />
					<Circle x={815} y={1485} r={205} c={LFC} t={t} a={s(26) + 0.2} />
					<Fig src="liv/liv_wirtz.png" sizeKey="liv_wirtz" x={815} y={1845} h={710} t={t} a={s(26) + 0.2} from="right" />
					<div style={{position: 'absolute', left: '50%', top: 1475, transform: 'translate(-50%, -50%) rotate(-8deg)', background: '#fff', color: INK, border: `6px solid ${INK}`, padding: '12px 24px', fontFamily: MONO, fontWeight: 700, fontSize: 48, letterSpacing: 4, boxShadow: '8px 10px 0 rgba(0,0,0,.25)', zIndex: 6, opacity: E(t, s(26) + 0.3, s(26) + 0.6)}}>
						VS
					</div>
					<Ground y={1845} t={t} a={s(25)} />
				</Scene>
			</Paper>

			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 15, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: AP News, The Guardian / Opta, Premier League, Liverpool.com
			</div>

			<AbsoluteFill style={{opacity: E(t, D - 3.1, D - 2.7), zIndex: 12, pointerEvents: 'none'}}>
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
							transform: `scale(${lerp(0.6, 1, E(t, D - 2.95, D - 2.3, Easing.out(Easing.back(1.6))))}) rotate(${lerp(-8, 0, E(t, D - 2.95, D - 2.3))}deg)`,
							filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,.25))',
						}}
					/>
					<div style={{position: 'absolute', top: 1220, width: 1080, textAlign: 'center', fontFamily: SERIF, fontSize: 44, color: INK, opacity: E(t, D - 2.25, D - 1.8)}}>
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: LFC}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice (Natural 1.15x, PLAYBACK = 1.0) */}
			<Audio src={staticFile('liv/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
