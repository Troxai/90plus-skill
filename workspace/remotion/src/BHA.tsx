import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './bha_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 2: Giải mã Brighton của Fabian Hürzeler (9:16 · ~175s)
// Khung #1 "Đồng xu hai mặt" (MEZZALA) + BigNum (+16, 51m) + 3D Tactical Pitch
const PLAYBACK = 1.06;
const SPD = 1.15 * PLAYBACK; // 1.219x vs raw T0 -> ~171.7s voice + 3.3s outro = 175.0s (<= 180s Shorts!)
const T0: [number, number][] = [
	[0.0, 4.667], [4.987, 8.103], [8.423, 12.797], [13.117, 16.481], [16.801, 23.424],
	[23.744, 28.093], [28.413, 32.851], [33.171, 35.695], [36.015, 39.707], [40.027, 44.322],
	[44.642, 48.594], [48.914, 52.375], [52.695, 58.266], [58.586, 62.832], [63.152, 67.74],
	[68.06, 74.429], [74.749, 77.236], [77.556, 81.182], [81.502, 86.483], [86.803, 90.944],
	[91.264, 95.464], [95.784, 99.486], [99.806, 106.454], [106.774, 111.018], [111.338, 116.344],
	[116.663, 119.262], [119.582, 123.59], [123.91, 127.747], [128.067, 131.915], [132.235, 135.724],
	[136.044, 142.053], [142.373, 146.261], [146.581, 151.199], [151.519, 155.021], [155.341, 157.486],
	[157.806, 162.204], [162.524, 168.19], [168.51, 172.133], [172.453, 177.312], [177.632, 184.745],
	[185.065, 188.327], [188.647, 192.594], [192.914, 198.137], [198.457, 203.466], [203.786, 209.34],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const BHA_DUR = Math.round((209.34 / SPD + 3.3) * 30) / 30; // ~175.0s
const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414', RED = '#C62828', BLUE = '#0057B8', NAVY = '#182756', GREEN = '#2E7D32';
const cl = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const E = (t: number, a: number, b: number, e = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...cl, easing: e});
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const SIZE: Record<string, [number, number]> = SIZES as unknown as Record<string, [number, number]>;
const r = (i: number, f = 0) => T[i][0] + (T[i][1] - T[i][0]) * f;

// ---------- 90+ Poster Blocks ----------
const Paper: React.FC<{children?: React.ReactNode}> = ({children}) => (
	<AbsoluteFill style={{background: '#e9e9e7'}}>
		<Img src={staticFile('mz/paper.jpg')} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55, mixBlendMode: 'multiply'}} />
		{children}
	</AbsoluteFill>
);

