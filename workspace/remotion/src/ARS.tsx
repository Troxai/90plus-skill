import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './ars_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Vì sao Arsenal thống trị phạt góc Ngoại hạng Anh? (9:16 Shorts)
// Khung #7 "Bí ẩn phá luật" + BigNum (16 -> 19, 32 -> 16)
const SPD = 1.15;
const T0: [number, number][] = [
	[0.0, 3.588],
	[3.908, 9.322],
	[9.642, 15.737],
	[16.057, 18.428],
	[18.748, 24.113],
	[24.433, 28.564],
	[28.884, 32.662],
	[32.982, 39.876],
	[40.196, 44.352],
	[44.672, 50.524],
	[50.844, 59.169],
	[59.489, 65.781],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const ARS_DUR = Math.round((65.781 / SPD + 3.6) * 30) / 30;
const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414', RED = '#C62828', BLUE = '#1E4FA8', GREEN = '#2E7D32', GOLD = '#D4AF37';
const cl = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const E = (t: number, a: number, b: number, e = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...cl, easing: e});
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const SIZE: Record<string, [number, number]> = SIZES as unknown as Record<string, [number, number]>;
const r = (i: number, f = 0) => T[i][0] + (T[i][1] - T[i][0]) * f;

// ---------- Reusable 90+ Poster Blocks ----------
const Paper: React.FC<{children?: React.ReactNode}> = ({children}) => (
	<AbsoluteFill style={{background: '#e9e9e7'}}>
		<Img src={staticFile('mz/paper.jpg')} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55, mixBlendMode: 'multiply'}} />
		{children}
	</AbsoluteFill>
);

