import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './yml_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 3: Lamine Yamal 250 triệu euro (9:16 · ~175.7s)
// Khung #5 "Nghịch lý con số" (Lóng) + BigNum (250M, x10, 30, 168)
const PLAYBACK = 1.20;
const SPD = 1.15 * PLAYBACK; // 1.38x vs raw T0 -> ~172.4s voice + 3.3s outro = 175.7s (<= 180s Shorts!)
const T0: [number, number][] = [
	[0.0, 3.333], [3.653, 9.794], [10.114, 14.429], [14.749, 20.736], [21.056, 29.363],
	[29.683, 32.292], [32.612, 36.846], [37.166, 40.473], [40.793, 45.817], [46.137, 51.685],
	[52.005, 55.342], [55.662, 61.519], [61.839, 68.704], [69.024, 74.442], [74.762, 80.581],
	[80.901, 85.6], [85.92, 91.611], [91.931, 98.285], [98.605, 102.098], [102.418, 107.717],
	[108.037, 112.881], [113.201, 118.165], [118.485, 122.51], [122.83, 127.046], [127.366, 131.768],
	[132.088, 137.375], [137.695, 143.288], [143.608, 145.951], [146.27, 149.997], [150.317, 154.096],
	[154.416, 159.7], [160.02, 165.38], [165.7, 171.246], [171.566, 176.297], [176.617, 181.669],
	[181.989, 188.059], [188.379, 194.193], [194.513, 199.619], [199.939, 205.178], [205.498, 209.84],
	[210.16, 216.386], [216.706, 221.779], [222.099, 226.54], [226.86, 231.807], [232.127, 237.888],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const YML_DUR = Math.round((237.888 / SPD + 3.3) * 30) / 30; // ~175.7s
const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414', GARNET = '#A50044', BARCA_BLUE = '#004D98', RED = '#C62828', GOLD = '#D97706', GREEN = '#2E7D32';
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

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name?: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, name = 'FC BARCELONA', c = GARNET, rot = -3, size = 34}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 4, background: c, padding: `${size * 0.24}px ${size * 0.52}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.28)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 12}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.25) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; size?: number; c?: string}> = ({t, a, txt, y = 410, size = 390, c = GARNET}) => {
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
		<Img src={staticFile(`yml/${n}.png`)} style={{position: 'absolute', left: gh ? -gx : 0, top: gh ? gy : 0, width: w, height: h, filter: gh ? 'grayscale(1) brightness(.3)' : undefined, opacity: gh ? 0.35 : 1}} />
	);
	return (
		<div style={{position: 'absolute', left: x - w / 2 + dx, top: y - h + dy, width: w, height: h, zIndex: 2, transformOrigin: '50% 100%', transform: `scale(${breathe})`, opacity: Math.min(1, u * 1.4)}}>
			{ghost && im(true)}
			{im(false)}
		</div>
	);
};

const S: React.FC<{x: number; y: number; t: number; a: number; size?: number; c?: string; w?: number; children: React.ReactNode}> = ({x, y, t, a, size = 56, c = INK, w = 940, children}) => {
	const u = E(t, a, a + 0.42);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: SERIF, fontSize: size, color: c, lineHeight: 1.18, opacity: Math.min(1, u * 2), clipPath: `inset(-20% ${(1 - u) * 100}% -20% 0)`, transform: `translateX(${(1 - u) * -32}px)`, zIndex: 4}}>
			{children}
		</div>
	);
};
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = GARNET}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;
const Src: React.FC<{x: number; y: number; t: number; a: number; children: React.ReactNode}> = ({x, y, t, a, children}) => (
	<div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: '#666', textTransform: 'uppercase', opacity: E(t, a, a + 0.4), zIndex: 4}}>{children}</div>
);

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string}> = ({x, y, label, val, t, a, w = 920, vc = GARNET}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -28}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 26, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.85}}>{label}</span>
				<span style={{fontSize: 60, fontWeight: 700, color: vc}}>{val}</span>
			</div>
			<div style={{height: 4, background: GREEN, width: `${E(t, a + 0.15, a + 0.7) * 100}%`, marginTop: 8}} />
		</div>
	);
};

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number}> = ({x, y, t, a, text, c = RED, rot = -6}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.25, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${lerp(1.45, 1, u)})`, opacity: u, border: `6px solid ${c}`, color: c, fontFamily: MONO, fontWeight: 700, fontSize: 32, padding: '6px 18px', letterSpacing: 3, zIndex: 5, background: 'rgba(233,233,231,.88)'}}>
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