const BrightonCrest: React.FC<{size?: number}> = ({size = 44}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<circle cx="50" cy="50" r="46" fill={BLUE} stroke="#f5f1e8" strokeWidth="6" />
		<circle cx="50" cy="50" r="35" fill="none" stroke="#f5f1e8" strokeWidth="2.5" strokeDasharray="4 4" />
		{/* Stylized flying seagull */}
		<path d="M 22 52 Q 40 34 55 48 Q 70 36 80 42 Q 66 56 50 56 Q 36 58 22 52 Z" fill="#f5f1e8" />
		<path d="M 48 44 Q 58 24 72 28 Q 60 40 52 49 Z" fill="#f5f1e8" />
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name?: string; c?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name = 'BRIGHTON', c = BLUE, rot = -3, size = 36, crest = true}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 4, background: c, padding: `${size * 0.24}px ${size * 0.52}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.28)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 14}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.25) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><BrightonCrest size={size * 0.95} /></span>}
			<span style={{position: 'relative', fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: size * 0.14, color: '#f5f1e8'}}>{name}</span>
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; size?: number; c?: string}> = ({t, a, txt, y = 430, size = 430, c = BLUE}) => {
	const u = E(t, a, a + 0.45, Easing.out(Easing.back(1.2)));
	const drift = Math.sin(t * 0.9) * 10;
	const scale = lerp(1.12, 1.0, u) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.006));
	return (
		<div style={{position: 'absolute', left: 0, top: y, width: W, textAlign: 'center', zIndex: 1, opacity: u * 0.92, transform: `translateY(${drift}px) scale(${scale})`, fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: size, lineHeight: 0.92, color: c, WebkitTextStroke: `4px ${INK}`, textShadow: '12px 16px 0 rgba(0,0,0,.14)'}}>
			{txt}
		</div>
	);
};

const Fig: React.FC<{n: string; x: number; y: number; h: number; t: number; a: number; from?: 'left' | 'right' | 'up' | 'none'; ghost?: boolean}> = ({n, x, y, h, t, a, from = 'none', ghost = true}) => {
	const [w0, h0] = SIZE[n] ?? [600, 1000];
	const w = (w0 / h0) * h;
	const u = E(t, a, a + 0.55, Easing.out(Easing.back(1.3)));
	const dx = (from === 'left' ? -680 * (1 - u) : from === 'right' ? 680 * (1 - u) : 0) + Math.sin(t * 0.8 + x * 0.01) * 10;
	const dy = from === 'up' ? -240 * (1 - u) : from === 'none' ? 44 * (1 - E(t, a, a + 0.45)) : 0;
	const gx = h * 0.019, gy = h * 0.003;
	const breathe = (1 + 0.01 * Math.sin(t * 1.4 + x)) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.006));
	const im = (gh: boolean) => (
		<Img src={staticFile(`bha/${n}.png`)} style={{position: 'absolute', left: gh ? -gx : 0, top: gh ? gy : 0, width: w, height: h, filter: gh ? 'grayscale(1) brightness(.3)' : undefined, opacity: gh ? 0.35 : 1}} />
	);
	return (
		<div style={{position: 'absolute', left: x - w / 2 + dx, top: y - h + dy, width: w, height: h, zIndex: 2, transformOrigin: '50% 100%', transform: `scale(${breathe})`, opacity: Math.min(1, u * 1.4)}}>
			{ghost && im(true)}
			{im(false)}
		</div>
	);
};

const S: React.FC<{x: number; y: number; t: number; a: number; size?: number; c?: string; w?: number; children: React.ReactNode}> = ({x, y, t, a, size = 58, c = INK, w = 940, children}) => {
	const u = E(t, a, a + 0.42);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: SERIF, fontSize: size, color: c, lineHeight: 1.18, opacity: Math.min(1, u * 2), clipPath: `inset(-20% ${(1 - u) * 100}% -20% 0)`, transform: `translateX(${(1 - u) * -32}px)`, zIndex: 4}}>
			{children}
		</div>
	);
};
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = BLUE}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;
const Src: React.FC<{x: number; y: number; t: number; a: number; children: React.ReactNode}> = ({x, y, t, a, children}) => (
	<div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: '#666', textTransform: 'uppercase', opacity: E(t, a, a + 0.4), zIndex: 4}}>{children}</div>
);

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string}> = ({x, y, label, val, t, a, w = 920, vc = BLUE}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -28}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 28, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.85}}>{label}</span>
				<span style={{fontSize: 64, fontWeight: 700, color: vc}}>{val}</span>
			</div>
			<div style={{height: 4, background: GREEN, width: `${E(t, a + 0.15, a + 0.7) * 100}%`, marginTop: 8}} />
		</div>
	);
};

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number}> = ({x, y, t, a, text, c = RED, rot = -7}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.25, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${lerp(1.45, 1, u)})`, opacity: u, border: `6px solid ${c}`, color: c, fontFamily: MONO, fontWeight: 700, fontSize: 34, padding: '6px 18px', letterSpacing: 3, zIndex: 5, background: 'rgba(233,233,231,.86)'}}>
			{text}
		</div>
	);
};