const ArsenalCrest: React.FC<{size?: number}> = ({size = 44}) => (
	<svg width={size} height={size * 1.15} viewBox="0 0 100 115" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<path d="M 8 10 Q 50 2 92 10 L 90 56 C 88 86 68 103 50 112 C 32 103 12 86 10 56 Z" fill="#C62828" stroke="#f5f1e8" strokeWidth="6" />
		<path d="M 16 18 Q 50 11 84 18 L 82 55 C 80 80 64 95 50 103 C 36 95 20 80 18 55 Z" fill="none" stroke={GOLD} strokeWidth="3" />
		{/* Stylized cannon */}
		<g transform="translate(50 64)">
			<rect x="-26" y="-12" width="48" height="11" rx="4" fill="#f5f1e8" transform="rotate(-6)" />
			<circle cx="-6" cy="8" r="12" fill="none" stroke="#f5f1e8" strokeWidth="4.5" />
			<circle cx="-6" cy="8" r="3" fill="#f5f1e8" />
			<line x1="-22" y1="14" x2="18" y2="14" stroke={GOLD} strokeWidth="4" strokeLinecap="round" />
		</g>
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name?: string; c?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name = 'ARSENAL', c = RED, rot = -3, size = 38, crest = true}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.4)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 4, background: c, padding: `${size * 0.25}px ${size * 0.55}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.28)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 14}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.28) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><ArsenalCrest size={size * 0.95} /></span>}
			<span style={{position: 'relative', fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: size * 0.16, color: '#f5f1e8'}}>{name}</span>
		</div>
	);
};

const Circle: React.FC<{x: number; y: number; r: number; c: string; t: number; a: number; out?: number}> = ({x, y, r: rr, c, t, a, out = 1e9}) => {
	const u = E(t, a, a + 0.5, Easing.out(Easing.back(1.4))) * (1 - E(t, out, out + 0.3));
	return <div style={{position: 'absolute', left: x - rr, top: y - rr, width: 2 * rr, height: 2 * rr, borderRadius: '50%', background: c, transform: `scale(${u})`, filter: 'url(#rough)', zIndex: 1}} />;
};

const Ground: React.FC<{y: number; t: number; a: number}> = ({y, t, a}) => (
	<div style={{position: 'absolute', left: 70, top: y, height: 4, width: 940 * E(t, a, a + 0.45), background: INK, zIndex: 2}} />
);

// BigNum: giant serif italic outlined number behind cutout, rolls last digit like a flip/clock counter (RED -> INK)
const BigNum: React.FC<{t: number; a: number; txt: string; to?: string; roll?: number; y?: number; size?: number; c?: string; out?: number}> = ({t, a, txt, to, roll = 1e9, y = 340, size = 470, c = RED, out = 1e9}) => {
	const u = E(t, a, a + 0.45, Easing.out(Easing.back(1.2)));
	const o = 1 - E(t, out, out + 0.3);
	const ru = to ? E(t, roll, roll + 0.45, Easing.inOut(Easing.cubic)) : 0;
	const col = to && ru > 0.5 ? INK : c;
	const drift = Math.sin(t * 0.9) * 10;
	const scale = lerp(1.12, 1.0, u) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.008));
	const base = txt.slice(0, -1), d1 = txt.slice(-1), d2 = to ? to.slice(-1) : d1;
	const st: React.CSSProperties = {fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: size, lineHeight: 0.92, color: col, WebkitTextStroke: `4px ${INK}`, textShadow: '12px 16px 0 rgba(0,0,0,.14)'};
	return (
		<div style={{position: 'absolute', left: 0, top: y, width: W, textAlign: 'center', zIndex: 1, opacity: u * o * 0.92, transform: `translateY(${drift}px) scale(${scale})`, transformOrigin: '50% 50%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
			<span style={st}>{base}</span>
			<span style={{position: 'relative', display: 'inline-block', overflow: 'hidden', height: size * 0.98, width: size * 0.58, verticalAlign: 'top'}}>
				<span style={{...st, position: 'absolute', left: 0, right: 0, top: -ru * size * 1.05, color: c}}>{d1}</span>
				{to && <span style={{...st, position: 'absolute', left: 0, right: 0, top: (1 - ru) * size * 1.05, color: INK}}>{d2}</span>}
			</span>
		</div>
	);
};

const Fig: React.FC<{n: string; x: number; y: number; h: number; t: number; a: number; crop?: number; flip?: boolean; from?: 'left' | 'right' | 'up' | 'none'; out?: number; ghost?: boolean}> = ({n, x, y, h, t, a, crop = 1, flip, from = 'none', out = 1e9, ghost = true}) => {
	const [w0, h0] = SIZE[n] ?? [600, 1000];
	const w = (w0 / h0) * h;
	const u = E(t, a, a + 0.55, Easing.out(Easing.back(1.35)));
	const o = 1 - E(t, out, out + 0.3, Easing.in(Easing.cubic));
	const dx = (from === 'left' ? -680 * (1 - u) : from === 'right' ? 680 * (1 - u) : 0) + Math.sin(t * 0.8 + x * 0.01) * 12;
	const dy = from === 'up' ? -280 * (1 - u) : from === 'none' ? 50 * (1 - E(t, a, a + 0.45)) : 0;
	const vis = h * crop;
	const gx = h * 0.019, gy = h * 0.003;
	const breathe = (1 + 0.01 * Math.sin(t * 1.5 + x)) * (1 + Math.min(0.06, Math.max(0, t - a) * 0.01));
	const im = (gh: boolean) => (
		<Img src={staticFile(`ars/${n}.png`)} style={{position: 'absolute', left: gh ? -gx : 0, top: gh ? gy : 0, width: w, height: h, transform: flip ? 'scaleX(-1)' : undefined, filter: gh ? 'grayscale(1) brightness(.3)' : undefined, opacity: gh ? 0.35 : 1}} />
	);
	return (
		<div style={{position: 'absolute', left: x - w / 2 + dx, top: y - vis + dy, width: w, height: vis, overflow: crop < 1 ? 'hidden' : 'visible', zIndex: 2, transformOrigin: '50% 100%', transform: `scale(${breathe})`, opacity: Math.min(1, u * 1.4) * o, WebkitMaskImage: crop < 1 ? 'linear-gradient(to bottom, #000 84%, transparent)' : undefined}}>
			{ghost && im(true)}
			{im(false)}
		</div>
	);
};

const S: React.FC<{x: number; y: number; t: number; a: number; size?: number; c?: string; out?: number; align?: 'left' | 'center' | 'right'; w?: number; children: React.ReactNode}> = ({x, y, t, a, size = 64, c = INK, out = 1e9, align = 'left', w = 920, children}) => {
	const u = E(t, a, a + 0.42), o = 1 - E(t, out, out + 0.28);
	const left = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
	return (
		<div style={{position: 'absolute', left, top: y, width: w, textAlign: align, fontFamily: SERIF, fontSize: size, color: c, lineHeight: 1.18, opacity: o * Math.min(1, u * 2), clipPath: `inset(-20% ${(1 - u) * 100}% -20% 0)`, transform: `translateX(${(1 - u) * -36}px) scale(${lerp(1.05, 1, u)})`, transformOrigin: '0 50%', zIndex: 4}}>
			{children}
		</div>
	);
};

const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = RED}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;

const Src: React.FC<{x: number; y: number; t: number; a: number; c?: string; children: React.ReactNode}> = ({x, y, t, a, c = '#666', children}) => (
	<div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: c, textTransform: 'uppercase', opacity: E(t, a, a + 0.4), zIndex: 4}}>{children}</div>
);

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; c?: string}> = ({x, y, label, val, t, a, w = 920, c = INK}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -30}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: c}}>
				<span style={{fontSize: 30, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.85}}>{label}</span>
				<span style={{fontSize: 68, fontWeight: 700, color: RED}}>{val}</span>
			</div>
			<div style={{height: 4, background: GREEN, width: `${E(t, a + 0.15, a + 0.75) * 100}%`, marginTop: 8}} />
		</div>
	);
};

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number}> = ({x, y, t, a, text, c = RED, rot = -9}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.25, Easing.out(Easing.back(2.4)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${lerp(1.5, 1, u)})`, opacity: u, border: `6px solid ${c}`, color: c, fontFamily: MONO, fontWeight: 700, fontSize: 36, padding: '6px 18px', letterSpacing: 3, zIndex: 5, background: 'rgba(233,233,231,.82)'}}>
			{text}
		</div>
	);
};

