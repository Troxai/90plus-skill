import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './tot_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 18: 271 cú sút chỉ 19 bàn sau đại tu £300M+ — De Zerbi đã thất bại ở Tottenham?
// Khung #3 "Bác bỏ một câu tuyên bố" (HLV Online) — xoay xa nhất (10 tập chưa lặp; lần cuối ở Tập 8 LAZ)
// Thumbnail: bignum (Con Số Khổng Lồ — đúng vòng xoay navy→bignum→paper→tactical→versus→navy→bignum) + bigStat "7%" + accent #4F6BED
// QUY TẮC TỐC ĐỘ: KHÓA CỨNG PLAYBACK = 1.0 (SPD = 1.15x từ tts_build.py)
const PLAYBACK = 1.0;
const SPD = 1.15 * PLAYBACK;
const T0: [number, number][] = [
	[0.0, 4.606], [4.926, 8.62], [8.94, 14.073], [14.393, 18.646], [18.966, 25.073],
	[25.392, 29.524], [29.844, 34.863], [35.183, 39.626], [39.946, 46.845], [47.165, 53.327],
	[53.647, 58.414], [58.734, 63.515], [63.835, 68.505], [68.825, 72.44], [72.76, 78.434],
	[78.754, 85.044], [85.364, 90.157], [90.477, 94.587], [94.907, 99.717], [100.037, 105.884],
	[106.204, 111.151], [111.471, 116.198], [116.518, 121.896], [122.216, 126.953], [127.273, 131.186],
	[131.506, 136.151], [136.471, 140.848], [141.168, 145.369], [145.689, 150.236], [150.556, 156.462],
	[156.782, 161.951], [162.271, 166.734], [167.054, 172.786], [173.106, 177.522], [177.842, 183.098],
	[183.418, 188.201], [188.521, 193.867],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const TOT_DUR = Math.round((T0[T0.length - 1][1] / SPD + 3.5) * 30) / 30;

const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414';
const SPURS_NAVY = '#132257';
const SPURS_INDIGO = '#4F6BED';
const SPURS_SKY = '#38BDF8';
const RED = '#C62828';
const GREEN = '#2E7D32';
const AMBER = '#D97706';
const GRAY = '#6B7280';
const CHELSEA_BLUE = '#034694';
const ARSENAL_RED = '#EF0107';
const CITY_SKY = '#1E6091';
const BRIGHTON_BLUE = '#0057B8';
const EVERTON_BLUE = '#003399';
const LEEDS_GOLD = '#D48806';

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

const SpursCrest: React.FC<{size?: number}> = ({size = 38}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<circle cx="50" cy="50" r="44" fill="#FFFFFF" stroke={SPURS_NAVY} strokeWidth="6" />
		<circle cx="50" cy="70" r="14" fill="none" stroke={SPURS_NAVY} strokeWidth="5" />
		<path d="M50 56 C46 46 42 36 47 26 C51 18 59 18 61 25 C63 31 56 36 55 44 L55 56 Z" fill={SPURS_NAVY} />
		<path d="M47 28 L37 22 L43 32 Z" fill={SPURS_NAVY} />
		<text x="50" y="75" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="13" fill={SPURS_NAVY}>TH</text>
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name: string; c: string; tc?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name, c, tc = '#f5f1e8', rot = -2.0, size = 20, crest = false}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 6, background: c, padding: `${size * 0.28}px ${size * 0.56}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.26)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 10}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,.14) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><SpursCrest size={size * 1.45} /></span>}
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string; op?: number}> = ({t, a, txt, y = 320, x = 0, w = W, size = 340, c = SPURS_INDIGO, op = 0.94}) => {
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
	const [w0, h0] = SIZE[sizeKey] ?? [540, 1200];
	const w = (w0 / h0) * h;
	const u = E(t, a, a + 0.55, Easing.out(Easing.back(1.25)));
	const dx = (from === 'left' ? -680 * (1 - u) : from === 'right' ? 680 * (1 - u) : 0) + Math.sin(t * 0.8 + x * 0.01) * 7;
	const dy = from === 'up' ? -220 * (1 - u) : from === 'none' ? 40 * (1 - E(t, a, a + 0.45)) : 0;
	const gx = h * 0.019, gy = h * 0.003;
	const breathe = (1 + 0.01 * Math.sin(t * 1.4 + x)) * (1 + Math.min(0.035, Math.max(0, t - a) * 0.005));
	const im = (gh: boolean) => (
		<Img src={staticFile(src)} style={{position: 'absolute', left: gh ? -gx : 0, top: gh ? gy : 0, width: w, height: h, filter: gh ? 'grayscale(1) brightness(.3)' : dim < 1 ? `grayscale(${1 - dim}) brightness(${0.86 + 0.14 * dim})` : undefined, opacity: gh ? 0.35 : 1}} />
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
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = SPURS_NAVY}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string; pct?: number}> = ({x, y, label, val, t, a, w = 940, vc = SPURS_NAVY, bar = SPURS_INDIGO, pct = 1}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -26}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 19, letterSpacing: 1.2, textTransform: 'uppercase', opacity: 0.88, maxWidth: w * 0.68}}>{label}</span>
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

const DashArrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = SPURS_INDIGO, w = 8}) => {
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

export const TOTVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = TOT_DUR;

	return (
		<AbsoluteFill style={{background: '#e9e9e7', overflow: 'hidden', fontVariantNumeric: 'lining-nums'}}>
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<defs>
					<filter id="rough">
						<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="11" result="n" />
						<feDisplacementMap in="SourceGraphic" in2="n" scale="9" />
					</filter>
				</defs>
			</svg>

			<Paper>
				{/* SCENE 0 (lines 0–5): HOOK — 271 shots / 19 goals = 7%, calendar 2026 #15, current #12, claim card */}
				<Scene t={t} start={s(0)} end={s(6)}>
					<ClubBadge x={70} y={84} t={t} a={s(0)} name="TOTTENHAM · 2026" c={SPURS_NAVY} crest size={22} />

					{t < s(2) && (
						<>
							<S x={70} y={205} t={t} a={s(0)} size={46}>
								<B c={RED}>271 cú sút</B> ở Ngoại hạng Anh — chỉ <B c={SPURS_NAVY}>19 bàn</B>!
							</S>
							<BigNum t={t} a={s(0) + 0.15} txt="7%" y={385} size={420} c={RED} />
							<Stamp x={90} y={830} t={t} a={s(0) + 0.35} text="19 / 271 CÚ SÚT" c={RED} rot={-5} size={28} />
							{t >= s(1) && (
								<Stat x={70} y={965} w={440} label="Tỷ lệ chuyển hóa · tệ nhất lịch sử" val="7,0%" t={t} a={s(1)} vc={RED} bar={RED} pct={0.28} />
							)}
							{t >= s(1) && (
								<div style={{position: 'absolute', left: 70, top: 1085, width: 440, fontFamily: MONO, fontSize: 18, color: '#444', opacity: E(t, s(1) + 0.2, s(1) + 0.6), zIndex: 4}}>
									THẤP THỨ 2 TOÀN GIẢI 2026/27 · NGUỒN: PREMIERLEAGUE.COM
								</div>
							)}
							<Circle x={785} y={1440} r={225} c={SPURS_INDIGO} t={t} a={s(0) + 0.1} />
							<Fig src="tot/tot_de_zerbi.png" sizeKey="tot_de_zerbi" x={785} y={1845} h={900} t={t} a={s(0) + 0.1} from="right" />
						</>
					)}

					{t >= s(2) && t < s(5) && (
						<>
							<S x={70} y={205} t={t} a={s(2)} size={45}>
								{t < s(4) ? <>Trên BXH năm <B c={SPURS_NAVY}>2026</B>, Spurs đứng thứ <B c={RED}>15</B> — bằng năm ngoái!</> : <>Sau vòng 18: hạng <B c={SPURS_NAVY}>12</B> · <B c={SPURS_INDIGO}>24 điểm</B> (6T–6H–6B)</>}
							</S>
							<BigNum t={t} a={s(2) + 0.1} txt={t >= s(4) ? '12' : '15'} y={345} size={380} c={SPURS_NAVY} op={0.2} />
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, zIndex: 4, fontFamily: MONO}}>
								{[
									['#1', 'ARSENAL', '37 trận · 81 điểm', '#1E293B', '#EF4444', false],
									['#6', 'MAN UNITED', '37 trận · 58 điểm', '#1E293B', '#DA291C', false],
									['#10', 'CHELSEA', '37 trận · 51 điểm', '#1E293B', '#034694', false],
									['#15', 'TOTTENHAM', '38 trận · 40 điểm', SPURS_NAVY, '#FFFFFF', true],
									['#16', 'FULHAM', '38 trận · 39 điểm', '#374151', '#E5E7EB', false],
									['#17', 'CRYSTAL PALACE', '38 trận · 32 điểm', '#374151', '#E5E7EB', false],
								].map(([rk, team, pts, bg, fc, hi], idx) => {
									const d = s(2) + 0.15 + idx * 0.12;
									const showWarn = t >= s(3) && (rk === '#16' || rk === '#17');
									return (
										<div key={String(rk)} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', marginBottom: 12, background: hi ? SPURS_NAVY : showWarn ? '#7F1D1D' : '#faf8f2', color: hi || showWarn ? '#FFFFFF' : INK, borderLeft: `10px solid ${hi ? SPURS_SKY : String(fc)}`, boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, d, d + 0.35), transform: `translateX(${(1 - E(t, d, d + 0.35)) * -30}px)`}}>
											<span style={{fontSize: 28, fontWeight: 700}}>{rk} · {team}</span>
											<span style={{fontSize: 23, fontWeight: 700, opacity: 0.92}}>{pts}</span>
										</div>
									);
								})}
							</div>
							{t >= s(3) && t < s(4) && (
								<Stamp x={170} y={1020} t={t} a={s(3) + 0.15} text="CHỈ HƠN FULHAM & PALACE" c={RED} rot={-3} size={27} />
							)}
							{t >= s(4) && (
								<div style={{position: 'absolute', left: 70, top: 965, width: 940, background: SPURS_NAVY, color: '#fff', padding: '18px 26px', borderLeft: `10px solid ${SPURS_SKY}`, boxShadow: '8px 10px 0 rgba(0,0,0,.22)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 5, opacity: E(t, s(4), s(4) + 0.35)}}>
									<span style={{fontFamily: MONO, fontSize: 22, fontWeight: 700}}>BXH 2026/27 (VÒNG 18)</span>
									<span style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 36, color: '#FBBF24'}}>#12 · 24đ (6T–6H–6B)</span>
								</div>
							)}
							<div style={{position: 'absolute', left: 70, top: 1125, width: 940, fontFamily: MONO, fontSize: 17, color: '#555', opacity: E(t, s(2) + 0.3, s(2) + 0.7), zIndex: 4}}>
								BXH NĂM 2026 (17 CLB TRỌN NĂM): AS.COM · MW18: NBC SPORTS / WIKIPEDIA
							</div>
							<Fig src="tot/tot_solanke.png" sizeKey="tot_solanke" x={540} y={1845} h={650} t={t} a={s(2) + 0.25} from="none" />
						</>
					)}

					{t >= s(5) && (
						<>
							<S x={70} y={205} t={t} a={s(5)} size={45} align="center">
								Câu tuyên bố bủa vây Bắc Luân Đôn:
							</S>
							<Clip x={70} y={365} w={940} t={t} a={s(5) + 0.12} src="CÂU HỎI LỚN · KHUNG #3" rot={-1.5} border={RED}>
								“Chi hơn 300 triệu bảng mà vẫn hạng 12 (hạng 15 cả năm) — <B c={RED}>Roberto De Zerbi đã thất bại</B>?”
							</Clip>
							<Stamp x={610} y={660} t={t} a={s(5) + 0.4} text="CÓ THẬT?" c={SPURS_NAVY} rot={6} size={30} />
							<Circle x={540} y={1380} r={275} c={SPURS_NAVY} t={t} a={s(5) + 0.1} />
							<Fig src="tot/tot_de_zerbi.png" sizeKey="tot_de_zerbi" x={540} y={1845} h={1010} t={t} a={s(5) + 0.1} from="none" />
						</>
					)}
					<Ground y={1845} t={t} a={s(0)} />
				</Scene>

				{/* SCENE 1 (lines 6–11): PHASE 1 — What De Zerbi inherited on 31/03/2026 */}
				<Scene t={t} start={s(6)} end={s(12)}>
					<ClubBadge x={70} y={84} t={t} a={s(6)} name="GIAI ĐOẠN 1 · 31/03/2026" c={RED} size={21} />

					{t < s(9) && (
						<>
							<S x={70} y={205} t={t} a={s(6)} size={44}>
								{t < s(8) ? <>Ngày <B c={RED}>31/03/2026</B>: De Zerbi thay Igor Tudor giữa đống tro tàn!</> : <>Chỉ kém kỷ lục buồn <B c={RED}>16 trận</B> mùa <B c={SPURS_NAVY}>1934–35</B> đúng 1 trận!</>}
							</S>
							<BigNum t={t} a={s(7)} txt="15" y={365} size={380} c={RED} />
							<div style={{position: 'absolute', left: 70, top: 765, width: 940, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: RED, letterSpacing: 2, opacity: E(t, s(7), s(7) + 0.4), zIndex: 4}}>
								TRẬN ĐẦU NĂM 2026 KHÔNG BIẾT THẮNG (DÀI THỨ 2 LỊCH SỬ CLB)
							</div>
							{t >= s(7) && (
								<div style={{position: 'absolute', left: 70, top: 830, width: 940, display: 'grid', gridTemplateColumns: 'repeat(15, 1fr)', gap: 8, zIndex: 4}}>
									{Array.from({length: 15}).map((_, i) => (
										<div key={i} style={{height: 44, background: i % 3 === 0 ? '#9CA3AF' : RED, opacity: E(t, s(7) + i * 0.06, s(7) + i * 0.06 + 0.25), border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 16, fontWeight: 700, color: '#fff'}}>
											{i % 3 === 0 ? 'H' : 'B'}
										</div>
									))}
								</div>
							)}
							{t >= s(8) && (
								<Stamp x={200} y={895} t={t} a={s(8)} text="KỶ LỤC CŨ: 16 TRẬN (1934–35)" c={SPURS_NAVY} rot={-2} size={24} />
							)}
							{t < s(8) && (
								<div style={{position: 'absolute', left: 70, top: 895, width: 940, textAlign: 'center', fontFamily: MONO, fontSize: 17, color: '#555', opacity: E(t, s(7) + 0.4, s(7) + 0.8), zIndex: 4}}>
									KỶ LỤC BUỒN CŨ: 16 TRẬN (MÙA 1934–35) · MINH HOẠ DẢI TRẬN
								</div>
							)}
							<Circle x={540} y={1420} r={240} c={SPURS_NAVY} t={t} a={s(6) + 0.15} />
							<Fig src="tot/tot_de_zerbi.png" sizeKey="tot_de_zerbi" x={540} y={1845} h={910} t={t} a={s(6) + 0.15} from="left" />
						</>
					)}

					{t >= s(9) && (
						<>
							<S x={70} y={205} t={t} a={s(9)} size={43}>
								{t < s(11) ? <>Ngày cuối <B c={GREEN}>24/05/2026</B>: <B c={SPURS_NAVY}>João Palhinha (43')</B> cứu Spurs khỏi rớt hạng!</> : <>Lần đầu sau <B c={RED}>111 năm</B>, Spurs hạng <B c={SPURS_NAVY}>17</B> hai mùa liền!</>}
							</S>
							<div style={{position: 'absolute', left: 70, top: 375, width: 940, display: 'flex', gap: 22, zIndex: 4}}>
								<div style={{flex: 1, background: SPURS_NAVY, color: '#fff', padding: '24px 20px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.22)', opacity: E(t, s(9), s(9) + 0.4)}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#BFDBFE'}}>TOTTENHAM 25/26</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 56, marginTop: 6}}>#17 · 41đ</div>
									<div style={{fontFamily: MONO, fontSize: 16, marginTop: 6}}>CHỈ 3 THẮNG SÂN NHÀ</div>
								</div>
								<div style={{flex: 1, background: '#7F1D1D', color: '#fff', padding: '24px 20px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.22)', opacity: E(t, s(9) + 0.15, s(9) + 0.5)}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#FECACA'}}>WEST HAM (RỚT HẠNG)</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 56, marginTop: 6}}>#18 · 39đ</div>
									<div style={{fontFamily: MONO, fontSize: 16, marginTop: 6}}>CÁCH ĐÚNG 2 ĐIỂM</div>
								</div>
							</div>
							{t >= s(10) && (
								<Stamp x={200} y={625} t={t} a={s(10)} text="THẮNG EVERTON 1–0 · PHÚT 43'" c={GREEN} rot={-3} size={27} />
							)}
							{t >= s(11) && (
								<Clip x={70} y={735} w={940} t={t} a={s(11)} src="LỊCH SỬ CLB · WIKIPEDIA" rot={1} border={RED}>
									Lần đầu sau <B c={RED}>111 năm</B> kết thúc hạng 17 hai mùa liền (24/25 & 25/26) — suýt rớt hạng lần đầu từ <B c={SPURS_NAVY}>1977</B>.
								</Clip>
							)}
							<Circle x={305} y={1440} r={210} c={SPURS_INDIGO} t={t} a={s(9) + 0.1} />
							<Fig src="tot/tot_de_zerbi.png" sizeKey="tot_de_zerbi" x={305} y={1845} h={840} t={t} a={s(9) + 0.1} from="left" />
							<Circle x={775} y={1440} r={200} c={EVERTON_BLUE} t={t} a={s(10)} />
							<Fig src="moy/moy_moyes.png" sizeKey="moy_moyes" x={775} y={1845} h={830} t={t} a={s(10)} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(6)} />
				</Scene>

				{/* SCENE 2 (lines 12–16): PHASE 2 — Summer 2026 £300M+ / ~£400M rebuild */}
				<Scene t={t} start={s(12)} end={s(17)}>
					<ClubBadge x={70} y={84} t={t} a={s(12)} name="HÈ 2026 · CUỘC ĐẠI TU" c={SPURS_NAVY} crest size={21} />

					{t < s(15) && (
						<>
							<S x={70} y={205} t={t} a={s(12)} size={44}>
								{t < s(13) ? <>Hè 2026 buộc phải là một cuộc <B c={SPURS_INDIGO}>đại tu</B> lịch sử!</> : <>Phá kỷ lục CLB <B c={RED}>2 lần trong 5 ngày</B> đầu tháng 7!</>}
							</S>
							<Stat x={70} y={370} label="SANDRO TONALI · TỪ NEWCASTLE" val="£92,5M–100M" t={t} a={s(13) + 0.25} vc={SPURS_NAVY} bar={SPURS_NAVY} pct={1.0} />
							<Stat x={70} y={505} label="MATEUS FERNANDES · TỪ WEST HAM" val="£85M" t={t} a={s(14)} vc={SPURS_INDIGO} bar={SPURS_INDIGO} pct={0.85} />
							<Stat x={70} y={640} label="SAVINHO · TỪ MAN CITY" val="£75M–85M" t={t} a={s(14) + 0.35} vc={CITY_SKY} bar={CITY_SKY} pct={0.85} />
							<Stat x={70} y={775} label="JAN PAUL VAN HECKE · TỪ BRIGHTON" val="£52M" t={t} a={s(14) + 0.6} vc={BRIGHTON_BLUE} bar={BRIGHTON_BLUE} pct={0.52} />
							<div style={{position: 'absolute', left: 70, top: 910, width: 940, fontFamily: MONO, fontSize: 17, color: '#555', opacity: E(t, s(13) + 0.4, s(13) + 0.8), zIndex: 4}}>
								NGUỒN: AP NEWS, IRISH EXAMINER / PA, INDEPENDENT (07–08/2026)
							</div>
							<Circle x={540} y={1440} r={240} c={SPURS_INDIGO} t={t} a={s(13)} />
							<Fig src="tot/tot_tonali.png" sizeKey="tot_tonali" x={540} y={1845} h={870} t={t} a={s(13)} from="none" />
						</>
					)}

					{t >= s(15) && (
						<>
							<S x={70} y={205} t={t} a={s(15)} size={43} align="center">
								{t < s(16) ? <>Bốn tân binh ngốn <B c={SPURS_NAVY}>£304,5 triệu</B> trả trước!</> : <>Cộng <B c={SPURS_INDIGO}>Omar Marmoush</B>: tổng cam kết gần <B c={RED}>£400M</B>!</>}
							</S>
							<BigNum t={t} a={s(15) + 0.08} txt={t >= s(16) ? '£400M' : '£304M'} y={360} size={270} c={t >= s(16) ? RED : SPURS_INDIGO} />
							<div style={{position: 'absolute', left: 70, top: 690, width: 940, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 20, color: '#444', opacity: E(t, s(15) + 0.3, s(15) + 0.6), zIndex: 4}}>
								{t >= s(16) ? 'KÈM PHỤ PHÍ & NGHĨA VỤ MUA ĐỨT MARMOUSH (~£60M, TFE TIMES)' : 'TONALI + FERNANDES + SAVINHO + VAN HECKE (TRẢ TRƯỚC)'}
							</div>
							<Circle x={315} y={1435} r={215} c={CITY_SKY} t={t} a={s(15) + 0.12} />
							<Fig src="tot/tot_savinho.png" sizeKey="tot_savinho" x={315} y={1845} h={910} t={t} a={s(15) + 0.12} from="left" />
							<Circle x={775} y={1435} r={215} c={SPURS_NAVY} t={t} a={s(16) + 0.05} />
							<Fig src="tot/tot_marmoush.png" sizeKey="tot_marmoush" x={775} y={1845} h={910} t={t} a={s(16) + 0.05} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(12)} />
				</Scene>

				{/* SCENE 3 (lines 17–26): PHASE 3 — Why the attack collapsed */}
				<Scene t={t} start={s(17)} end={s(27)}>
					<ClubBadge x={70} y={84} t={t} a={s(17)} name="HÀNG CÔNG TÊ LIỆT" c={RED} size={21} />

					{t < s(20) && (
						<>
							<S x={70} y={205} t={t} a={s(17)} size={43}>
								{t < s(18) ? <>Nghịch lý nổ ra: hàng công đắt giá <B c={RED}>đứng hình</B>!</> : <><B c={SPURS_NAVY}>Savinho</B> (áo 17): <B c={RED}>0 bàn · 0 kiến tạo</B> tại Ngoại hạng Anh!</>}
							</S>
							<div style={{position: 'absolute', left: 70, top: 375, width: 940, display: 'flex', gap: 22, zIndex: 4}}>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${RED}`, padding: '22px 18px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: E(t, s(18), s(18) + 0.35)}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#666'}}>BÀN THẮNG PL</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 78, color: RED}}>0</div>
								</div>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${RED}`, padding: '22px 18px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: E(t, s(18) + 0.12, s(18) + 0.45)}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#666'}}>KIẾN TẠO PL</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 78, color: RED}}>0</div>
								</div>
								<div style={{flex: 1, background: SPURS_NAVY, borderTop: `10px solid ${AMBER}`, padding: '22px 18px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: E(t, s(18) + 0.24, s(18) + 0.55)}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#CBD5E1'}}>PHÍ CHUYỂN NHƯỢNG</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 56, color: '#FBBF24', marginTop: 12}}>£75M+</div>
								</div>
							</div>
							{t >= s(19) && (
								<Clip x={70} y={625} w={940} t={t} a={s(19)} src="NHẬN ĐỊNH BÁO HÀ LAN · QUA DONGQIUDI (31/12)" rot={-1} border={RED}>
									Ruben Winkels & Lars Teunissen: “Savinho sang Tottenham là <B c={RED}>bản hợp đồng tệ nhất năm 2026</B>.”
								</Clip>
							)}
							<Stamp x={620} y={890} t={t} a={s(18) + 0.4} text="TÁI PHÁT CHẤN THƯƠNG" c={RED} rot={5} size={23} />
							<Circle x={540} y={1425} r={245} c={CITY_SKY} t={t} a={s(17) + 0.1} />
							<Fig src="tot/tot_savinho.png" sizeKey="tot_savinho" x={540} y={1845} h={910} t={t} a={s(17) + 0.1} from="none" />
						</>
					)}

					{t >= s(20) && t < s(23) && (
						<>
							<S x={70} y={205} t={t} a={s(20)} size={43}>
								<B c={SPURS_NAVY}>Dominic Solanke</B>: chỉ <B c={RED}>5 bàn / 32 trận</B> PL cả năm 2026!
							</S>
							<Stat x={70} y={375} label="SOLANKE · PL NĂM 2026" val="5 / 32 trận" t={t} a={s(20) + 0.1} vc={RED} bar={RED} pct={0.22} />
							{t >= s(21) && (
								<div style={{position: 'absolute', left: 70, top: 495, width: 940, display: 'flex', gap: 20, zIndex: 4, opacity: E(t, s(21), s(21) + 0.35)}}>
									<div style={{flex: 1, background: '#faf8f2', borderLeft: `8px solid ${GRAY}`, padding: '14px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
										<span style={{fontFamily: MONO, fontSize: 18, color: '#555'}}>MÙA 2025/26</span>
										<span style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 34, color: RED}}>3 bàn</span>
									</div>
									<div style={{flex: 1, background: '#faf8f2', borderLeft: `8px solid ${RED}`, padding: '14px 20px', boxShadow: '6px 8px 0 rgba(0,0,0,.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
										<span style={{fontFamily: MONO, fontSize: 18, color: '#555'}}>MÙA 2026/27</span>
										<span style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 34, color: RED}}>2 bàn</span>
									</div>
								</div>
							)}
							{t >= s(22) && (
								<Clip x={70} y={605} w={940} t={t} a={s(22)} src="PREMIERLEAGUE.COM · 31/12/2026" rot={1} border={SPURS_NAVY}>
									<div style={{fontSize: 34, marginBottom: 10}}>
										Tam tấu <B c={SPURS_NAVY}>Solanke · Mathys Tel · Kudus</B>
									</div>
									<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, marginTop: 12}}>
										<span style={{fontSize: 30, color: '#444'}}>30 LẦN ĐÁ CHÍNH</span>
										<span style={{fontSize: 36, color: RED}}>→ 4 BÀN PL</span>
									</div>
								</Clip>
							)}
							<Stamp x={100} y={845} t={t} a={s(22) + 0.35} text="0,13 BÀN / LẦN ĐÁ CHÍNH" c={RED} rot={-4} size={26} />
							<Circle x={540} y={1425} r={245} c={SPURS_NAVY} t={t} a={s(20) + 0.1} />
							<Fig src="tot/tot_solanke.png" sizeKey="tot_solanke" x={540} y={1845} h={910} t={t} a={s(20) + 0.1} from="none" />
						</>
					)}

					{t >= s(23) && (
						<>
							<S x={70} y={205} t={t} a={s(23)} size={42}>
								{t < s(25) ? <><B c={SPURS_NAVY}>Marmoush</B> mở tỷ số phút 4, rồi sút hỏng trước <B c={BRIGHTON_BLUE}>Brighton</B>!</> : t < s(26) ? <>Trớ trêu: <B c={SPURS_INDIGO}>12 / 12 bàn PL</B> đều đến trên <B c={GREEN}>sân nhà</B>!</> : <>Nhìn qua, ai cũng gật đầu: <B c={RED}>De Zerbi thất bại?</B></>}
							</S>
							<div style={{position: 'absolute', left: 70, top: 375, width: 940, background: '#0E2E24', border: `6px solid ${INK}`, padding: '26px 28px', boxShadow: '10px 12px 0 rgba(0,0,0,.22)', zIndex: 4, opacity: E(t, s(23), s(23) + 0.4)}}>
								<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, color: '#fff', fontSize: 22}}>
									<span>TOTTENHAM 1–1 BRIGHTON</span>
									<span style={{color: '#FBBF24'}}>29/12/2026</span>
								</div>
								<svg viewBox="0 0 800 180" style={{width: '100%', height: 150, marginTop: 14}}>
									<rect x="140" y="30" width="520" height="140" fill="none" stroke="#FFFFFF" strokeWidth="10" />
									<line x1="80" y1="170" x2="720" y2="170" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
									<circle cx="230" cy="115" r="18" fill="#22C55E" opacity={E(t, s(24), s(24) + 0.35)} />
									<text x="230" y="156" textAnchor="middle" fill="#22C55E" fontFamily={MONO} fontSize="22" fontWeight="700">4' VÀO</text>
									<circle cx="480" cy="30" r="20" fill={RED} opacity={E(t, s(24) + 0.5, s(24) + 0.85)} />
									<text x="480" y="88" textAnchor="middle" fill="#FCA5A5" fontFamily={MONO} fontSize="22" fontWeight="700">H2 TRÚNG XÀ!</text>
								</svg>
								<div style={{fontFamily: MONO, fontSize: 18, color: '#CBD5E1', textAlign: 'center', marginTop: 6}}>
									10 BÀN CHO MAN CITY + 2 BÀN CHO SPURS · 0 BÀN SÂN KHÁCH
								</div>
							</div>
							{t >= s(25) && t < s(26) && (
								<Stamp x={155} y={715} t={t} a={s(25)} text="12/12 BÀN PL ĐỀU SÂN NHÀ!" c={SPURS_INDIGO} rot={-3} size={28} />
							)}
							{t >= s(26) && (
								<Stamp x={250} y={715} t={t} a={s(26)} text="KẾT LUẬN VỘI VÀNG?" c={RED} rot={-5} size={32} />
							)}
							<Circle x={310} y={1440} r={210} c={SPURS_INDIGO} t={t} a={s(23) + 0.1} />
							<Fig src="tot/tot_marmoush.png" sizeKey="tot_marmoush" x={310} y={1845} h={840} t={t} a={s(23) + 0.1} from="left" />
							<Circle x={775} y={1440} r={200} c={BRIGHTON_BLUE} t={t} a={s(23) + 0.2} />
							<Fig src="bha/bha_hurzeler.png" sizeKey="bha_hurzeler" x={775} y={1845} h={830} t={t} a={s(23) + 0.2} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(17)} />
				</Scene>

				{/* SCENE 4 (lines 27–32): THE REBUTTAL TWIST (~2/3) — Defense #4 + xG 25.02 */}
				<Scene t={t} start={s(27)} end={s(33)}>
					<ClubBadge x={70} y={84} t={t} a={s(27)} name="BÁC BỎ · MẶT SAU BẢNG TỶ SỐ" c={GREEN} size={21} />

					{t < s(31) && (
						<>
							<S x={70} y={205} t={t} a={s(27)} size={44}>
								{t < s(28) ? <>Lật mặt sau bảng tỷ số — <B c={GREEN}>sự thật ngược hẳn</B>!</> : <>Mới thủng <B c={GREEN}>18 bàn / 18 vòng</B> — tốt thứ <B c={SPURS_NAVY}>4</B> toàn giải!</>}
							</S>
							{t < s(28) && <BigNum t={t} a={s(27) + 0.12} txt="LẬT!" y={420} size={300} c={GREEN} />}
							{t >= s(28) && (
								<>
									<Stat x={70} y={370} label="BRIGHTON (TỐT NHẤT GIẢI)" val="12 bàn thua" t={t} a={s(29)} vc={BRIGHTON_BLUE} bar={BRIGHTON_BLUE} pct={0.67} />
									<Stat x={70} y={495} label="LEEDS UNITED (HẠNG 2 THỦ)" val="14 bàn thua" t={t} a={s(29) + 0.15} vc={LEEDS_GOLD} bar={LEEDS_GOLD} pct={0.78} />
									<Stat x={70} y={620} label="ARSENAL (ĐẦU BẢNG)" val="16 bàn thua" t={t} a={s(29) + 0.3} vc={ARSENAL_RED} bar={ARSENAL_RED} pct={0.89} />
									<Stat x={70} y={745} label="TOTTENHAM (TỐT THỨ 4 GIẢI!)" val="18 bàn thua" t={t} a={s(28)} vc={GREEN} bar={GREEN} pct={1.0} />
								</>
							)}
							{t >= s(30) && (
								<Stamp x={115} y={890} t={t} a={s(30)} text="THUA 2/14 SÂN NHÀ · 2–0 CHELSEA!" c={CHELSEA_BLUE} rot={-3} size={26} />
							)}
							<Circle x={540} y={1425} r={245} c={GREEN} t={t} a={s(27) + 0.12} />
							<Fig src="tot/tot_de_zerbi.png" sizeKey="tot_de_zerbi" x={540} y={1845} h={910} t={t} a={s(27) + 0.12} from="none" />
						</>
					)}

					{t >= s(31) && (
						<>
							<S x={70} y={205} t={t} a={s(31)} size={42}>
								{t < s(32) ? <>Hòa <B c={ARSENAL_RED}>Arsenal 1–1</B>: Spurs còn <B c={SPURS_NAVY}>dứt điểm nhiều hơn</B>!</> : <>Bàn thắng kỳ vọng <B c={SPURS_INDIGO}>25,02 xG</B> — kém thực tế <B c={RED}>6 bàn</B>!</>}
							</S>
							<Stat x={70} y={375} label="BÀN THẮNG KỲ VỌNG (xG · 18 VÒNG)" val="25,02" t={t} a={s(32)} vc={SPURS_INDIGO} bar={SPURS_INDIGO} pct={1.0} />
							<Stat x={70} y={505} label="BÀN THẮNG THỰC TẾ (CHÊNH −6,02)" val="19 bàn" t={t} a={s(32) + 0.15} vc={RED} bar={RED} pct={0.76} />
							{t < s(32) && (
								<Stamp x={205} y={655} t={t} a={s(31) + 0.15} text="DERBY 1–1 · HƠN CÚ SÚT" c={ARSENAL_RED} rot={-4} size={27} />
							)}
							{t >= s(32) && (
								<div style={{position: 'absolute', left: 70, top: 655, width: 940, background: '#faf8f2', padding: '18px 24px', borderLeft: `10px solid ${GREEN}`, fontFamily: MONO, fontSize: 22, color: INK, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: E(t, s(32) + 0.2, s(32) + 0.5), zIndex: 4}}>
									NGUỒN: PREMIERLEAGUE.COM / OPTA (31/12/2026) · VẪN TẠO ĐỦ CƠ HỘI!
								</div>
							)}
							<DashArrow d="M 320 645 Q 490 790 610 920" t={t} a={s(32) + 0.3} c={GREEN} />
							<Circle x={315} y={1425} r={220} c={SPURS_NAVY} t={t} a={s(31) + 0.1} />
							<Fig src="tot/tot_de_zerbi.png" sizeKey="tot_de_zerbi" x={315} y={1845} h={865} t={t} a={s(31) + 0.1} from="left" />
							<Circle x={775} y={1425} r={210} c={ARSENAL_RED} t={t} a={s(31) + 0.2} />
							<Fig src="ars/ars_saka.png" sizeKey="ars_saka" x={775} y={1845} h={735} t={t} a={s(31) + 0.2} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(27)} />
				</Scene>

				{/* SCENE 5 (lines 33–36): OPTA xPTS #6 + TABLE GAP + CHANNEL VERDICT + POLL */}
				<Scene t={t} start={s(33)} end={D - 2.6}>
					<ClubBadge x={70} y={84} t={t} a={s(33)} name="NHẬN ĐỊNH 90+" c={SPURS_NAVY} crest size={21} />

					{t < s(35) && (
						<>
							<S x={70} y={205} t={t} a={s(33)} size={44} align="center">
								{t < s(34) ? <>Bảng điểm kỳ vọng <B c={GREEN}>Opta xPts</B>: Spurs hạng <B c={SPURS_INDIGO}>#6</B>!</> : <>Kém Arsenal <B c={RED}>17 điểm</B> — nhưng xa nhóm rớt hạng <B c={GREEN}>11 điểm</B>!</>}
							</S>
							<BigNum t={t} a={s(33) + 0.08} txt="#6" y={345} size={370} c={GREEN} />
							<div style={{position: 'absolute', left: 70, top: 735, width: 940, display: 'flex', gap: 22, zIndex: 4}}>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `8px solid ${GRAY}`, padding: '18px 14px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.18)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#666'}}>BXH THỰC TẾ</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 52, color: GRAY}}>#12</div>
								</div>
								<div style={{flex: 1, background: SPURS_NAVY, borderTop: `8px solid ${GREEN}`, padding: '18px 14px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.18)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#BFDBFE'}}>OPTA xPTS</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 52, color: '#4ADE80'}}>#6 (−1đ C1)</div>
								</div>
							</div>
							{t >= s(34) && (
								<div style={{position: 'absolute', left: 70, top: 890, width: 940, display: 'flex', gap: 22, zIndex: 5, opacity: E(t, s(34), s(34) + 0.35)}}>
									<div style={{flex: 1, background: '#7F1D1D', color: '#fff', padding: '14px 18px', textAlign: 'center', fontFamily: MONO, fontSize: 20, fontWeight: 700}}>
										KÉM ARSENAL (#1 · 41đ): −17đ
									</div>
									<div style={{flex: 1, background: GREEN, color: '#fff', padding: '14px 18px', textAlign: 'center', fontFamily: MONO, fontSize: 20, fontWeight: 700}}>
										HƠN RỚT HẠNG (13đ): +11đ
									</div>
								</div>
							)}
							<Circle x={540} y={1450} r={220} c={SPURS_INDIGO} t={t} a={s(33) + 0.12} />
							<Fig src="tot/tot_tonali.png" sizeKey="tot_tonali" x={540} y={1845} h={820} t={t} a={s(33) + 0.12} from="none" />
						</>
					)}

					{t >= s(35) && t < s(36) && (
						<>
							<S x={70} y={205} t={t} a={s(35)} size={42} align="center">
								Hệ thống phòng ngự <B c={GREEN}>ổn</B> — cái thiếu duy nhất là <B c={RED}>thước ngắm</B>!
							</S>
							<div style={{position: 'absolute', left: 70, top: 390, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18, zIndex: 4, opacity: E(t, s(35) + 0.1, s(35) + 0.45)}}>
								{[
									['THỦNG LƯỚI', '18 (#4)', GREEN],
									['CHUYỂN HÓA', '7% (TỆ)', RED],
									['OPTA xPTS', '#6', SPURS_INDIGO],
								].map(([k, v, c]) => (
									<div key={k} style={{background: '#faf8f2', borderTop: `8px solid ${c}`, padding: '18px 14px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.2)'}}>
										<div style={{fontFamily: MONO, fontSize: 16, color: '#666'}}>{k}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, color: c, marginTop: 4}}>{v}</div>
									</div>
								))}
							</div>
							<Circle x={315} y={1425} r={220} c={SPURS_INDIGO} t={t} a={s(35) + 0.12} />
							<Fig src="tot/tot_de_zerbi.png" sizeKey="tot_de_zerbi" x={315} y={1845} h={910} t={t} a={s(35) + 0.12} from="left" />
							<Circle x={775} y={1425} r={215} c={SPURS_NAVY} t={t} a={s(35) + 0.2} />
							<Fig src="tot/tot_tonali.png" sizeKey="tot_tonali" x={775} y={1845} h={880} t={t} a={s(35) + 0.2} from="right" />
						</>
					)}

					{t >= s(36) && (
						<>
							<S x={70} y={205} t={t} a={s(36)} size={43} align="center">
								Cuối tuần gặp <B c={CITY_SKY}>Man City</B> (vắng Marmoush) — lỗi tại ai?
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, display: 'flex', gap: 24, zIndex: 4}}>
								<div style={{flex: 1, background: SPURS_NAVY, color: '#fff', padding: '24px 18px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.24)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#BFDBFE'}}>LỰA CHỌN A</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, marginTop: 6}}>Lỗi De Zerbi</div>
								</div>
								<div style={{flex: 1, background: RED, color: '#fff', padding: '24px 18px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.24)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#FECACA'}}>LỰA CHỌN B</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, marginTop: 6}}>Lỗi tiền đạo</div>
								</div>
							</div>
							<div style={{position: 'absolute', left: 70, top: 640, width: 940, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, zIndex: 4}}>
								03/01/2027 · ETIHAD · MAN CITY VS TOTTENHAM
							</div>
							<Circle x={315} y={1425} r={220} c={SPURS_INDIGO} t={t} a={s(36) + 0.1} />
							<Fig src="tot/tot_de_zerbi.png" sizeKey="tot_de_zerbi" x={315} y={1845} h={910} t={t} a={s(36) + 0.1} from="left" />
							<Circle x={785} y={1425} r={215} c={CITY_SKY} t={t} a={s(36) + 0.18} />
							<Fig src="mci/mci_haaland.png" sizeKey="mci_haaland" x={785} y={1845} h={880} t={t} a={s(36) + 0.18} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(33)} />
				</Scene>
			</Paper>

			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 14, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: PremierLeague.com, Opta, AP News, AS.com, Guardian, Wikipedia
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
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: SPURS_NAVY}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice (Natural 1.15x, PLAYBACK = 1.0) */}
			<Audio src={staticFile('tot/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
