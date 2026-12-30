import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './msi_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 16: 39 tuổi, 62 dấu giày — Messi vẫn vượt Mbappé, Haaland & Yamal: chúng ta có đang hiểu sai?
// Khung #2 "Chúng ta có đang hiểu sai?" (MEZZALA) — xoay xa nhất (9 tập chưa lặp; lần cuối ở Tập 6 MCI)
// Thumbnail: versus (Chia Đôi Đối Đầu) + accent #E84D8A (Hồng Inter Miami) vs #12264A (Navy Pháp/Real Madrid)
// QUY TẮC TỐC ĐỘ: KHÓA CỨNG PLAYBACK = 1.0 (SPD = 1.15x từ tts_build.py)
const PLAYBACK = 1.0;
const SPD = 1.15 * PLAYBACK;
const T0: [number, number][] = [
	[0.0, 6.794], [7.114, 13.701], [14.021, 18.937], [19.257, 24.581], [24.901, 30.662],
	[30.982, 37.209], [37.529, 44.533], [44.853, 49.96], [50.28, 58.014], [58.334, 62.845],
	[63.165, 70.057], [70.377, 75.878], [76.198, 82.672], [82.992, 87.701], [88.021, 91.593],
	[91.913, 96.188], [96.508, 102.179], [102.499, 109.519], [109.839, 117.203], [117.523, 124.26],
	[124.579, 130.071], [130.391, 138.006], [138.326, 145.458], [145.778, 152.137], [152.457, 159.548],
	[159.868, 167.876], [168.196, 175.781], [176.101, 184.873],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const MSI_DUR = Math.round((184.873 / SPD + 3.3) * 30) / 30; // ~164.07s (160-180s Shorts, PLAYBACK=1.0!)

const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414';
const MIAMI = '#E84D8A';
const MIAMI_DK = '#B82963';
const ARG = '#2C82C9';
const ARG_LT = '#75AADB';
const NAVY = '#12264A';
const RED = '#C62828';
const GOLD = '#D97706';
const GOLD_LT = '#F59E0B';
const GREEN = '#2E7D32';
const GRAY = '#6B7280';

const cl = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const E = (t: number, a: number, b: number, e = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...cl, easing: e});
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const SIZE: Record<string, [number, number]> = SIZES as unknown as Record<string, [number, number]>;
const s = (i: number, f = 0) => T[i][0] + (T[i][1] - T[i][0]) * f;

const Paper: React.FC<{children?: React.ReactNode}> = ({children}) => (
	<AbsoluteFill style={{background: '#e9e9e7'}}>
		<Img src={staticFile('mz/paper.jpg')} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55, mixBlendMode: 'multiply'}} />
		{children}
	</AbsoluteFill>
);

const MiamiCrest: React.FC<{size?: number}> = ({size = 38}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<circle cx="50" cy="50" r="46" fill="#111111" stroke={MIAMI} strokeWidth="6" />
		<circle cx="50" cy="50" r="35" fill={MIAMI} stroke="#111111" strokeWidth="3" />
		<text x="50" y="61" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="34" fill="#111111">10</text>
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name: string; c: string; tc?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name, c, tc = '#f5f1e8', rot = -2.2, size = 20, crest = false}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 6, background: c, padding: `${size * 0.28}px ${size * 0.56}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.26)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 10}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.18) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><MiamiCrest size={size * 1.45} /></span>}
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string; op?: number}> = ({t, a, txt, y = 340, x = 0, w = W, size = 340, c = MIAMI, op = 0.94}) => {
	const u = E(t, a, a + 0.45, Easing.out(Easing.back(1.2)));
	const drift = Math.sin(t * 0.9) * 8;
	const scale = lerp(1.12, 1.0, u) * (1 + Math.min(0.05, Math.max(0, t - a) * 0.005));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', zIndex: 1, opacity: u * op, transform: `translateY(${drift}px) scale(${scale})`, fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: size, lineHeight: 0.92, color: c, WebkitTextStroke: `4px ${INK}`, textShadow: '12px 16px 0 rgba(0,0,0,.14)'}}>
			{txt}
		</div>
	);
};

const Fig: React.FC<{src: string; sizeKey: string; x: number; y: number; h: number; t: number; a: number; from?: 'left' | 'right' | 'up' | 'none'; ghost?: boolean; dim?: number; z?: number}> = ({src, sizeKey, x, y, h, t, a, from = 'none', ghost = true, dim = 1, z = 2}) => {
	const [w0, h0] = SIZE[sizeKey] ?? [540, 960];
	const w = (w0 / h0) * h;
	const u = E(t, a, a + 0.55, Easing.out(Easing.back(1.25)));
	const dx = (from === 'left' ? -680 * (1 - u) : from === 'right' ? 680 * (1 - u) : 0) + Math.sin(t * 0.8 + x * 0.01) * 7;
	const dy = from === 'up' ? -220 * (1 - u) : from === 'none' ? 40 * (1 - E(t, a, a + 0.45)) : 0;
	const gx = h * 0.019, gy = h * 0.003;
	const breathe = (1 + 0.01 * Math.sin(t * 1.4 + x)) * (1 + Math.min(0.035, Math.max(0, t - a) * 0.005));
	const im = (gh: boolean) => (
		<Img src={staticFile(src)} style={{position: 'absolute', left: gh ? -gx : 0, top: gh ? gy : 0, width: w, height: h, filter: gh ? 'grayscale(1) brightness(.3)' : dim < 1 ? `grayscale(${1 - dim}) brightness(${0.88 + 0.12 * dim})` : undefined, opacity: gh ? 0.35 : 1}} />
	);
	return (
		<div style={{position: 'absolute', left: x - w / 2 + dx, top: y - h + dy, width: w, height: h, zIndex: z, transformOrigin: '50% 100%', transform: `scale(${breathe})`, opacity: Math.min(1, u * 1.4)}}>
			{ghost && im(true)}
			{im(false)}
		</div>
	);
};

const S: React.FC<{x: number; y: number; t: number; a: number; size?: number; c?: string; w?: number; align?: 'left' | 'center'; children: React.ReactNode}> = ({x, y, t, a, size = 44, c = INK, w = 940, align = 'left', children}) => {
	const u = E(t, a, a + 0.42);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: SERIF, fontSize: size, color: c, lineHeight: 1.2, opacity: Math.min(1, u * 2), clipPath: `inset(-20% ${(1 - u) * 100}% -20% 0)`, transform: `translateX(${(1 - u) * -28}px)`, zIndex: 4}}>
			{children}
		</div>
	);
};
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = MIAMI_DK}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string; pct?: number}> = ({x, y, label, val, t, a, w = 940, vc = MIAMI_DK, bar = MIAMI, pct = 1}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -26}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 19, letterSpacing: 1.3, textTransform: 'uppercase', opacity: 0.88, maxWidth: w * 0.68}}>{label}</span>
				<span style={{fontSize: 40, fontWeight: 700, color: vc, whiteSpace: 'nowrap'}}>{val}</span>
			</div>
			<div style={{height: 12, background: 'rgba(0,0,0,0.1)', marginTop: 8, width: '100%'}}>
				<div style={{height: '100%', background: bar, width: `${E(t, a + 0.12, a + 0.65) * pct * 100}%`}} />
			</div>
		</div>
	);
};

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, text, c = RED, rot = -6, size = 26}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.25, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${lerp(1.45, 1, u)})`, opacity: u, border: `6px solid ${c}`, color: c, fontFamily: MONO, fontWeight: 700, fontSize: size, padding: '8px 20px', letterSpacing: 2, zIndex: 6, background: 'rgba(233,233,231,.94)', whiteSpace: 'nowrap'}}>
			{text}
		</div>
	);
};