const Clip: React.FC<{x: number; y: number; w?: number; t: number; a: number; src: string; rot?: number; children: React.ReactNode}> = ({x, y, w = 860, t, a, src, rot = -1.2, children}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(1.8)));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${u}) rotate(${rot}deg)`, transformOrigin: '0 0', opacity: Math.min(1, u), background: '#faf8f2', padding: '22px 28px', boxShadow: '10px 14px 0 rgba(0,0,0,.22)', borderTop: `7px solid ${INK}`, zIndex: 4}}>
			<div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 3, color: '#666', textTransform: 'uppercase', marginBottom: 8}}>{src}</div>
			<div style={{fontFamily: SERIF, fontSize: 38, lineHeight: 1.25, color: INK}}>{children}</div>
		</div>
	);
};

const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; bend?: number; t: number; a: number; c?: string; id: string}> = ({x1, y1, x2, y2, bend = 0.25, t, a, c = RED, id}) => {
	const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
	const d = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
	const u = E(t, a, a + 0.55, Easing.inOut(Easing.cubic));
	const ang = Math.atan2(y2 - my, x2 - mx) * 180 / Math.PI;
	return (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: 4, pointerEvents: 'none'}}>
			<defs><mask id={`m${id}`}><path d={d} stroke="#fff" strokeWidth={16} fill="none" pathLength={1} strokeDasharray={`${u} 1`} /></mask></defs>
			<path d={d} stroke={c} strokeWidth={6} fill="none" strokeDasharray="2 12" strokeLinecap="round" mask={`url(#m${id})`} />
			{u > 0.96 && <path d="M -16 -10 L 0 0 L -16 10" transform={`translate(${x2} ${y2}) rotate(${ang})`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />}
		</svg>
	);
};