const Clip: React.FC<{x: number; y: number; w?: number; t: number; a: number; src: string; rot?: number; children: React.ReactNode}> = ({x, y, w = 920, t, a, src, rot = -1, children}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(1.7)));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${u}) rotate(${rot}deg)`, transformOrigin: '0 0', opacity: Math.min(1, u), background: '#faf8f2', padding: '22px 28px', boxShadow: '10px 14px 0 rgba(0,0,0,.2)', borderTop: `7px solid ${INK}`, zIndex: 4}}>
			<div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 3, color: '#666', textTransform: 'uppercase', marginBottom: 8}}>{src}</div>
			<div style={{fontFamily: SERIF, fontSize: 36, lineHeight: 1.25, color: INK}}>{children}</div>
		</div>
	);
};

// 3D-tilted tactical pitch diagram (Palace rotations, Arsenal pressing trap, 51m long-shot -> long-ball space, Dec low block)
const TacticalPitch: React.FC<{t: number; a: number; mode: 'palace' | 'arsenal' | 'longshot' | 'lowblock'; y?: number}> = ({t, a, mode, y = 440}) => {
	const u = E(t, a, a + 0.5);
	const p = E(t, a + 0.4, a + 2.2, Easing.inOut(Easing.cubic));
	const bw = 920, bh = 560;
	return (
		<div style={{position: 'absolute', left: (W - bw) / 2, top: y, width: bw, height: bh, opacity: u, zIndex: 3, perspective: 1800}}>
			<div style={{position: 'relative', width: bw, height: bh, transform: 'rotateX(24deg)', transformStyle: 'preserve-3d', background: 'rgba(255,255,255,.35)', border: `4px solid ${INK}`, boxShadow: '0 18px 32px rgba(0,0,0,.14)'}}>
				<svg width={bw} height={bh} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
					{/* Pitch lines */}
					<line x1={0} y1={bh / 2} x2={bw} y2={bh / 2} stroke={INK} strokeWidth={2.5} opacity={0.4} />
					<rect x={bw / 2 - 260} y={0} width={520} height={170} fill="none" stroke={INK} strokeWidth={3} />
					<rect x={bw / 2 - 120} y={0} width={240} height={60} fill="none" stroke={INK} strokeWidth={3} />

					{mode === 'palace' && (
						<>
							{/* Palace back 5 (red) */}
							{[180, 320, 460, 600, 740].map((x0, k) => (
								<circle key={k} cx={x0} cy={145} r={20} fill={RED} stroke="#f5f1e8" strokeWidth={4} opacity={0.85} />
							))}
							{/* Brighton rotational runners (blue) pulling gaps */}
							{[
								[260, 290, 220, 105],
								[460, 260, 390, 110],
								[660, 290, 560, 105],
							].map(([sx, sy, ex, ey], k) => (
								<g key={k}>
									<path d={`M ${sx} ${sy} Q ${(sx + ex) / 2} ${sy - 45} ${ex} ${ey}`} fill="none" stroke={BLUE} strokeWidth={5} strokeDasharray="3 10" />
									<circle cx={lerp(sx, ex, p)} cy={lerp(sy, ey, p)} r={22} fill={BLUE} stroke="#f5f1e8" strokeWidth={4} />
								</g>
							))}
						</>
					)}

					{mode === 'arsenal' && (
						<>
							{/* Arsenal high line (red) trapped in midfield */}
							{[[260, 250], [460, 230], [660, 250], [360, 340], [560, 340]].map(([x0, y0], k) => (
								<circle key={k} cx={x0} cy={y0} r={20} fill={RED} stroke="#f5f1e8" strokeWidth={4} opacity={0.8} />
							))}
							{/* Brighton direct vertical counter arrows (blue) */}
							<path d="M 460 460 L 280 280 L 420 95" fill="none" stroke={BLUE} strokeWidth={7} strokeDasharray="4 12" pathLength={1} strokeDashoffset={1 - p} />
							<path d="M 460 460 L 660 280 L 530 105" fill="none" stroke={BLUE} strokeWidth={6} strokeDasharray="4 12" pathLength={1} strokeDashoffset={1 - p} />
							<circle cx={lerp(460, 420, p)} cy={lerp(460, 95, p)} r={24} fill={BLUE} stroke="#f5f1e8" strokeWidth={4.5} />
						</>
					)}

					{mode === 'longshot' && (
						<>
							{/* Keeper forced back from sweeper position to goal line */}
							<circle cx={460} cy={lerp(130, 32, p)} r={23} fill={RED} stroke="#f5f1e8" strokeWidth={4.5} />
							{/* Huge space opening behind defence */}
							<ellipse cx={460} cy={145} rx={210 * p} ry={58 * p} fill="rgba(0,87,184,0.18)" stroke={BLUE} strokeWidth={4.5} strokeDasharray="12 8" />
							{/* 51m long shot arc from midfield */}
							<path d="M 460 490 Q 340 240 460 35" fill="none" stroke={RED} strokeWidth={6} strokeDasharray="3 11" pathLength={1} strokeDashoffset={1 - p} />
							{/* Long ball into space */}
							<path d="M 220 460 Q 320 270 460 145" fill="none" stroke={BLUE} strokeWidth={6} strokeDasharray="6 10" pathLength={1} strokeDashoffset={1 - p} />
							<circle cx={460} cy={490} r={24} fill={BLUE} stroke="#f5f1e8" strokeWidth={4.5} />
						</>
					)}

					{mode === 'lowblock' && (
						<>
							{/* Opponent 2 banks of 4/5 sitting ultra-deep */}
							{[160, 310, 460, 610, 760].map((x0, k) => (
								<circle key={`b1${k}`} cx={x0} cy={110} r={20} fill={INK} stroke="#f5f1e8" strokeWidth={4} />
							))}
							{[220, 380, 540, 700].map((x0, k) => (
								<circle key={`b2${k}`} cx={x0} cy={195} r={20} fill={INK} stroke="#f5f1e8" strokeWidth={4} />
							))}
							{/* Blocked red X zone */}
							<rect x={140} y={80} width={640} height={145} fill="rgba(198,40,40,0.14)" stroke={RED} strokeWidth={4} strokeDasharray="10 8" />
							{/* Brighton passing sideways outside */}
							<path d="M 220 360 Q 460 330 700 360" fill="none" stroke={BLUE} strokeWidth={6} strokeDasharray="3 10" />
							{[220, 460, 700].map((x0, k) => (
								<circle key={`bh${k}`} cx={x0} cy={360} r={22} fill={BLUE} stroke="#f5f1e8" strokeWidth={4} />
							))}
						</>
					)}
				</svg>
				<div style={{position: 'absolute', left: 18, bottom: 14, fontFamily: MONO, fontSize: 19, letterSpacing: 2, color: '#555'}}>
					{mode === 'palace' && 'ĐẢO VỊ TRÍ PHÁ KHỐI 5 HẬU VỆ · PALACE 5–0 (SƠ ĐỒ MINH HOẠ)'}
					{mode === 'arsenal' && 'NHƯỜNG BÓNG 40,1% · PHẢN CÔNG TRỰC DIỆN 3–0 ARSENAL (MINH HOẠ)'}
					{mode === 'longshot' && 'SÚT XA ÉP THỦ MÔN LÙI VẠCH → MỞ KHOẢNG TRỐNG BÓNG DÀI (MINH HOẠ)'}
					{mode === 'lowblock' && 'ĐỐI THỦ KÉO KHỐI THẤP BỊT KHOẢNG TRỐNG · THÁNG 12 (MINH HOẠ)'}
				</div>
			</div>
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

export const BHAVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = BHA_DUR;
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
				{/* SCENE 1 (lines 0-4): Hook +16 cao nhất giải + Hurzeler */}
				<Scene t={t} start={0} end={s(5)}>
					<ClubBadge x={70} y={96} t={t} a={0.05} name="BRIGHTON" />
					<Stamp x={495} y={102} t={t} a={r(0, 0.45)} text="CAO NHẤT GIẢI" c={BLUE} rot={-5} />
					<S x={70} y={230} t={t} a={0.12} size={58}>
						Hiệu số <B>+16</B> số 1 Ngoại hạng Anh · dù mất sạch trụ cột mùa hè
					</S>
					<BigNum t={t} a={0.08} txt="+16" y={420} size={420} c={BLUE} />
					<Circle x={540} y={1310} r={320} c={BLUE} t={t} a={0.18} />
					<Fig n="bha_hurzeler" x={540} y={1830} h={1080} t={t} a={0.15} from="up" />
					<Ground y={1830} t={t} a={0.15} />
					<Clip x={70} y={840} w={940} t={t} a={s(4) + 0.1} src="PREMIER LEAGUE 26/27">
						Hạng 4 (24 điểm) · Thắng ĐKVĐ <B c={RED}>Arsenal 3–0</B> & <B>Palace 5–0</B>
					</Clip>
				</Scene>

				{/* SCENE 2 (lines 5-9): Đồng xu hai mặt — Fabian Hürzeler 33 tuổi */}
				<Scene t={t} start={s(5)} end={s(10)}>
					<Src x={70} y={115} t={t} a={s(5) + 0.05}>KHUNG PHÂN TÍCH · ĐỒNG XU HAI MẶT</Src>
					<S x={70} y={175} t={t} a={s(5) + 0.1} size={62}>
						<B>Fabian Hürzeler</B> (33 tuổi) và cỗ máy hai mặt
					</S>
					{/* Two-sided coin cards */}
					<div style={{position: 'absolute', left: 70, top: 400, width: 940, display: 'flex', gap: 28, zIndex: 4}}>
						<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${BLUE}`, padding: '24px 26px', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: E(t, s(7), s(7) + 0.45)}}>
							<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: BLUE, letterSpacing: 2}}>MẶT SÁNG</div>
							<div style={{fontFamily: SERIF, fontSize: 38, marginTop: 10, color: INK}}>Quật ngã ông lớn giàu nhất châu Âu</div>
						</div>
						<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${RED}`, padding: '24px 26px', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: E(t, s(8), s(8) + 0.45)}}>
							<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: RED, letterSpacing: 2}}>MẶT TRÁI</div>
							<div style={{fontFamily: SERIF, fontSize: 38, marginTop: 10, color: INK}}>Tín hiệu báo động đầu tháng 12</div>
						</div>
					</div>
					<Circle x={540} y={1330} r={300} c={NAVY} t={t} a={s(5) + 0.2} />
					<Fig n="bha_hurzeler" x={540} y={1840} h={1020} t={t} a={s(5) + 0.2} from="right" />
					<Ground y={1840} t={t} a={s(5) + 0.2} />
				</Scene>

				{/* SCENE 3 (lines 10-13): Tắc kè hoa — Ép sân cầm bóng #2 giải & Palace 5-0 */}
				<Scene t={t} start={s(10)} end={s(14)}>
					<Src x={70} y={115} t={t} a={s(10) + 0.05}>MẢNH 01 / 04 · TẮC KÈ HOA CHIẾN THUẬT</Src>
					<S x={70} y={175} t={t} a={s(10) + 0.1} size={58}>
						Không còn chỉ chuyền ngắn như De Zerbi — gặp khối thấp thì <B>ép sân cầm bóng #2 giải</B>
					</S>
					<TacticalPitch t={t} a={s(12) + 0.1} mode="palace" y={460} />
					<Stamp x={550} y={1060} t={t} a={s(13) + 0.3} text="BRIGHTON 5–0 PALACE" c={BLUE} rot={-5} />
					<Stat x={70} y={1220} label="CẦM BÓNG NGOẠI HẠNG ANH" val="HẠNG 2" t={t} a={s(12) + 0.35} />
					<Stat x={70} y={1420} label="THU HỒI BÓNG 1/3 SÂN ĐỐI THỦ" val="HẠNG 1" t={t} a={s(13) + 0.15} />
				</Scene>

				{/* SCENE 4 (lines 14-16): Nhường bóng 40.1% đập Arsenal 3-0 */}
				<Scene t={t} start={s(14)} end={s(17)}>
					<Src x={70} y={115} t={t} a={s(14) + 0.05}>19/09/2026 · SÂN AMEX · WHOSCORED</Src>
					<div style={{position: 'absolute', left: 70, top: 175, width: 940, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#faf8f2', borderTop: `8px solid ${BLUE}`, padding: '22px 32px', boxShadow: '10px 12px 0 rgba(0,0,0,.2)', opacity: E(t, s(14) + 0.1, s(14) + 0.45), zIndex: 4}}>
						<span style={{fontFamily: MONO, fontSize: 38, fontWeight: 700, color: BLUE}}>BRIGHTON</span>
						<span style={{fontFamily: MONO, fontSize: 82, fontWeight: 700, color: INK}}>3–0</span>
						<span style={{fontFamily: MONO, fontSize: 38, fontWeight: 700, color: RED}}>ARSENAL</span>
					</div>
					<TacticalPitch t={t} a={s(15) + 0.05} mode="arsenal" y={390} />
					<Stat x={70} y={1070} label="BRIGHTON CẦM BÓNG" val="40,1%" t={t} a={s(15) + 0.25} vc={RED} />
					<Stat x={70} y={1270} label="SỐ CÚ SÚT (BRIGHTON VS ARSENAL)" val="17 VS 11" t={t} a={s(15) + 0.6} vc={BLUE} />
					<Clip x={70} y={1480} w={940} t={t} a={s(16) + 0.1} src="PREMIER LEAGUE MATCH STATS">
						Chủ động nhường bóng cho nhà ĐKVĐ, bẫy pressing rồi tung đòn phản công trực diện.
					</Clip>
				</Scene>

				{/* SCENE 5 (lines 17-20): Hỏa lực dàn trải — Pascal Gross 4 bàn */}
				<Scene t={t} start={s(17)} end={s(21)}>
					<Src x={70} y={115} t={t} a={s(17) + 0.05}>MẢNH 02 / 04 · HỎA LỰC DÀN TRẢI (FOTMOB)</Src>
					<S x={70} y={175} t={t} a={s(17) + 0.1} size={58}>
						Ghi <B>26 bàn / 14 vòng</B>, nhưng không ai ghi quá 4 bàn
					</S>
					{[
						{n: 'PASCAL GROSS (35T) · 4 BÀN', v: 4, c: BLUE},
						{n: 'C. KOSTOULAS · 3 BÀN', v: 3},
						{n: 'YASIN AYARI · 3 BÀN', v: 3},
						{n: 'J. HINSHELWOOD · 3 BÀN', v: 3},
					].map((row, k) => {
						const a0 = s(18) + k * 0.2;
						const u = E(t, a0, a0 + 0.5);
						return (
							<div key={k} style={{position: 'absolute', left: 70, top: 390 + k * 102, width: 940, opacity: Math.min(1, u * 2), zIndex: 4}}>
								<div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: row.c ?? '#555', fontWeight: row.c ? 700 : 400}}>{row.n}</div>
								<div style={{height: 30, marginTop: 6, width: `${(row.v / 5) * 100 * u}%`, background: row.c ?? '#9c9c98'}} />
							</div>
						);
					})}
					<Circle x={540} y={1360} r={280} c={BLUE} t={t} a={s(18) + 0.2} />
					<Fig n="bha_gross" x={540} y={1840} h={940} t={t} a={s(18) + 0.2} from="left" />
					<Ground y={1840} t={t} a={s(18) + 0.2} />
				</Scene>

				{/* SCENE 6 (lines 21-27): Vũ khí dị — Sút xa 51m ép thủ môn lùi vạch */}
				<Scene t={t} start={s(21)} end={s(28)}>
					<Src x={70} y={115} t={t} a={s(21) + 0.05}>MẢNH 03 / 04 · VŨ KHÍ SÚT XA ÉP THỦ MÔN</Src>
					<S x={70} y={170} t={t} a={s(21) + 0.1} size={56}>
						Sút xa <B c={RED}>51 mét</B> không phải cầu may — là đòn ép thủ môn lùi sát vạch vôi
					</S>
					{t < s(24) ? (
						<>
							<BigNum t={t} a={s(22) + 0.05} txt="51m" y={420} size={380} c={RED} />
							<Circle x={540} y={1340} r={300} c={BLUE} t={t} a={s(22) + 0.1} />
							<Fig n="bha_gomez" x={540} y={1840} h={980} t={t} a={s(22) + 0.1} from="right" />
							<Ground y={1840} t={t} a={s(22) + 0.1} />
						</>
					) : (
						<>
							<TacticalPitch t={t} a={s(24) + 0.05} mode="longshot" y={430} />
							<Stat x={70} y={1110} label="BÓNG DÀI CHÍNH XÁC NGOẠI HẠNG ANH" val="HẠNG 1" t={t} a={s(27) + 0.1} />
							<Clip x={70} y={1340} w={940} t={t} a={s(25) + 0.15} src="WEAREBRIGHTON · PREMIER LEAGUE">
								Thủ môn ngại dâng cao bọc lót → <B>khoảng trống sau lưng hàng thủ</B> mở toang cho bóng dài.
							</Clip>
						</>
					)}
				</Scene>

				{/* SCENE 7 (lines 28-33): Đại phẫu thể hình & Bart Verbruggen */}
				<Scene t={t} start={s(28)} end={s(34)}>
					<Src x={70} y={115} t={t} a={s(28) + 0.05}>MẢNH 04 / 04 · ĐẠI PHẪU THỂ HÌNH & CỐ ĐỊNH</Src>
					<S x={70} y={175} t={t} a={s(28) + 0.1} size={58}>
						Lột xác thể hình: <B>top 1 bàn cố định</B> & bức tường <B>Verbruggen</B>
					</S>
					<Stat x={70} y={400} label="BÀN THẮNG TỪ CỐ ĐỊNH" val="HẠNG 1" t={t} a={s(31) + 0.1} />
					<Stat x={70} y={590} label="GIỮ SẠCH LƯỚI (BART VERBRUGGEN)" val="9 TRẬN" t={t} a={s(32) + 0.15} vc={GREEN} />
					<Circle x={540} y={1340} r={300} c={BLUE} t={t} a={s(30) + 0.1} />
					<Fig n="bha_verbruggen" x={540} y={1840} h={1040} t={t} a={s(30) + 0.1} from="up" />
					<Ground y={1840} t={t} a={s(30) + 0.1} />
				</Scene>

				{/* SCENE 8 (lines 34-37): CÚ LẬT 2/3 — Mặt trái xG! */}
				<Scene t={t} start={s(34)} end={s(38)}>
					<Stamp x={70} y={110} t={t} a={s(34) + 0.05} text="MẶT TRÁI CỦA ĐỒNG XU" c={RED} rot={-4} />
					<S x={70} y={240} t={t} a={s(35) + 0.05} size={60}>
						Dữ liệu <B c={RED}>xG</B> phơi bày: Brighton đang vượt xa mức trung bình ở cả 2 đầu sân
					</S>
					{/* xG Overperformance visual */}
					<div style={{position: 'absolute', left: 70, top: 520, width: 940, zIndex: 4}}>
						{[
							{lbl: 'BÀN THẮNG THỰC TẾ', val: '26 BÀN', pct: 100, c: BLUE},
							{lbl: 'BÀN THẮNG KỲ VỌNG (xG)', val: '19,3 xG', pct: 74, c: '#888'},
							{lbl: 'BÀN THUA THỰC TẾ', val: '10 BÀN', pct: 38, c: GREEN},
							{lbl: 'BÀN THUA KỲ VỌNG (xGA)', val: '13,6+ xGA', pct: 56, c: RED},
						].map((row, k) => {
							const a0 = s(36) + k * 0.22;
							const u = E(t, a0, a0 + 0.55);
							return (
								<div key={k} style={{marginBottom: 34, opacity: Math.min(1, u * 2)}}>
									<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: row.c}}>
										<span>{row.lbl}</span><span>{row.val}</span>
									</div>
									<div style={{height: 32, marginTop: 8, background: 'rgba(0,0,0,.08)'}}>
										<div style={{height: '100%', width: `${row.pct * u}%`, background: row.c}} />
									</div>
								</div>
							);
						})}
					</div>
					<Clip x={70} y={1220} w={940} t={t} a={s(36) + 0.8} src="WEAREBRIGHTON · OPTA / XGSTAT">
						Ghi vượt gần <B c={RED}>+7 bàn</B> so với xG nhờ những cú sút xa — rất khó duy trì cả mùa giải.
					</Clip>
				</Scene>

				{/* SCENE 9 (lines 38-40): Tháng 12 đối thủ kéo thấp khối phòng ngự */}
				<Scene t={t} start={s(38)} end={s(41)}>
					<Src x={70} y={115} t={t} a={s(38) + 0.05}>CẬP NHẬT THÁNG 12/2026 · STATZ AI</Src>
					<S x={70} y={175} t={t} a={s(38) + 0.08} size={58}>
						Đối thủ đã đọc vị: <B c={RED}>kéo thấp đội hình</B>, bịt kín khoảng trống sau lưng
					</S>
					<TacticalPitch t={t} a={s(38) + 0.2} mode="lowblock" y={420} />
					<div style={{position: 'absolute', left: 70, top: 1080, width: 940, display: 'flex', flexDirection: 'column', gap: 18, zIndex: 4}}>
						{[
							{dt: '29/11 · SÂN NHÀ', m: 'BRIGHTON 0–1 NEWCASTLE', c: RED},
							{dt: '02/12 · SÂN KHÁCH', m: 'BOURNEMOUTH 0–0 BRIGHTON', c: '#666'},
							{dt: '05/12 · SÂN KHÁCH', m: 'NOTTINGHAM FOREST 0–0 BRIGHTON', c: '#666'},
						].map((x0, k) => {
							const u = E(t, s(39) + k * 0.3, s(39) + 0.6 + k * 0.3);
							return (
								<div key={k} style={{background: '#faf8f2', borderLeft: `10px solid ${x0.c}`, padding: '18px 24px', boxShadow: '6px 8px 0 rgba(0,0,0,.15)', opacity: u, transform: `translateX(${(1 - u) * 50}px)`}}>
									<div style={{fontFamily: MONO, fontSize: 20, color: '#777', letterSpacing: 2}}>{x0.dt}</div>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: x0.c, marginTop: 4}}>{x0.m}</div>
								</div>
							);
						})}
					</div>
					<Stat x={70} y={1560} label="5 TRẬN GẦN NHẤT MỌI ĐẤU TRƯỜNG" val="1 THẮNG" t={t} a={s(40) + 0.1} vc={RED} />
				</Scene>

				{/* SCENE 10 (lines 41-44): Nhận định 90+ & Câu hỏi bình luận */}
				<Scene t={t} start={s(41)} end={D - 3.0}>
					<ClubBadge x={70} y={110} t={t} a={s(41) + 0.05} name="90+ · NHẬN ĐỊNH" c={INK} crest={false} />
					<S x={70} y={245} t={t} a={s(41) + 0.12} size={58}>
						Không cần đội hình 1 tỷ bảng — chỉ cần khai thác <B>từng chi tiết nhỏ nhất</B>.
					</S>
					<S x={70} y={500} t={t} a={s(44) + 0.05} size={62}>
						Theo anh em: Brighton sẽ <B c={BLUE}>giữ Top 4 đi C1</B> hay <B c={RED}>hụt hơi Giáng sinh</B>?
					</S>
					<Circle x={540} y={1340} r={300} c={BLUE} t={t} a={s(41) + 0.2} />
					<Fig n="bha_hurzeler" x={540} y={1840} h={1000} t={t} a={s(41) + 0.2} from="up" />
					<Ground y={1840} t={t} a={s(41) + 0.2} />
				</Scene>
			</Paper>

			{/* Channel logo top-right 92px */}
			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			{/* Source disclaimer */}
			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 17, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: Premier League, WhoScored, FotMob, Statz AI · sơ đồ minh hoạ
			</div>

			{/* Outro 3.3s */}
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
							transform: `scale(${lerp(0.6, 1, E(t, D - 2.9, D - 2.2, Easing.out(Easing.back(1.6))))}) rotate(${lerp(-8, 0, E(t, D - 2.9, D - 2.2))}deg)`,
							filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,.25))',
						}}
					/>
					<div style={{position: 'absolute', top: 1220, width: 1080, textAlign: 'center', fontFamily: SERIF, fontSize: 44, color: INK, opacity: E(t, D - 2.1, D - 1.7)}}>
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: RED}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			{/* Film grain */}
			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice at 1.06x so total duration is 175.0s (inside 160-180s) */}
			<Audio src={staticFile('bha/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