const Clip: React.FC<{x: number; y: number; w?: number; t: number; a: number; src: string; rot?: number; border?: string; children: React.ReactNode}> = ({x, y, w = 940, t, a, src, rot = -1, border = INK, children}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(1.7)));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${u}) rotate(${rot}deg)`, transformOrigin: '0 0', opacity: Math.min(1, u), background: '#faf8f2', padding: '18px 24px', boxShadow: '10px 14px 0 rgba(0,0,0,.2)', borderTop: `8px solid ${border}`, zIndex: 4}}>
			<div style={{fontFamily: MONO, fontSize: 16, letterSpacing: 2, color: '#666', textTransform: 'uppercase', marginBottom: 8}}>{src}</div>
			<div style={{fontFamily: SERIF, fontSize: 30, lineHeight: 1.28, color: INK}}>{children}</div>
		</div>
	);
};

const DashArrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = MIAMI, w = 8}) => {
	const u = E(t, a, a + dur, Easing.out(Easing.cubic));
	if (u <= 0) return null;
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5}}>
			<path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray="18 14" strokeLinecap="round" opacity={u} pathLength={100} style={{strokeDashoffset: (1 - u) * 100}} />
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

// Biểu đồ Donut SVG: 73% MLS (45/62) vs 27% ĐT Argentina (17/62)
const SplitDonut: React.FC<{x: number; y: number; t: number; a: number}> = ({x, y, t, a}) => {
	const u = E(t, a, a + 0.9, Easing.out(Easing.cubic));
	const R = 155, C = 2 * Math.PI * R;
	const mlsPct = 45 / 62;
	const mlsLen = C * mlsPct * u;
	const argLen = C * (1 - mlsPct) * u;
	return (
		<div style={{position: 'absolute', left: x, top: y, width: 420, height: 420, zIndex: 4}}>
			<svg width="420" height="420" viewBox="0 0 420 420">
				<circle cx="210" cy="210" r={R} fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="52" />
				<circle cx="210" cy="210" r={R} fill="none" stroke={MIAMI} strokeWidth="52" strokeDasharray={`${mlsLen} ${C}`} transform="rotate(-90 210 210)" />
				<circle cx="210" cy="210" r={R} fill="none" stroke={ARG} strokeWidth="52" strokeDasharray={`${argLen} ${C}`} strokeDashoffset={-mlsLen} transform="rotate(-90 210 210)" />
				<text x="210" y="198" textAnchor="middle" fontFamily={SERIF} fontWeight="700" fontStyle="italic" fontSize="82" fill={INK}>62</text>
				<text x="210" y="242" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="18" fill="#555" letterSpacing="2">G+A · 2026</text>
			</svg>
		</div>
	);
};

// Bảng xếp hạng G+A 2026 (dùng ở Scene 0 Hook — cố tình "quên" #2!)
const LeaderboardCard: React.FC<{t: number; a: number; showRank1: boolean; showRest: boolean; mysteryPulse: boolean}> = ({t, a, showRank1, showRest, mysteryPulse}) => {
	const rows: {rank: string; name: string; val: number; col: string; show: boolean; mystery?: boolean}[] = [
		{rank: '#1', name: 'HARRY KANE', val: 73, col: GOLD, show: showRank1},
		{rank: '#2', name: '??? · BỊ BỎ TRỐNG', val: 62, col: MIAMI, show: true, mystery: true},
		{rank: '#3', name: 'KYLIAN MBAPPÉ', val: 60, col: NAVY, show: true},
		{rank: '#4', name: 'LAMINE YAMAL', val: 59, col: '#A50044', show: true},
		{rank: '#5', name: 'ERLING HAALAND', val: 58, col: '#1E6091', show: true},
		{rank: '#6', name: 'RAPHINHA', val: 57, col: '#A50044', show: showRest},
		{rank: '#7', name: 'O. DEMBÉLÉ', val: 45, col: '#0B1F44', show: showRest},
		{rank: '#8', name: 'VINÍCIUS JR', val: 42, col: '#B45309', show: showRest},
		{rank: '#9', name: 'C. RONALDO', val: 39, col: '#D97706', show: showRest},
	];
	const pulse = mysteryPulse ? 1 + 0.03 * Math.sin(t * 10) : 1;
	return (
		<div style={{position: 'absolute', left: 70, top: 370, width: 940, background: '#faf8f2', border: `6px solid ${INK}`, boxShadow: '12px 16px 0 rgba(0,0,0,.22)', padding: '20px 24px', zIndex: 4}}>
			<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, letterSpacing: 2, color: '#555', borderBottom: `3px solid ${INK}`, paddingBottom: 10, marginBottom: 14, display: 'flex', justifyContent: 'space-between'}}>
				<span>BXH BÀN THẮNG + KIẾN TẠO (2026)</span>
				<span style={{color: MIAMI_DK}}>EL GRÁFICO</span>
			</div>
			{rows.map((r, idx) => {
				if (!r.show) return null;
				const rowA = r.mystery ? a + 0.1 : idx === 0 ? s(2) : idx >= 5 ? s(1) + (idx - 5) * 0.08 : a + (idx - 2) * 0.1;
				const u = E(t, rowA, rowA + 0.35);
				const barW = (r.val / 73) * 100 * u;
				return (
					<div key={r.rank} style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10, opacity: Math.min(1, u * 1.6), transform: r.mystery ? `scale(${pulse})` : undefined}}>
						<div style={{width: 50, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: r.mystery ? RED : INK}}>{r.rank}</div>
						<div style={{width: 265, fontFamily: MONO, fontWeight: 700, fontSize: 20, color: r.mystery ? RED : INK, whiteSpace: 'nowrap'}}>{r.name}</div>
						<div style={{flex: 1, height: 22, background: r.mystery ? 'rgba(198,40,40,0.08)' : 'rgba(0,0,0,0.08)', border: r.mystery ? `2px dashed ${RED}` : 'none', overflow: 'hidden'}}>
							{!r.mystery && <div style={{height: '100%', width: `${barW}%`, background: r.col}} />}
						</div>
						<div style={{width: 54, textAlign: 'right', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: r.mystery ? RED : r.col}}>{r.mystery ? '??' : r.val}</div>
					</div>
				);
			})}
		</div>
	);
};

export const MSIVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = MSI_DUR;

	return (
		<AbsoluteFill style={{background: '#e9e9e7', overflow: 'hidden'}}>
			<svg width="0" height="0" style={{position: 'absolute'}}>
				<defs>
					<filter id="rough">
						<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" result="n" />
						<feDisplacementMap in="SourceGraphic" in2="n" scale="11" />
					</filter>
				</defs>
			</svg>

			<Paper>
				{/* SCENE 0 (lines 0–3): HOOK — BXH G+A 2026, cố tình bỏ trống #2! */}
				<Scene t={t} start={0} end={s(4)}>
					<ClubBadge x={70} y={88} t={t} a={0.04} name="KHUNG #2 · THỐNG KÊ 2026" c={INK} tc="#FDE68A" crest size={19} />

					{t < s(3) && (
						<>
							<S x={70} y={195} t={t} a={0.06} size={42} align="center">
								{t < s(2)
									? <>Top ghi bàn & kiến tạo <B c={NAVY}>2026</B>: ai đứng ngay dưới đỉnh?</>
									: <>Dẫn đầu tuyệt đối là Quả Bóng Vàng <B c={GOLD}>Harry Kane (73)</B>!</>}
							</S>
							<LeaderboardCard t={t} a={0.12} showRank1={t >= s(2)} showRest={t >= s(1)} mysteryPulse={t >= s(2)} />
							{t < s(2) && (
								<>
									<Fig src="yml/yml_mbappe.png" sizeKey="yml_mbappe" x={210} y={1845} h={760} t={t} a={0.12} from="left" />
									<Fig src="yml/yml_yamal.png" sizeKey="yml_yamal" x={540} y={1845} h={780} t={t} a={0.22} from="up" />
									<Fig src="yml/yml_haaland.png" sizeKey="yml_haaland" x={870} y={1845} h={770} t={t} a={0.32} from="right" />
								</>
							)}
							{t >= s(2) && (
								<>
									<Circle x={350} y={1440} r={240} c={GOLD} t={t} a={s(2) + 0.08} />
									<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={350} y={1845} h={840} t={t} a={s(2) + 0.08} from="left" />
									<Fig src="hkn/hkn_ballon_dor.png" sizeKey="hkn_ballon_dor" x={760} y={1825} h={570} t={t} a={s(2) + 0.22} from="right" />
								</>
							)}
						</>
					)}

					{t >= s(3) && (
						<>
							<BigNum t={t} a={s(3)} txt="#2" y={210} size={380} c={RED} op={0.95} />
							<S x={70} y={605} t={t} a={s(3) + 0.1} size={48} align="center">
								Nhưng chờ đã! Danh sách vừa rồi <B c={RED}>cố tình bỏ trống</B> một cái tên!
							</S>
							<Stamp x={255} y={840} t={t} a={s(3) + 0.26} text="AI ĐANG BỊ QUÊN?" c={RED} rot={-4} size={34} />
							<Circle x={540} y={1420} r={255} c={INK} t={t} a={s(3) + 0.12} />
							<div style={{position: 'absolute', left: 0, width: W, top: 1210, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 300, color: '#fff', zIndex: 3, opacity: E(t, s(3) + 0.14, s(3) + 0.45)}}>?</div>
						</>
					)}
					<Ground y={1845} t={t} a={0.05} />
				</Scene>

				{/* SCENE 1 (lines 4–7): TWIST #1 — Messi 62 G+A tuổi 39 & 2006→2026 */}
				<Scene t={t} start={s(4)} end={s(8)}>
					<ClubBadge x={70} y={88} t={t} a={s(4) + 0.04} name="INTER MIAMI · TUỔI 39" c={MIAMI} tc="#111111" crest size={19} />

					{t < s(5) && (
						<>
							<BigNum t={t} a={s(4)} txt="62" y={180} size={430} c={MIAMI} op={0.95} />
							<S x={70} y={605} t={t} a={s(4) + 0.12} size={46} align="center">
								<B c={MIAMI_DK}>Lionel Messi</B>: 62 lần in dấu giày vào bàn thắng năm 2026, ở <B c={INK}>tuổi 39</B>!
							</S>
							<Circle x={540} y={1395} r={295} c={MIAMI} t={t} a={s(4) + 0.08} />
							<Fig src="msi/msi_messi_miami.png" sizeKey="msi_messi_miami" x={540} y={1845} h={980} t={t} a={s(4) + 0.08} from="up" />
						</>
					)}

					{t >= s(5) && t < s(6) && (
						<>
							<S x={70} y={200} t={t} a={s(5)} size={45} align="center">
								Tổng kết <B c={MIAMI_DK}>50 trận</B> chính thức năm 2026 của số 10:
							</S>
							<Stat x={70} y={395} label="BÀN THẮNG (CLB + ĐTQG)" val="41 BÀN" t={t} a={s(5) + 0.1} vc={MIAMI_DK} bar={MIAMI} pct={1} />
							<Stat x={70} y={535} label="KIẾN TẠO (CLB + ĐTQG)" val="21 KT" t={t} a={s(5) + 0.25} vc={ARG} bar={ARG} pct={21 / 41} />
							<Clip x={70} y={695} t={t} a={s(5) + 0.38} src="BALLONDOR.COM · EL GRÁFICO · 29/12/2026" border={MIAMI}>
								Trung bình <b>1,24 dấu giày/trận</b> — gần như không hề có dấu hiệu tuổi tác!
							</Clip>
							<Circle x={540} y={1435} r={255} c={MIAMI} t={t} a={s(5) + 0.12} />
							<Fig src="msi/msi_messi_miami.png" sizeKey="msi_messi_miami" x={540} y={1845} h={900} t={t} a={s(5) + 0.12} from="left" />
						</>
					)}

					{t >= s(6) && t < s(7) && (
						<>
							<S x={70} y={195} t={t} a={s(6)} size={42} align="center">
								Khi Messi đá <B c={ARG}>World Cup 2006</B> ở tuổi 19:
							</S>
							<div style={{position: 'absolute', left: 70, top: 375, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, zIndex: 4}}>
								{[
									['MBAPPÉ', '7 TUỔI', NAVY],
									['HAALAND', '5 TUỔI', '#1E6091'],
									['YAMAL', 'CHƯA SINH', '#A50044'],
								].map(([nm, age, col], i) => {
									const u = E(t, s(6) + 0.15 + i * 0.14, s(6) + 0.45 + i * 0.14, Easing.out(Easing.back(1.5)));
									return (
										<div key={nm} style={{background: '#faf8f2', borderTop: `9px solid ${col}`, padding: '18px 14px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.2)', transform: `scale(${u})`, opacity: Math.min(1, u)}}>
											<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: '#555'}}>{nm}</div>
											<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, color: col, marginTop: 6}}>{age}</div>
										</div>
									);
								})}
							</div>
							<Stamp x={285} y={595} t={t} a={s(6) + 0.55} text="20 NĂM SAU · 2006 → 2026" c={ARG} rot={-2} size={26} />
							<Circle x={540} y={1395} r={280} c={ARG_LT} t={t} a={s(6) + 0.12} />
							<Fig src="msi/msi_messi_2006.png" sizeKey="msi_messi_2006" x={540} y={1845} h={940} t={t} a={s(6) + 0.12} from="left" />
						</>
					)}

					{t >= s(7) && (
						<>
							<S x={70} y={200} t={t} a={s(7)} size={45} align="center">
								Rời châu Âu hơn 3 năm, số 10 vẫn <B c={MIAMI_DK}>vượt sạch cả thế hệ kế thừa</B>!
							</S>
							<Stamp x={255} y={405} t={t} a={s(7) + 0.25} text="62 > 60 · 59 · 58" c={MIAMI_DK} rot={-3} size={32} />
							<Fig src="yml/yml_mbappe.png" sizeKey="yml_mbappe" x={190} y={1845} h={700} t={t} a={s(7) + 0.15} from="left" dim={0.48} z={1} />
							<Fig src="yml/yml_haaland.png" sizeKey="yml_haaland" x={890} y={1845} h={700} t={t} a={s(7) + 0.22} from="right" dim={0.48} z={1} />
							<Circle x={540} y={1360} r={260} c={MIAMI} t={t} a={s(7) + 0.1} />
							<Fig src="msi/msi_messi_miami.png" sizeKey="msi_messi_miami" x={540} y={1845} h={970} t={t} a={s(7) + 0.08} from="up" z={3} />
							<DashArrow d="M 430 610 Q 250 820 200 1090" t={t} a={s(7) + 0.35} c={MIAMI_DK} w={7} />
							<DashArrow d="M 650 610 Q 830 820 880 1090" t={t} a={s(7) + 0.45} c={MIAMI_DK} w={7} />
						</>
					)}
					<Ground y={1845} t={t} a={s(4)} />
				</Scene>

				{/* SCENE 2 (line 8): CÂU HỎI LỚN (< 30s) */}
				<Scene t={t} start={s(8)} end={s(9)}>
					<ClubBadge x={70} y={88} t={t} a={s(8) + 0.05} name="CÂU HỎI LỚN · 90+" c={RED} crest size={20} />
					<S x={70} y={220} t={t} a={s(8)} size={50} align="center">
						Khoan ăn mừng vội! Chúng ta có đang <B c={RED}>hiểu sai</B> con số 62 này không?
					</S>
					<div style={{position: 'absolute', left: 70, top: 520, width: 940, display: 'flex', gap: 26, zIndex: 4}}>
						<div style={{flex: 1, background: ARG, color: '#fff', padding: '26px 20px', textAlign: 'center', border: `5px solid ${INK}`, boxShadow: '9px 12px 0 rgba(0,0,0,.22)', opacity: E(t, s(8) + 0.25, s(8) + 0.55)}}>
							<div style={{fontFamily: MONO, fontSize: 17, letterSpacing: 2, color: '#DBEAFE'}}>GIẢ THUYẾT A</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, marginTop: 8}}>Phép màu vượt thời gian</div>
						</div>
						<div style={{flex: 1, background: MIAMI, color: '#111', padding: '26px 20px', textAlign: 'center', border: `5px solid ${INK}`, boxShadow: '9px 12px 0 rgba(0,0,0,.22)', opacity: E(t, s(8) + 0.4, s(8) + 0.7)}}>
							<div style={{fontFamily: MONO, fontSize: 17, letterSpacing: 2, color: '#4A0E26'}}>GIẢ THUYẾT B</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, marginTop: 8}}>Đặc ân của giải Mỹ?</div>
						</div>
					</div>
					<DashArrow d="M 540 430 Q 340 465 290 515" t={t} a={s(8) + 0.2} c={ARG} w={8} />
					<DashArrow d="M 540 430 Q 740 465 790 515" t={t} a={s(8) + 0.3} c={MIAMI_DK} w={8} />
					<Circle x={540} y={1425} r={260} c={INK} t={t} a={s(8) + 0.12} />
					<Fig src="msi/msi_messi_miami.png" sizeKey="msi_messi_miami" x={540} y={1845} h={920} t={t} a={s(8) + 0.1} from="up" />
					<Ground y={1845} t={t} a={s(8)} />
				</Scene>

				{/* SCENE 3 (lines 9–14): PHÉP THỬ WORLD CUP 2026 */}
				<Scene t={t} start={s(9)} end={s(15)}>
					<ClubBadge x={70} y={88} t={t} a={s(9) + 0.04} name="PHÉP THỬ · WORLD CUP 2026" c={ARG} crest={false} size={20} />

					{t < s(10) && (
						<>
							<S x={70} y={200} t={t} a={s(9)} size={45} align="center">
								Tách riêng 38 trận ở Mỹ — chỉ nhìn vào <B c={ARG}>sân chơi khắc nghiệt nhất</B>!
							</S>
							<div style={{position: 'absolute', left: 70, top: 440, width: 940, display: 'flex', gap: 24, zIndex: 4}}>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${GRAY}`, padding: '24px 20px', opacity: 0.55, boxShadow: '8px 10px 0 rgba(0,0,0,.15)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#666'}}>TẠM GẠT SANG BÊN</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 48, color: GRAY, marginTop: 8}}>45 G+A</div>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#666', marginTop: 6}}>38 trận Inter Miami</div>
								</div>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${ARG}`, padding: '24px 20px', boxShadow: '10px 14px 0 rgba(0,0,0,.22)', transform: `scale(${lerp(0.92, 1.03, E(t, s(9) + 0.25, s(9) + 0.6))})`}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: ARG}}>SOI ĐÈN SÂN KHẤU</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 50, color: ARG, marginTop: 8}}>17 G+A</div>
									<div style={{fontFamily: MONO, fontSize: 18, color: INK, marginTop: 6}}>12 trận ĐT Argentina</div>
								</div>
							</div>
							<Circle x={540} y={1425} r={260} c={ARG_LT} t={t} a={s(9) + 0.12} />
							<Fig src="msi/msi_messi_arg.png" sizeKey="msi_messi_arg" x={540} y={1845} h={920} t={t} a={s(9) + 0.12} from="left" />
						</>
					)}

					{t >= s(10) && t < s(11) && (
						<>
							<S x={70} y={200} t={t} a={s(10)} size={45} align="center">
								<B c={ARG}>12 trận cuối cùng</B> khoác áo Argentina năm 2026:
							</S>
							<Stat x={70} y={405} label="BÀN THẮNG ĐT ARGENTINA" val="11 BÀN" t={t} a={s(10) + 0.1} vc={ARG} bar={ARG} pct={1} />
							<Stat x={70} y={545} label="KIẾN TẠO ĐT ARGENTINA" val="6 KT" t={t} a={s(10) + 0.25} vc={GOLD} bar={GOLD} pct={6 / 11} />
							<Stamp x={250} y={715} t={t} a={s(10) + 0.4} text="CHIA TAY T10/2026 · 126 BÀN" c={ARG} rot={-2} size={25} />
							<Circle x={540} y={1420} r={275} c={ARG} t={t} a={s(10) + 0.1} />
							<Fig src="msi/msi_messi_arg.png" sizeKey="msi_messi_arg" x={540} y={1845} h={950} t={t} a={s(10) + 0.08} from="up" />
						</>
					)}

					{t >= s(11) && t < s(12) && (
						<>
							<BigNum t={t} a={s(11)} txt="1,42" y={185} size={335} c={ARG} op={0.94} />
							<S x={70} y={505} t={t} a={s(11) + 0.1} size={42} align="center">
								Dấu giày mỗi trận ở ĐTQG — <B c={GREEN}>còn cao hơn ở MLS</B>!
							</S>
							<Stat x={70} y={655} label="ĐT ARGENTINA (17 / 12 TRẬN)" val="1,42 / TRẬN" t={t} a={s(11) + 0.18} vc={ARG} bar={ARG} pct={1} />
							<Stat x={70} y={795} label="INTER MIAMI (45 / 38 TRẬN)" val="1,18 / TRẬN" t={t} a={s(11) + 0.34} vc={MIAMI_DK} bar={MIAMI} pct={1.18 / 1.42} />
							<Circle x={540} y={1445} r={240} c={ARG_LT} t={t} a={s(11) + 0.1} />
							<Fig src="msi/msi_messi_arg.png" sizeKey="msi_messi_arg" x={540} y={1845} h={880} t={t} a={s(11) + 0.1} from="left" />
						</>
					)}

					{t >= s(12) && t < s(13) && (
						<>
							<S x={70} y={200} t={t} a={s(12)} size={43} align="center">
								Riêng tại <B c={ARG}>World Cup 2026</B>: 8 bàn, 4 kiến tạo, <B c={GOLD}>chung kết lần thứ 2 liên tiếp</B>!
							</S>
							<div style={{position: 'absolute', left: 70, top: 430, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, zIndex: 4}}>
								{[
									['BÀN THẮNG', '8 BÀN', ARG],
									['KIẾN TẠO', '4 KT', GOLD],
									['DANH HIỆU', 'BÓNG BẠC', INK],
								].map(([k, v, c], i) => (
									<div key={k} style={{background: '#faf8f2', borderTop: `9px solid ${c}`, padding: '20px 14px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.2)', opacity: E(t, s(12) + i * 0.12, s(12) + 0.4 + i * 0.12)}}>
										<div style={{fontFamily: MONO, fontSize: 16, color: '#666'}}>{k}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, color: c, marginTop: 6}}>{v}</div>
									</div>
								))}
							</div>
							<Clip x={70} y={640} t={t} a={s(12) + 0.35} src="AL JAZEERA · GULF NEWS · FIFA WC 2026" border={ARG}>
								Lập kỳ tích giành <b>Chiếc giày Bạc</b> & đưa Argentina vào chung kết WC 2 kỳ liền (2022 & 2026)!
							</Clip>
							<Circle x={540} y={1435} r={245} c={ARG} t={t} a={s(12) + 0.12} />
							<Fig src="msi/msi_messi_arg.png" sizeKey="msi_messi_arg" x={540} y={1845} h={890} t={t} a={s(12) + 0.12} from="right" />
						</>
					)}

					{t >= s(13) && t < s(14) && (
						<>
							<S x={70} y={200} t={t} a={s(13)} size={43} align="center">
								Cả giải, chỉ đúng <B c={NAVY}>Kylian Mbappé</B> đứng trên anh ở Chiếc Giày Vàng!
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, display: 'flex', gap: 22, zIndex: 4}}>
								<div style={{flex: 1, background: NAVY, color: '#fff', padding: '22px 18px', textAlign: 'center', boxShadow: '9px 11px 0 rgba(0,0,0,.22)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#FDE68A'}}>GIÀY VÀNG WC 2026</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 48, marginTop: 6}}>10 bàn · 4 KT</div>
								</div>
								<div style={{flex: 1, background: ARG, color: '#fff', padding: '22px 18px', textAlign: 'center', boxShadow: '9px 11px 0 rgba(0,0,0,.22)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#E0F2FE'}}>GIÀY BẠC · TUỔI 39</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 48, marginTop: 6}}>8 bàn · 4 KT</div>
								</div>
							</div>
							<Circle x={285} y={1425} r={220} c={NAVY} t={t} a={s(13) + 0.08} />
							<Fig src="yml/yml_mbappe.png" sizeKey="yml_mbappe" x={285} y={1845} h={910} t={t} a={s(13) + 0.08} from="left" />
							<Circle x={795} y={1425} r={220} c={ARG_LT} t={t} a={s(13) + 0.16} />
							<Fig src="msi/msi_messi_arg.png" sizeKey="msi_messi_arg" x={795} y={1845} h={910} t={t} a={s(13) + 0.16} from="right" />
						</>
					)}

					{t >= s(14) && (
						<>
							<S x={70} y={205} t={t} a={s(14)} size={45} align="center">
								Luận điểm “chỉ bắt nạt giải Mỹ” đã bị <B c={GREEN}>World Cup 2026 đánh sập</B>!
							</S>
							<Clip x={130} y={455} w={820} t={t} a={s(14) + 0.1} src="ĐỊNH KIẾN PHỔ BIẾN" border={GRAY}>
								“Messi rời châu Âu rồi, 62 dấu giày chỉ nhờ hậu vệ MLS quá yếu mà thôi…”
							</Clip>
							<Stamp x={250} y={530} t={t} a={s(14) + 0.35} text="BỊ PHẢN BÁC!" c={RED} rot={-8} size={50} />
							<Circle x={540} y={1420} r={265} c={ARG} t={t} a={s(14) + 0.15} />
							<Fig src="msi/msi_messi_arg.png" sizeKey="msi_messi_arg" x={540} y={1845} h={920} t={t} a={s(14) + 0.15} from="up" />
						</>
					)}
					<Ground y={1845} t={t} a={s(9)} />
				</Scene>

				{/* SCENE 4 (lines 15–19): MESSI VS RONALDO 2026 */}
				<Scene t={t} start={s(15)} end={s(20)}>
					<ClubBadge x={70} y={88} t={t} a={s(15) + 0.04} name="MESSI VS RONALDO · 2026" c={INK} tc="#FDE68A" crest size={19} />

					{t < s(17) && (
						<>
							<S x={70} y={200} t={t} a={s(15)} size={45} align="center">
								{t < s(16)
									? <>Đặt cạnh đối thủ lớn nhất <B c={GOLD}>Cristiano Ronaldo</B> năm 2026…</>
									: <>Cùng đá đúng <B c={INK}>50 trận</B> — cùng chia tay <B c={RED}>ĐTQG năm 2026</B>!</>}
							</S>
							{t >= s(16) && (
								<div style={{position: 'absolute', left: 110, top: 410, width: 860, display: 'flex', justifyContent: 'center', gap: 18, zIndex: 5}}>
									<div style={{background: INK, color: '#fff', padding: '14px 28px', fontFamily: MONO, fontWeight: 700, fontSize: 24}}>50 TRẬN / NGƯỜI</div>
									<div style={{background: RED, color: '#fff', padding: '14px 28px', fontFamily: MONO, fontWeight: 700, fontSize: 24}}>RỜI ĐTQG 2026</div>
								</div>
							)}
							<div style={{position: 'absolute', left: 538, top: 530, bottom: 75, width: 4, background: INK, opacity: 0.25, zIndex: 1}} />
							<Circle x={285} y={1395} r={225} c={MIAMI} t={t} a={s(15) + 0.08} />
							<Fig src="msi/msi_messi_miami.png" sizeKey="msi_messi_miami" x={285} y={1845} h={910} t={t} a={s(15) + 0.08} from="left" />
							<Circle x={795} y={1395} r={225} c={GOLD_LT} t={t} a={s(15) + 0.16} />
							<Fig src="cr9/cr9_ronaldo_alnassr.png" sizeKey="cr9_ronaldo_alnassr" x={795} y={1845} h={910} t={t} a={s(15) + 0.16} from="right" />
						</>
					)}

					{t >= s(17) && t < s(18) && (
						<>
							<S x={70} y={200} t={t} a={s(17)} size={43} align="center">
								<B c={GOLD}>Ronaldo (41 tuổi)</B>: vẫn cực kỳ đáng nể ở cột mốc <B c={RED}>1.000 bàn</B>!
							</S>
							<Stat x={70} y={415} label="BÀN THẮNG NĂM 2026 (50 TRẬN)" val="35 BÀN" t={t} a={s(17) + 0.12} vc={GOLD} bar={GOLD_LT} pct={35 / 41} />
							<Stat x={70} y={550} label="KIẾN TẠO NĂM 2026" val="4 KT" t={t} a={s(17) + 0.26} vc={GRAY} bar={GRAY} pct={4 / 21} />
							<Clip x={70} y={695} t={t} a={s(17) + 0.38} src="BALLONDOR.COM · 29/12/2026" border={GOLD}>
								Tổng <b>39 G+A</b> · 2 danh hiệu 2026 (SPL + Siêu cúp) · <b>992 bàn sự nghiệp</b> (còn đúng 8 bàn tới 1.000!).
							</Clip>
							<Circle x={540} y={1440} r={255} c={GOLD_LT} t={t} a={s(17) + 0.12} />
							<Fig src="cr9/cr9_ronaldo_alnassr.png" sizeKey="cr9_ronaldo_alnassr" x={540} y={1845} h={900} t={t} a={s(17) + 0.12} from="right" />
						</>
					)}

					{t >= s(18) && t < s(19) && (
						<>
							<BigNum t={t} a={s(18)} txt="+23" y={185} size={345} c={MIAMI} op={0.95} />
							<S x={70} y={510} t={t} a={s(18) + 0.1} size={42} align="center">
								Messi (<B c={MIAMI_DK}>62</B>) hơn Ronaldo (<B c={GOLD}>39</B>) đúng 23 dấu giày:
							</S>
							<Stat x={70} y={655} label="CHÊNH LỆCH BÀN THẮNG (41 VS 35)" val="+6 BÀN" t={t} a={s(18) + 0.2} vc={MIAMI_DK} bar={MIAMI} pct={6 / 17} />
							<Stat x={70} y={795} label="CHÊNH LỆCH KIẾN TẠO (21 VS 4)" val="+17 KT" t={t} a={s(18) + 0.35} vc={ARG} bar={ARG} pct={1} />
							<Circle x={285} y={1445} r={215} c={MIAMI} t={t} a={s(18) + 0.12} />
							<Fig src="msi/msi_messi_miami.png" sizeKey="msi_messi_miami" x={285} y={1845} h={840} t={t} a={s(18) + 0.12} from="left" />
							<Circle x={795} y={1445} r={215} c={GOLD_LT} t={t} a={s(18) + 0.2} />
							<Fig src="cr9/cr9_ronaldo_alnassr.png" sizeKey="cr9_ronaldo_alnassr" x={795} y={1845} h={840} t={t} a={s(18) + 0.2} from="right" dim={0.72} />
						</>
					)}

					{t >= s(19) && (
						<>
							<S x={70} y={200} t={t} a={s(19)} size={43} align="center">
								Ronaldo: <B c={GOLD}>sát thủ vòng cấm</B>. Messi (39 tuổi): <B c={MIAMI_DK}>bộ não kiến thiết toàn diện</B>!
							</S>
							<Stamp x={205} y={405} t={t} a={s(19) + 0.22} text="428 KIẾN TẠO · KỶ LỤC LỊCH SỬ" c={ARG} rot={-2.5} size={27} />
							{/* Subtle pitch passing line */}
							<svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1}}>
								<rect x="90" y="610" width="900" height="320" fill="rgba(11,36,30,0.06)" stroke={INK} strokeWidth="3" strokeDasharray="10 10" />
								<circle cx="540" cy="770" r="90" fill="none" stroke={INK} strokeWidth="3" strokeDasharray="10 10" />
							</svg>
							<DashArrow d="M 190 820 Q 540 540 880 710" t={t} a={s(19) + 0.3} c={MIAMI_DK} w={10} />
							<div style={{position: 'absolute', left: 845, top: 675, width: 64, height: 64, borderRadius: '50%', background: ARG, border: `5px solid ${INK}`, zIndex: 5, opacity: E(t, s(19) + 0.6, s(19) + 0.9)}} />
							<Circle x={540} y={1425} r={275} c={MIAMI} t={t} a={s(19) + 0.1} />
							<Fig src="msi/msi_messi_pass.png" sizeKey="msi_messi_pass" x={540} y={1845} h={910} t={t} a={s(19) + 0.1} from="left" />
						</>
					)}
					<Ground y={1845} t={t} a={s(15)} />
				</Scene>

				{/* SCENE 5 (lines 20–25): CÚ LẬT ~2/3 — Sao #2 G+A mà chỉ #5 Quả Bóng Vàng? */}
				<Scene t={t} start={s(20)} end={s(26)}>
					<ClubBadge x={70} y={88} t={t} a={s(20) + 0.04} name="CÚ LẬT · QUẢ BÓNG VÀNG 2026" c={RED} crest={false} size={19} />

					{t < s(21) && (
						<>
							<BigNum t={t} a={s(20)} txt="#5" y={185} size={400} c={INK} op={0.94} />
							<S x={70} y={585} t={t} a={s(20) + 0.12} size={46} align="center">
								Đứng <B c={MIAMI_DK}>#2 thế giới</B> về G+A, sao Messi chỉ hạng <B c={RED}>#5 Quả Bóng Vàng</B>?
							</S>
							<Stamp x={300} y={810} t={t} a={s(20) + 0.3} text="CÚ LẬT LỚN!" c={RED} rot={-5} size={34} />
							<Circle x={540} y={1420} r={260} c={GOLD} t={t} a={s(20) + 0.12} />
							<Fig src="hkn/hkn_ballon_dor.png" sizeKey="hkn_ballon_dor" x={540} y={1825} h={680} t={t} a={s(20) + 0.12} from="up" />
						</>
					)}

					{t >= s(21) && t < s(22) && (
						<>
							<S x={70} y={200} t={t} a={s(21)} size={45} align="center">
								Mặt trái của con số 62: <B c={MIAMI_DK}>gần 73%</B> đến tại Inter Miami!
							</S>
							<SplitDonut x={330} y={405} t={t} a={s(21) + 0.12} />
							<div style={{position: 'absolute', left: 70, top: 865, width: 940, display: 'flex', gap: 22, zIndex: 4}}>
								<div style={{flex: 1, background: MIAMI, color: '#111', padding: '18px 20px', textAlign: 'center', border: `4px solid ${INK}`}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20}}>INTER MIAMI · 72,6%</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38}}>45 G+A (38 trận)</div>
								</div>
								<div style={{flex: 1, background: ARG, color: '#fff', padding: '18px 20px', textAlign: 'center', border: `4px solid ${INK}`}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20}}>ARGENTINA · 27,4%</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38}}>17 G+A (12 trận)</div>
								</div>
							</div>
							<Fig src="msi/msi_messi_miami.png" sizeKey="msi_messi_miami" x={540} y={1845} h={790} t={t} a={s(21) + 0.18} from="left" />
						</>
					)}

					{t >= s(22) && t < s(23) && (
						<>
							<S x={70} y={195} t={t} a={s(22)} size={42} align="center">
								Ở Mỹ, Messi gom gần như <B c={GOLD}>mọi danh hiệu cá nhân</B> 2026:
							</S>
							<div style={{position: 'absolute', left: 70, top: 385, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, zIndex: 4}}>
								{[
									['CAMPEONES CUP', '2–0 CRUZ AZUL', GOLD],
									['MỐC LỊCH SỬ CLB', '100 BÀN MIAMI', MIAMI_DK],
									['VUA PHÁ LƯỚI MLS', '26 BÀN / 31 TRẬN', NAVY],
									['KỶ LỤC GIẢI ĐẤU', '3× MVP LIÊN TIẾP', GREEN],
								].map(([k, v, c], i) => (
									<div key={k} style={{background: '#faf8f2', borderTop: `8px solid ${c}`, padding: '18px 18px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)', opacity: E(t, s(22) + i * 0.1, s(22) + 0.35 + i * 0.1)}}>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 16, color: '#666'}}>{k}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 34, color: c, marginTop: 4}}>{v}</div>
									</div>
								))}
							</div>
							<Circle x={320} y={1440} r={220} c={MIAMI} t={t} a={s(22) + 0.1} />
							<Fig src="msi/msi_messi_miami.png" sizeKey="msi_messi_miami" x={320} y={1845} h={860} t={t} a={s(22) + 0.1} from="left" />
							<Circle x={775} y={1440} r={215} c={GOLD_LT} t={t} a={s(22) + 0.22} />
							<Fig src="msi/msi_campeones_cup.png" sizeKey="msi_campeones_cup" x={775} y={1800} h={600} t={t} a={s(22) + 0.22} from="right" />
						</>
					)}

					{t >= s(23) && t < s(24) && (
						<>
							<S x={70} y={205} t={t} a={s(23)} size={44} align="center">
								Nhưng vào play-off MLS, Inter Miami <B c={RED}>gục ngã ngay vòng 1</B>!
							</S>
							<div style={{position: 'absolute', left: 70, top: 430, width: 940, display: 'flex', gap: 24, zIndex: 4}}>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${RED}`, padding: '26px 20px', boxShadow: '9px 12px 0 rgba(0,0,0,.22)', textAlign: 'center'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: RED}}>LƯỢT 1 · THÁNG 11</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 68, color: INK, marginTop: 8}}>0–3</div>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#555', marginTop: 6}}>VS COLUMBUS CREW</div>
								</div>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${RED}`, padding: '26px 20px', boxShadow: '9px 12px 0 rgba(0,0,0,.22)', textAlign: 'center'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: RED}}>LƯỢT 2 · BỊ LOẠI</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 68, color: INK, marginTop: 8}}>0–1</div>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#555', marginTop: 6}}>MẤT NGÔI VƯƠNG MLS</div>
								</div>
							</div>
							<Stamp x={295} y={760} t={t} a={s(23) + 0.35} text="0 BÀN SAU 2 TRẬN!" c={RED} rot={-4} size={32} />
							<Fig src="msi/msi_messi_miami.png" sizeKey="msi_messi_miami" x={540} y={1845} h={840} t={t} a={s(23) + 0.14} from="left" dim={0.65} />
						</>
					)}

					{t >= s(24) && t < s(25) && (
						<>
							<S x={70} y={205} t={t} a={s(24)} size={44} align="center">
								Và chung kết <B c={ARG}>World Cup 2026</B>: thua đau trước <B c={RED}>Tây Ban Nha</B>!
							</S>
							<div style={{position: 'absolute', left: 100, top: 430, width: 880, background: '#faf8f2', border: `6px solid ${INK}`, boxShadow: '12px 16px 0 rgba(0,0,0,.25)', padding: '36px 28px', textAlign: 'center', zIndex: 4}}>
								<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, letterSpacing: 3, color: RED}}>CHUNG KẾT WORLD CUP 2026 · HIỆP PHỤ</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 94, color: INK, marginTop: 12}}>ARG 0–1 ESP</div>
								<div style={{fontFamily: MONO, fontSize: 20, color: '#555', marginTop: 10}}>Đánh rơi chiếc cúp thế giới thứ hai liên tiếp</div>
							</div>
							<Circle x={540} y={1425} r={250} c={GRAY} t={t} a={s(24) + 0.12} />
							<Fig src="msi/msi_messi_arg.png" sizeKey="msi_messi_arg" x={540} y={1845} h={900} t={t} a={s(24) + 0.12} from="up" dim={0.68} />
						</>
					)}

					{t >= s(25) && (
						<>
							<S x={70} y={195} t={t} a={s(25)} size={42} align="center">
								Vì sao <B c={INK}>Top 5 Quả Bóng Vàng 2026</B> vẫn gọi tên châu Âu?
							</S>
							<div style={{position: 'absolute', left: 70, top: 375, width: 940, background: '#faf8f2', border: `6px solid ${INK}`, boxShadow: '10px 14px 0 rgba(0,0,0,.22)', padding: '20px 26px', zIndex: 4}}>
								{[
									['#1', 'HARRY KANE', 'Bayern Munich · Anh', GOLD],
									['#2', 'KYLIAN MBAPPÉ', 'Real Madrid · Pháp', NAVY],
									['#3', 'LAMINE YAMAL', 'Barcelona · Tây Ban Nha', '#A50044'],
									['#4', 'RODRI', 'Tây Ban Nha · VĐ WC 2026', '#1E6091'],
									['#5', 'LIONEL MESSI', 'Inter Miami · Argentina', MIAMI_DK],
								].map(([rk, nm, sub, col], i) => (
									<div key={rk} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 12px', borderBottom: i < 4 ? '2px dashed rgba(0,0,0,0.14)' : 'none', background: i === 4 ? 'rgba(232,77,138,0.14)' : 'transparent', opacity: E(t, s(25) + i * 0.09, s(25) + 0.35 + i * 0.09)}}>
										<div style={{display: 'flex', alignItems: 'center', gap: 18}}>
											<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: col, width: 52}}>{rk}</span>
											<div>
												<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 34, color: INK}}>{nm}</div>
												<div style={{fontFamily: MONO, fontSize: 16, color: '#555'}}>{sub}</div>
											</div>
										</div>
										{i === 4 && <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: MIAMI_DK}}>62 G+A</span>}
									</div>
								))}
							</div>
							<Fig src="hkn/hkn_kane.png" sizeKey="hkn_kane" x={250} y={1845} h={790} t={t} a={s(25) + 0.14} from="left" />
							<Fig src="msi/msi_messi_miami.png" sizeKey="msi_messi_miami" x={810} y={1845} h={790} t={t} a={s(25) + 0.24} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(20)} />
				</Scene>

				{/* SCENE 6 (lines 26–27): KẾT — Nhận định của 90+ & Câu hỏi bình luận */}
				<Scene t={t} start={s(26)} end={D - 2.95}>
					<ClubBadge x={70} y={88} t={t} a={s(26) + 0.04} name="NHẬN ĐỊNH CỦA 90+" c={INK} tc="#FDE68A" crest size={20} />

					{t < s(27) && (
						<>
							<BigNum t={t} a={s(26)} txt="62" y={180} size={320} c={MIAMI} op={0.35} />
							<S x={70} y={230} t={t} a={s(26) + 0.08} size={42} align="center">
								Số 62 không biến Messi thành người hay nhất năm — nhưng nó chứng minh <B c={MIAMI_DK}>sự trường tồn phi lý ở ngưỡng tuổi 40</B>!
							</S>
							<div style={{position: 'absolute', left: 70, top: 475, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, zIndex: 4}}>
								{[
									['BÀN SỰ NGHIỆP', '937', INK],
									['KIẾN TẠO (KL)', '428', ARG],
									['DANH HIỆU', '47 CÚP', GOLD],
								].map(([k, v, c]) => (
									<div key={k} style={{background: '#faf8f2', borderTop: `8px solid ${c}`, padding: '18px 14px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.2)'}}>
										<div style={{fontFamily: MONO, fontSize: 16, color: '#666'}}>{k}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 40, color: c, marginTop: 4}}>{v}</div>
									</div>
								))}
							</div>
							<Circle x={540} y={1425} r={275} c={MIAMI} t={t} a={s(26) + 0.12} />
							<Fig src="msi/msi_messi_miami.png" sizeKey="msi_messi_miami" x={540} y={1845} h={940} t={t} a={s(26) + 0.12} from="up" />
						</>
					)}

					{t >= s(27) && (
						<>
							<S x={70} y={210} t={t} a={s(27)} size={45} align="center">
								62 dấu giày ở tuổi 39 — anh em chọn phe nào?
							</S>
							<div style={{position: 'absolute', left: 70, top: 415, width: 940, display: 'flex', gap: 24, zIndex: 4}}>
								<div style={{flex: 1, background: ARG, color: '#fff', padding: '24px 18px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.24)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#DBEAFE'}}>LỰA CHỌN A</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, marginTop: 6}}>Kỳ tích vượt thời gian</div>
								</div>
								<div style={{flex: 1, background: MIAMI, color: '#111', padding: '24px 18px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.24)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#4A0E26'}}>LỰA CHỌN B</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, marginTop: 6}}>Nhờ MLS dễ đá</div>
								</div>
							</div>
							<div style={{position: 'absolute', left: 70, top: 645, width: 940, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 40, color: INK, zIndex: 4}}>
								Messi có xứng lọt Top 3 Quả Bóng Vàng 2026?
							</div>
							<Circle x={315} y={1425} r={225} c={MIAMI} t={t} a={s(27) + 0.1} />
							<Fig src="msi/msi_messi_miami.png" sizeKey="msi_messi_miami" x={315} y={1845} h={910} t={t} a={s(27) + 0.1} from="left" />
							<Circle x={785} y={1425} r={220} c={NAVY} t={t} a={s(27) + 0.18} />
							<Fig src="yml/yml_mbappe.png" sizeKey="yml_mbappe" x={785} y={1845} h={900} t={t} a={s(27) + 0.18} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(26)} />
				</Scene>
			</Paper>

			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 14, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: BallonDor.com, El Gráfico, VnExpress, World Soccer Talk, Wikipedia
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
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: MIAMI_DK}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice (Natural 1.15x, PLAYBACK = 1.0) */}
			<Audio src={staticFile('msi/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