// Tactical Corner Penalty Box Diagram (illustrates Inswinger, Screen, Back-post pack -> Near post)
const CornerDiagram: React.FC<{t: number; a: number; mode: 'inswinger' | 'screen' | 'pack'; y?: number}> = ({t, a, mode, y = 430}) => {
	const u = E(t, a, a + 0.5);
	const p = E(t, a + 0.35, a + 1.35, Easing.inOut(Easing.cubic));
	const bw = 920, bh = 540;
	return (
		<div style={{position: 'absolute', left: (W - bw) / 2, top: y, width: bw, height: bh, opacity: u, zIndex: 3, perspective: 1800}}>
			<div style={{position: 'relative', width: bw, height: bh, transform: 'rotateX(22deg)', transformStyle: 'preserve-3d', background: 'rgba(255,255,255,.32)', border: `4px solid ${INK}`, boxShadow: '0 16px 30px rgba(0,0,0,.12)'}}>
				<svg width={bw} height={bh} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
					{/* Goal + 6-yard box + 18-yard box */}
					<rect x={bw / 2 - 120} y={-22} width={240} height={22} fill="none" stroke={INK} strokeWidth={4} />
					<rect x={bw / 2 - 220} y={0} width={440} height={155} fill="rgba(198,40,40,.06)" stroke={INK} strokeWidth={3.5} />
					<rect x={bw / 2 - 410} y={0} width={820} height={410} fill="none" stroke={INK} strokeWidth={3.5} />
					<circle cx={bw / 2} cy={285} r={6} fill={INK} />

					{mode === 'inswinger' && (
						<>
							<path d={`M 20 12 Q 210 180 ${bw / 2 - 40} 95`} fill="none" stroke={RED} strokeWidth={6} strokeDasharray="3 12" pathLength={1} strokeDashoffset={1 - p} />
							<path d={`M ${bw - 20} 12 Q ${bw - 210} 180 ${bw / 2 + 40} 95`} fill="none" stroke={RED} strokeWidth={6} strokeDasharray="3 12" pathLength={1} strokeDashoffset={1 - p} />
							<circle cx={bw / 2} cy={95} r={62 * E(t, a + 0.5, a + 0.9)} fill="rgba(198,40,40,.18)" stroke={RED} strokeWidth={4} strokeDasharray="10 8" />
						</>
					)}

					{mode === 'screen' && (
						<>
							{/* Goalkeeper blue dot */}
							<circle cx={bw / 2} cy={48} r={24} fill={BLUE} stroke="#f5f1e8" strokeWidth={5} />
							{/* 3 red screeners locking the goalkeeper */}
							{[[-72, 92], [0, 108], [72, 92]].map(([dx, dy], k) => (
								<g key={k} transform={`translate(${bw / 2 + dx * E(t, a + 0.2, a + 0.7)} ${dy})`}>
									<circle r={22} fill={RED} stroke="#f5f1e8" strokeWidth={4} />
								</g>
							))}
							<circle cx={bw / 2} cy={78} r={115 * E(t, a + 0.4, a + 0.85)} fill="rgba(198,40,40,.14)" stroke={RED} strokeWidth={5} strokeDasharray="12 10" />
						</>
					)}

					{mode === 'pack' && (
						<>
							{/* Defenders blue */}
							{[[bw / 2 - 140, 110], [bw / 2, 95], [bw / 2 + 120, 115]].map(([x0, y0], k) => (
								<circle key={k} cx={x0} cy={y0} r={20} fill={BLUE} stroke="#f5f1e8" strokeWidth={4} opacity={0.75} />
							))}
							{/* Back-post pack bursting to near post */}
							{[0, 1, 2].map((k) => {
								const sx = bw / 2 + 230 + k * 28, sy = 210 + k * 42;
								const ex = bw / 2 - 110 + k * 45, ey = 95 + k * 14;
								const cx = lerp(sx, ex, p), cy = lerp(sy, ey, p);
								return (
									<g key={k}>
										<path d={`M ${sx} ${sy} Q ${(sx + ex) / 2} ${sy - 40} ${ex} ${ey}`} fill="none" stroke={RED} strokeWidth={5} strokeDasharray="3 11" opacity={0.75} />
										<circle cx={cx} cy={cy} r={k === 0 ? 25 : 21} fill={RED} stroke="#f5f1e8" strokeWidth={4.5} />
									</g>
								);
							})}
						</>
					)}
				</svg>
				<div style={{position: 'absolute', left: 18, bottom: 14, fontFamily: MONO, fontSize: 20, letterSpacing: 2, color: '#555'}}>
					{mode === 'inswinger' ? 'RICE (TRÁI) · SAKA (PHẢI) · BÓNG CUỘN VÀO' : mode === 'screen' ? 'MÀN CHẮN 3 NGƯỜI · KHÓA THỦ MÔN' : 'TỤ CỘT XA → BẺ HƯỚNG ĐIỂM MÙ (SƠ ĐỒ MINH HOẠ)'}
				</div>
			</div>
		</div>
	);
};