const Scene: React.FC<{t: number; start: number; end: number; children: React.ReactNode}> = ({t, start, end, children}) => {
	if (t < start - 0.35 || t > end + 0.35) return null;
	const enter = E(t, start - 0.3, start + 0.08, Easing.out(Easing.cubic));
	const exit = E(t, end - 0.08, end + 0.3, Easing.in(Easing.cubic));
	const dx = (1 - enter) * 140 - exit * 140;
	const op = Math.min(1, enter * 1.4) * (1 - exit);
	return <AbsoluteFill style={{transform: `translateX(${dx}px)`, opacity: op}}>{children}</AbsoluteFill>;
};

export const YMLVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = YML_DUR;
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
				{/* SCENE 1 (lines 0-4): Hook 250M euro + Yamal cutout */}
				<Scene t={t} start={0} end={s(5)}>
					<ClubBadge x={70} y={96} t={t} a={0.05} name="FC BARCELONA" c={GARNET} />
					<Stamp x={520} y={102} t={t} a={r(0, 0.45)} text="KỶ LỤC LỊCH SỬ" c={BARCA_BLUE} rot={-5} />
					<S x={70} y={230} t={t} a={0.12} size={56}>
						<B>250 triệu euro</B> (~7.000 tỷ đồng) · cầu thủ đầu tiên trong lịch sử ở tuổi 19
					</S>
					<BigNum t={t} a={0.08} txt="250M" y={420} size={360} c={GARNET} />
					<Circle x={540} y={1310} r={320} c={BARCA_BLUE} t={t} a={0.18} />
					<Fig n="yml_yamal" x={540} y={1830} h={1080} t={t} a={0.15} from="up" />
					<Ground y={1830} t={t} a={0.15} />
					<Clip x={70} y={830} w={940} t={t} a={s(3) + 0.1} src="TRANSFERMARKT · 15/12/2026">
						Vượt <B c={BARCA_BLUE}>Haaland 220M</B>, <B>Mbappé 200M</B> · bỏ xa đỉnh <B c={GOLD}>Messi 180M</B> & Ronaldo 120M
					</Clip>
				</Scene>

				{/* SCENE 2 (lines 5-9): Tốc độ x10 trong 3 năm & So sánh Haaland/Mbappe */}
				<Scene t={t} start={s(5)} end={s(10)}>
					<Src x={70} y={115} t={t} a={s(5) + 0.05}>KHUNG PHÂN TÍCH · NGHỊCH LÝ CON SỐ</Src>
					<S x={70} y={175} t={t} a={s(5) + 0.1} size={56}>
						Từ <B c={BARCA_BLUE}>25 triệu</B> (8/2023) lên <B>250 triệu</B> (12/2026) — tăng gấp 10 lần sau 3 năm
					</S>
					<div style={{position: 'absolute', left: 70, top: 410, width: 940, zIndex: 4}}>
						{[
							{n: 'LAMINE YAMAL (19T · BARCA)', v: 250, c: GARNET},
							{n: 'ERLING HAALAND (MAN CITY)', v: 220, c: BARCA_BLUE},
							{n: 'KYLIAN MBAPPÉ (REAL MADRID)', v: 200, c: '#555'},
							{n: 'LIONEL MESSI (ĐỈNH 2018)', v: 180, c: GOLD},
						].map((row, k) => {
							const a0 = s(6) + k * 0.25;
							const u = E(t, a0, a0 + 0.55);
							return (
								<div key={k} style={{marginBottom: 28, opacity: Math.min(1, u * 2)}}>
									<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 25, fontWeight: 700, color: row.c}}>
										<span>{row.n}</span><span>€{row.v}M</span>
									</div>
									<div style={{height: 28, marginTop: 6, background: 'rgba(0,0,0,.08)'}}>
										<div style={{height: '100%', width: `${(row.v / 260) * 100 * u}%`, background: row.c}} />
									</div>
								</div>
							);
						})}
					</div>
					<Circle x={290} y={1420} r={220} c={BARCA_BLUE} t={t} a={s(7) + 0.1} />
					<Fig n="yml_haaland" x={290} y={1840} h={860} t={t} a={s(7) + 0.1} from="left" />
					<Circle x={790} y={1420} r={220} c={INK} t={t} a={s(7) + 0.25} />
					<Fig n="yml_mbappe" x={790} y={1840} h={860} t={t} a={s(7) + 0.25} from="right" />
					<Ground y={1840} t={t} a={s(7) + 0.1} />
				</Scene>

				{/* SCENE 3 (lines 10-15): Trụ cột 1 — Bộ sưu tập danh hiệu ở tuổi 19 */}
				<Scene t={t} start={s(10)} end={s(16)}>
					<Src x={70} y={115} t={t} a={s(10) + 0.05}>TRỤ CỘT 01 / 03 · DANH HIỆU PHI LÝ Ở TUỔI 19</Src>
					<S x={70} y={175} t={t} a={s(10) + 0.1} size={56}>
						Trẻ nhất lịch sử vô địch cả <B>Euro 2024</B> lẫn <B c={GOLD}>World Cup 2026</B>
					</S>
					<div style={{position: 'absolute', left: 70, top: 390, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, zIndex: 4}}>
						{[
							{yr: '2024 · 17 TUỔI', tt: 'VÔ ĐỊCH EURO', sub: 'Cầu thủ trẻ xuất sắc nhất', c: GARNET},
							{yr: '2026 · 19T 6 NGÀY', tt: 'WORLD CUP 2026', sub: 'Thắng Argentina 1–0 CK', c: GOLD},
							{yr: 'BARCELONA', tt: 'CÚ ĂN BA QUỐC NỘI', sub: 'Dưới tay Hansi Flick', c: BARCA_BLUE},
							{yr: '2024 · 2025 · 2026', tt: '3 CÚP KOPA LIÊN TIẾP', sub: 'Kỷ lục chưa từng có', c: GREEN},
						].map((card, k) => {
							const a0 = s(11) + k * 0.45;
							const u = E(t, a0, a0 + 0.45);
							return (
								<div key={k} style={{background: '#faf8f2', borderTop: `8px solid ${card.c}`, padding: '20px 22px', boxShadow: '8px 10px 0 rgba(0,0,0,.16)', opacity: u, transform: `translateY(${(1 - u) * 24}px)`}}>
									<div style={{fontFamily: MONO, fontSize: 20, color: card.c, fontWeight: 700, letterSpacing: 2}}>{card.yr}</div>
									<div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: INK, marginTop: 6}}>{card.tt}</div>
									<div style={{fontFamily: SERIF, fontSize: 26, color: '#444', marginTop: 6}}>{card.sub}</div>
								</div>
							);
						})}
					</div>
					<Circle x={540} y={1380} r={280} c={GARNET} t={t} a={s(14) + 0.1} />
					<Fig n="yml_flick" x={540} y={1840} h={920} t={t} a={s(14) + 0.1} from="right" />
					<Ground y={1840} t={t} a={s(14) + 0.1} />
				</Scene>

				{/* SCENE 4 (lines 16-21): Trụ cột 2 — Hiệu suất quái vật 2026/27 */}
				<Scene t={t} start={s(16)} end={s(22)}>
					<Src x={70} y={115} t={t} a={s(16) + 0.05}>TRỤ CỘT 02 / 03 · THỐNG KÊ MÙA 2026/27</Src>
					<S x={70} y={175} t={t} a={s(16) + 0.1} size={56}>
						<B>15 bàn + 15 kiến tạo</B> chỉ sau 19 trận — đẳng cấp quái vật
					</S>
					<BigNum t={t} a={s(17) + 0.05} txt="30" y={390} size={420} c={GARNET} />
					<Stat x={70} y={820} label="GÓP DẤU GIÀY / TRẬN (19 TRẬN)" val="1,58" t={t} a={s(18) + 0.1} vc={GARNET} />
					<Stat x={70} y={1000} label="RÊ BÓNG THÀNH CÔNG (#1 CHÂU ÂU)" val="63 LẦN" t={t} a={s(19) + 0.1} vc={BARCA_BLUE} />
					<Stamp x={480} y={1190} t={t} a={s(20) + 0.15} text="ĐỘI TRƯỞNG TRẺ NHẤT" c={GOLD} rot={-4} />
					<Circle x={540} y={1430} r={260} c={BARCA_BLUE} t={t} a={s(17) + 0.15} />
					<Fig n="yml_yamal" x={540} y={1850} h={840} t={t} a={s(17) + 0.15} from="left" />
					<Ground y={1850} t={t} a={s(17) + 0.15} />
				</Scene>

				{/* SCENE 5 (lines 22-27): Trụ cột 3 — Công thức Transfermarkt & Hợp đồng 2031 */}
				<Scene t={t} start={s(22)} end={s(28)}>
					<Src x={70} y={115} t={t} a={s(22) + 0.05}>TRỤ CỘT 03 / 03 · CÔNG THỨC TRANSFERMARKT</Src>
					<S x={70} y={175} t={t} a={s(22) + 0.1} size={56}>
						Tuổi <B>19</B> + Hợp đồng tới <B c={BARCA_BLUE}>2031</B> + Chiếc áo số <B c={GOLD}>10</B>
					</S>
					<Stat x={70} y={420} label="TUỔI TÁC (CÒN 12+ NĂM ĐỈNH CAO)" val="19 TUỔI" t={t} a={s(24) + 0.1} vc={GARNET} />
					<Stat x={70} y={620} label="HỢP ĐỒNG TẠI BARCELONA" val="ĐẾN 2031" t={t} a={s(25) + 0.1} vc={BARCA_BLUE} />
					<Clip x={70} y={850} w={940} t={t} a={s(26) + 0.1} src="THE ATHLETIC · TRANSFERMARKT">
						Trói chân dài hạn + thương hiệu <B>số 10 & nhà vô địch World Cup</B> tạo nên mức giá chưa từng có.
					</Clip>
					<Circle x={540} y={1420} r={260} c={GARNET} t={t} a={s(23) + 0.15} />
					<Fig n="yml_flick" x={540} y={1840} h={860} t={t} a={s(23) + 0.15} from="up" />
					<Ground y={1840} t={t} a={s(23) + 0.15} />
				</Scene>

				{/* SCENE 6 (lines 28-33): CÚ LẬT 2/3 — Nghịch lý #1 & Bài học Vinicius */}
				<Scene t={t} start={s(28)} end={s(34)}>
					<Stamp x={70} y={108} t={t} a={s(28) + 0.05} text="NGHỊCH LÝ SỐ 1" c={RED} rot={-4} />
					<S x={70} y={240} t={t} a={s(29) + 0.05} size={56}>
						250 triệu <B c={RED}>không phải giá bán</B> — và giá trên giấy có thể rơi cực sốc
					</S>
					<div style={{position: 'absolute', left: 70, top: 510, width: 940, zIndex: 4}}>
						{[
							{lbl: 'VINICIUS JR (ĐỈNH 2024–2025)', val: '€200M', pct: 100, c: '#777'},
							{lbl: 'VINICIUS JR (THÁNG 12/2026)', val: '€110M', pct: 55, c: RED},
						].map((row, k) => {
							const a0 = s(32) + k * 0.35;
							const u = E(t, a0, a0 + 0.55);
							return (
								<div key={k} style={{marginBottom: 34, opacity: Math.min(1, u * 2)}}>
									<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: row.c}}>
										<span>{row.lbl}</span><span>{row.val}</span>
									</div>
									<div style={{height: 36, marginTop: 8, background: 'rgba(0,0,0,.08)'}}>
										<div style={{height: '100%', width: `${row.pct * u}%`, background: row.c}} />
									</div>
								</div>
							);
						})}
					</div>
					<BigNum t={t} a={s(33) + 0.05} txt="-90M" y={870} size={340} c={RED} />
					<Clip x={70} y={1310} w={940} t={t} a={s(33) + 0.25} src="TRANSFERMARKT LA LIGA UPDATE · 15/12/2026">
						Chỉ sau 2 năm, Vinicius Junior bốc hơi <B c={RED}>90 triệu euro</B> — minh chứng giá thị trường không bất biến.
					</Clip>
				</Scene>

				{/* SCENE 7 (lines 34-39): Nghịch lý #2 — Báo động đỏ quá tải 168 trận */}
				<Scene t={t} start={s(34)} end={s(40)}>
					<Stamp x={70} y={108} t={t} a={s(34) + 0.05} text="NGHỊCH LÝ SỐ 2 · BÁO ĐỘNG ĐỎ" c={RED} rot={-3} />
					<S x={70} y={240} t={t} a={s(35) + 0.05} size={56}>
						Mới 19 tuổi nhưng đã cày ải <B c={RED}>168 trận</B> đỉnh cao
					</S>
					<BigNum t={t} a={s(35) + 0.1} txt="168" y={420} size={390} c={RED} />
					<div style={{position: 'absolute', left: 70, top: 870, width: 940, display: 'flex', flexDirection: 'column', gap: 22, zIndex: 4}}>
						{[
							{dt: 'THÁNG 04/2026 · LA LIGA', m: 'RÁCH CƠ GÂN KHEO — NGHỈ HẾT MÙA 25/26', c: RED},
							{dt: 'THÁNG 12/2026 · TUẦN LẬP KỶ LỤC 250M', m: 'CHẤN THƯƠNG CƠ ĐÙI — NGHỈ ĐẾN ĐẦU 2027', c: GARNET},
							{dt: 'CẢNH BÁO TỪ LỊCH SỬ BARCA', m: 'BÀI HỌC ĐAU ĐỚN MANG TÊN ANSU FATI', c: INK},
						].map((x0, k) => {
							const u = E(t, s(36) + k * 0.65, s(36) + 0.95 + k * 0.65);
							return (
								<div key={k} style={{background: '#faf8f2', borderLeft: `10px solid ${x0.c}`, padding: '20px 26px', boxShadow: '6px 8px 0 rgba(0,0,0,.15)', opacity: u, transform: `translateX(${(1 - u) * 50}px)`}}>
									<div style={{fontFamily: MONO, fontSize: 20, color: '#777', letterSpacing: 2}}>{x0.dt}</div>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: x0.c, marginTop: 4}}>{x0.m}</div>
								</div>
							);
						})}
					</div>
				</Scene>

				{/* SCENE 8 (lines 40-44): Nhận định 90+ & Câu hỏi bình luận */}
				<Scene t={t} start={s(40)} end={D - 3.0}>
					<ClubBadge x={70} y={110} t={t} a={s(40) + 0.05} name="90+ · NHẬN ĐỊNH" c={INK} />
					<S x={70} y={245} t={t} a={s(40) + 0.12} size={56}>
						“Hiện tượng <B>50 năm mới có một lần</B>” — nhưng đôi chân 19 tuổi cần được bảo vệ.
					</S>
					<S x={70} y={510} t={t} a={s(44) + 0.05} size={60}>
						Theo anh em: Yamal <B c={GARNET}>xứng đáng 250 triệu</B> hay đang bị <B c={RED}>thổi phồng quá mức</B>?
					</S>
					<Circle x={540} y={1340} r={300} c={GARNET} t={t} a={s(40) + 0.2} />
					<Fig n="yml_yamal" x={540} y={1840} h={1000} t={t} a={s(40) + 0.2} from="up" />
					<Ground y={1840} t={t} a={s(40) + 0.2} />
				</Scene>
			</Paper>

			{/* Channel logo top-right 92px */}
			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			{/* Source disclaimer */}
			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 17, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: Transfermarkt, Goal, TheStatsAPI, 365Scores, The Athletic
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

			{/* VieNeu-TTS Hai Dang Voice at 1.20x so total duration is 175.7s (inside 160-180s) */}
			<Audio src={staticFile('yml/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