// Scene wrapper with smooth horizontal slide transition
const Scene: React.FC<{t: number; start: number; end: number; children: React.ReactNode}> = ({t, start, end, children}) => {
	if (t < start - 0.35 || t > end + 0.35) return null;
	const enter = E(t, start - 0.3, start + 0.08, Easing.out(Easing.cubic));
	const exit = E(t, end - 0.08, end + 0.3, Easing.in(Easing.cubic));
	const dx = (1 - enter) * 140 - exit * 140;
	const op = Math.min(1, enter * 1.4) * (1 - exit);
	return <AbsoluteFill style={{transform: `translateX(${dx}px)`, opacity: op}}>{children}</AbsoluteFill>;
};

export const ARSVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = ARS_DUR;

	// Scene boundaries aligned to timeline.json (12 sentences)
	const s = (i: number) => T[i][0];
	const e = (i: number) => T[i][1];

	return (
		<AbsoluteFill style={{background: '#e9e9e7', overflow: 'hidden'}}>
			{/* Rough brush filter for 90+ circles */}
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<defs>
					<filter id="rough">
						<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" result="n" />
						<feDisplacementMap in="SourceGraphic" in2="n" scale="16" />
					</filter>
				</defs>
			</svg>

			<Paper>
				{/* SCENE 1 (line 0): Hook 19 bàn phá kỷ lục + BigNum 16 -> 19 + Gabriel */}
				<Scene t={t} start={0} end={s(1)}>
					<ClubBadge x={70} y={100} t={t} a={0.05} name="ARSENAL" />
					<Stamp x={490} y={105} t={t} a={r(0, 0.45)} text="KỶ LỤC 25/26" rot={-5} />
					<S x={70} y={240} t={t} a={r(0, 0.2)} size={62} w={940}>
						<B>19 bàn</B> từ phạt góc · phá kỷ lục Ngoại hạng Anh
					</S>
					<BigNum t={t} a={0.05} txt="16" to="19" roll={r(0, 0.32)} y={445} size={460} />
					<Circle x={540} y={1320} r={330} c={RED} t={t} a={0.12} />
					<Fig n="ars_gabriel" x={540} y={1840} h={1100} t={t} a={0.08} from="up" />
					<Ground y={1840} t={t} a={0.1} />
				</Scene>

				{/* SCENE 2 (lines 1-2): Nghịch lý Top 5 phạt góc (216 quả) + Hiệu suất 11,4 quả/bàn */}
				<Scene t={t} start={s(1)} end={s(3)}>
					<S x={70} y={150} t={t} a={s(1) + 0.05} size={62} w={940}>
						Mùa vô địch 25/26, Arsenal <B>không nằm trong top 4</B> số quả phạt góc
					</S>
					{/* Horizontal Bars ranking */}
					{[
						{n: '1. MAN CITY · 244 QUẢ', v: 244},
						{n: '2. LIVERPOOL · 232 QUẢ', v: 232},
						{n: '3. NEWCASTLE · 230 QUẢ', v: 230},
						{n: '4. CHELSEA · 226 QUẢ', v: 226},
						{n: '5. ARSENAL · 216 QUẢ', v: 216, c: RED},
					].map((row, k) => {
						const a0 = s(1) + 0.35 + k * 0.14;
						const u = E(t, a0, a0 + 0.55);
						return (
							<div key={k} style={{position: 'absolute', left: 80, top: 440 + k * 120, width: 920, opacity: Math.min(1, u * 2), zIndex: 3}}>
								<div style={{fontFamily: MONO, fontSize: 28, letterSpacing: 2, color: row.c ?? '#555', fontWeight: row.c ? 700 : 400}}>{row.n}</div>
								<div style={{height: 38, marginTop: 8, width: `${(row.v / 250) * 100 * u}%`, background: row.c ?? '#9e9e9b'}} />
							</div>
						);
					})}
					<Src x={80} y={1070} t={t} a={s(1) + 1.1}>NGUỒN: FOTMOB · PREMIER LEAGUE 25/26</Src>
					<Arrow id="ar1" x1={820} y1={1180} x2={790} y2={985} bend={-0.3} t={t} a={s(2) + 0.15} />
					<Stat x={80} y={1260} label="HIỆU SUẤT 25/26" val="11,4 QUẢ / BÀN" t={t} a={s(2) + 0.45} />
					<Clip x={80} y={1470} w={920} t={t} a={s(2) + 1.0} src="OPTA · ARSENAL.COM">
						Đứng thứ 5 về số quả, nhưng ghi <B>19 bàn</B> — cao nhất lịch sử giải đấu.
					</Clip>
				</Scene>

				{/* SCENE 3 (lines 3-4): Không phải may mắn -> Nicolas Jover */}
				<Scene t={t} start={s(3)} end={s(5)}>
					<S x={70} y={170} t={t} a={s(3) + 0.05} size={66} w={940}>
						Không phải <span style={{textDecoration: 'line-through', color: '#777'}}>may mắn</span>.<br />
						Là <B>vi chiến thuật</B>.
					</S>
					<Circle x={540} y={1180} r={340} c={RED} t={t} a={s(4) + 0.05} />
					<Fig n="ars_jover" x={540} y={1820} h={1220} t={t} a={s(4) + 0.05} from="right" />
					<Ground y={1820} t={t} a={s(4) + 0.1} />
					<div style={{position: 'absolute', left: 70, top: 470, zIndex: 4, opacity: E(t, s(4) + 0.15, s(4) + 0.5)}}>
						<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 80, color: RED, lineHeight: 1}}>Nicolas Jover</div>
						<div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 3, color: INK, marginTop: 10}}>HLV CỐ ĐỊNH · ARTETA KÉO VỀ TỪ 2021</div>
					</div>
				</Scene>

				{/* SCENE 4 (lines 5-6): BigNum 32 -> 16 (gấp đôi hiệu suất) + 3 mảnh ghép bóng rổ */}
				<Scene t={t} start={s(5)} end={s(7)}>
					<Src x={80} y={140} t={t} a={s(5) + 0.05}>SỐ QUẢ PHẠT GÓC ĐỂ GHI 1 BÀN (OPTA)</Src>
					<BigNum t={t} a={s(5) + 0.08} txt="32" to="16" roll={s(6) + 0.2} y={240} size={460} />
					<Stat x={80} y={840} label="HIỆU SUẤT DƯỚI TAY JOVER" val="GẤP ĐÔI" t={t} a={s(6) + 0.25} />
					{/* 3 basketball-style pieces */}
					<div style={{position: 'absolute', left: 80, top: 1060, width: 920, zIndex: 4}}>
						<div style={{fontFamily: MONO, fontSize: 28, letterSpacing: 3, color: '#666', marginBottom: 22, opacity: E(t, s(6) + 0.5, s(6) + 0.85)}}>3 MẢNH GHÉP KIỂU BÓNG RỔ</div>
						{[
							'01 · ĐÁ CUỘN VÀO (INSWINGER) HAI BIÊN',
							'02 · LẬP MÀN CHẮN (SCREEN) KHÓA THỦ MÔN',
							'03 · TỤ CỘT XA → BẺ HƯỚNG ĐIỂM MÙ',
						].map((item, k) => {
							const u = E(t, s(6) + 0.7 + k * 0.25, s(6) + 1.05 + k * 0.25, Easing.out(Easing.back(1.5)));
							return (
								<div key={k} style={{marginBottom: 20, padding: '20px 26px', background: '#faf8f2', borderLeft: `10px solid ${RED}`, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: INK, opacity: Math.min(1, u), transform: `translateX(${(1 - u) * 60}px)`}}>
									{item}
								</div>
							);
						})}
					</div>
				</Scene>

				{/* SCENE 5 (line 7): Mảnh 1 — Rice & Saka inswinger + sơ đồ */}
				<Scene t={t} start={s(7)} end={s(8)}>
					<Src x={80} y={130} t={t} a={s(7) + 0.05}>MẢNH GHÉP 01 / 03 · SƠ ĐỒ MINH HOẠ</Src>
					<S x={80} y={180} t={t} a={s(7) + 0.08} size={58} w={920}>
						<B>Declan Rice</B> cánh trái · <B>Bukayo Saka</B> cánh phải
					</S>
					<CornerDiagram t={t} a={s(7) + 0.2} mode="inswinger" y={380} />
					<Fig n="ars_rice" x={300} y={1840} h={860} t={t} a={s(7) + 0.2} from="left" />
					<Fig n="ars_saka" x={790} y={1840} h={840} t={t} a={r(7, 0.35)} from="right" />
					<Ground y={1840} t={t} a={s(7) + 0.15} />
				</Scene>

				{/* SCENE 6 (line 8): Mảnh 2 — Screen khóa thủ môn */}
				<Scene t={t} start={s(8)} end={s(9)}>
					<Src x={80} y={130} t={t} a={s(8) + 0.05}>MẢNH GHÉP 02 / 03 · SƠ ĐỒ MINH HOẠ</Src>
					<S x={80} y={180} t={t} a={s(8) + 0.08} size={60} w={920}>
						Lập <B>màn chắn</B> ngay vòng 5m50 — khóa đường băng ra của thủ môn
					</S>
					<CornerDiagram t={t} a={s(8) + 0.18} mode="screen" y={420} />
					<Stamp x={560} y={1020} t={t} a={r(8, 0.45)} text="KHÓA THỦ MÔN" />
					<Clip x={80} y={1180} w={920} t={t} a={r(8, 0.35)} src="PFSA · TOTAL FOOTBALL ANALYSIS">
						Thủ môn mất đà băng ra, buộc phải đứng vạch hoặc đấm bóng thiếu an toàn.
					</Clip>
				</Scene>

				{/* SCENE 7 (line 9): Mảnh 3 — Tụ cột xa bẻ hướng điểm mù + Gabriel */}
				<Scene t={t} start={s(9)} end={s(10)}>
					<Src x={80} y={130} t={t} a={s(9) + 0.05}>MẢNH GHÉP 03 / 03 · SƠ ĐỒ MINH HOẠ</Src>
					<S x={80} y={180} t={t} a={s(9) + 0.08} size={58} w={920}>
						Tụ ở cột xa → <B>bẻ hướng vào điểm mù</B> cho trung vệ Gabriel
					</S>
					<CornerDiagram t={t} a={s(9) + 0.15} mode="pack" y={390} />
					<Circle x={540} y={1380} r={260} c={RED} t={t} a={r(9, 0.35)} />
					<Fig n="ars_gabriel" x={540} y={1840} h={920} t={t} a={r(9, 0.35)} from="up" />
					<Ground y={1840} t={t} a={s(9) + 0.2} />
				</Scene>

				{/* SCENE 8 (line 10): Cú lật 2026/27 — Trọng tài siết luật & 7 vòng đầu 0 bàn */}
				<Scene t={t} start={s(10)} end={s(11)}>
					<Stamp x={80} y={160} t={t} a={s(10) + 0.1} text="MÙA 26/27 · SIẾT LUẬT" />
					<S x={80} y={320} t={t} a={s(10) + 0.2} size={60} w={920}>
						Trọng tài siết chặt lỗi chặn thủ môn · đối thủ bắt bài
					</S>
					<Stat x={80} y={560} label="7 VÒNG ĐẦU MÙA 26/27" val="0 BÀN PHẠT GÓC" t={t} a={r(10, 0.55)} />
					<Circle x={540} y={1320} r={300} c={BLUE} t={t} a={s(10) + 0.25} />
					<Fig n="ars_jover" x={540} y={1840} h={1080} t={t} a={s(10) + 0.25} from="left" />
					<Ground y={1840} t={t} a={s(10) + 0.2} />
				</Scene>

				{/* SCENE 9 (line 11): Kết luận của 90+ & Câu hỏi bình luận */}
				<Scene t={t} start={s(11)} end={D - 3.1}>
					<ClubBadge x={80} y={140} t={t} a={s(11) + 0.05} name="90+ · NHẬN ĐỊNH" c={INK} crest={false} />
					<S x={80} y={290} t={t} a={s(11) + 0.12} size={64} w={920}>
						Bóng đá hiện đại được định đoạt bởi <B>từng mét vuông</B>.
					</S>
					<S x={80} y={550} t={t} a={r(11, 0.5)} size={66} w={920}>
						Theo anh em:<br />
						<B c={RED}>đỉnh cao chiến thuật</B> hay <B c={BLUE}>lách luật</B>?
					</S>
					<Circle x={540} y={1340} r={310} c={RED} t={t} a={s(11) + 0.2} />
					<Fig n="ars_gabriel" x={540} y={1840} h={1020} t={t} a={s(11) + 0.2} from="up" />
					<Ground y={1840} t={t} a={s(11) + 0.2} />
				</Scene>
			</Paper>

			{/* Channel logo top-right 92px */}
			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.2, D - 2.9)), zIndex: 10}} />

			{/* Source disclaimer */}
			<div style={{position: 'absolute', right: 36, bottom: 54, fontFamily: MONO, fontSize: 18, color: '#666', opacity: E(t, D - 9, D - 8.5) * (1 - E(t, D - 3.2, D - 2.9)), zIndex: 10}}>
				hình minh hoạ · nguồn: Premier League, Opta, FotMob · sơ đồ minh hoạ
			</div>

			{/* Outro 3s: Logo bounce + CTA */}
			<AbsoluteFill style={{opacity: E(t, D - 3.2, D - 2.8), zIndex: 12, pointerEvents: 'none'}}>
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
							transform: `scale(${lerp(0.6, 1, E(t, D - 3.0, D - 2.3, Easing.out(Easing.back(1.6))))}) rotate(${lerp(-8, 0, E(t, D - 3.0, D - 2.3))}deg)`,
							filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,.25))',
						}}
					/>
					<div style={{position: 'absolute', top: 1220, width: 1080, textAlign: 'center', fontFamily: SERIF, fontSize: 44, color: INK, opacity: E(t, D - 2.2, D - 1.8)}}>
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: RED}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			{/* Subtle film grain overlay */}
			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			{/* Fade out */}
			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice */}
			<Audio src={staticFile('ars/voice.wav')} />
		</AbsoluteFill>
	);
};
