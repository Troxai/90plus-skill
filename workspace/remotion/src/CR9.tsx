import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './cr9_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 4: Cristiano Ronaldo 991 bàn ở tuổi 41 (9:16 · ~175.9s)
// Khung #4 "Tiểu sử vòng tròn" (Spiderum) + BigNum (991, 450, 990 vs 991, 1000)
const PLAYBACK = 1.30;
const SPD = 1.15 * PLAYBACK; // 1.495x vs raw T0 -> ~172.6s voice + 3.3s outro = 175.9s (<= 180s Shorts!)
const T0: [number, number][] = [
	[0.0, 2.624], [2.944, 9.182], [9.502, 17.346], [17.666, 25.009], [25.329, 28.712],
	[29.032, 34.642], [34.962, 40.15], [40.47, 45.202], [45.522, 53.074], [53.394, 58.172],
	[58.492, 66.541], [66.861, 71.426], [71.746, 78.332], [78.652, 83.68], [84.001, 90.296],
	[90.616, 97.061], [97.381, 101.446], [101.766, 107.39], [107.71, 112.042], [112.362, 116.228],
	[116.548, 122.194], [122.514, 126.635], [126.955, 133.316], [133.636, 141.679], [141.999, 145.726],
	[146.046, 149.493], [149.813, 154.424], [154.744, 164.487], [164.807, 170.638], [170.958, 175.627],
	[175.947, 180.029], [180.349, 187.351], [187.671, 192.588], [192.908, 199.796], [200.116, 207.654],
	[207.974, 214.042], [214.362, 220.084], [220.404, 227.177], [227.497, 232.14], [232.46, 237.656],
	[237.976, 240.836], [241.156, 246.628], [246.948, 250.94], [251.26, 258.003],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const CR9_DUR = Math.round((258.003 / SPD + 3.3) * 30) / 30; // ~175.9s
const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414', GOLD = '#D97706', NAVY = '#182756', RED = '#C62828', GREEN = '#2E7D32';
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

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name?: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, name = 'AL NASSR · CR7', c = NAVY, rot = -3, size = 34}) => {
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; size?: number; c?: string}> = ({t, a, txt, y = 410, size = 390, c = GOLD}) => {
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
		<Img src={staticFile(`cr9/${n}.png`)} style={{position: 'absolute', left: gh ? -gx : 0, top: gh ? gy : 0, width: w, height: h, filter: gh ? 'grayscale(1) brightness(.3)' : undefined, opacity: gh ? 0.35 : 1}} />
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
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = GOLD}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;
const Src: React.FC<{x: number; y: number; t: number; a: number; children: React.ReactNode}> = ({x, y, t, a, children}) => (
	<div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: '#666', textTransform: 'uppercase', opacity: E(t, a, a + 0.4), zIndex: 4}}>{children}</div>
);

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string}> = ({x, y, label, val, t, a, w = 920, vc = GOLD}) => {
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

export const CR9Video: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = CR9_DUR;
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
				{/* SCENE 1 (lines 0-4): Hook 991 bàn ở tuổi 41 — Còn 9 bàn tới 1.000 */}
				<Scene t={t} start={0} end={s(5)}>
					<ClubBadge x={70} y={96} t={t} a={0.05} name="AL NASSR · CR7" c={NAVY} />
					<Stamp x={555} y={102} t={t} a={r(0, 0.45)} text="CÒN 9 BÀN" c={RED} rot={-5} />
					<S x={70} y={230} t={t} a={0.12} size={56}>
						<B>991 bàn thắng</B> ở tuổi 41 · cuộc đếm ngược bước vào ngưỡng 1 chữ số
					</S>
					<BigNum t={t} a={0.08} txt="991" y={420} size={410} c={GOLD} />
					<Circle x={540} y={1310} r={320} c={NAVY} t={t} a={0.18} />
					<Fig n="cr9_ronaldo_alnassr" x={540} y={1830} h={1080} t={t} a={0.15} from="up" />
					<Ground y={1830} t={t} a={0.15} />
					<Clip x={70} y={830} w={940} t={t} a={s(2) + 0.1} src="SAUDI PRO LEAGUE · 16/12/2026">
						Cú đúp phút <B>66’ & 82’</B> giúp Al Nassr thắng Al Fayha 4–2, chiếm ngôi đầu bảng!
					</Clip>
				</Scene>

				{/* SCENE 2 (lines 5-11): Hành trình 24 năm — Madeira -> Sporting -> MU */}
				<Scene t={t} start={s(5)} end={s(12)}>
					<Src x={70} y={115} t={t} a={s(5) + 0.05}>TIỂU SỬ VÒNG TRÒN · 2002 → 2026</Src>
					<S x={70} y={175} t={t} a={s(5) + 0.1} size={56}>
						Từ cậu bé gầy gò 17 tuổi ở <B>Madeira</B> đến cỗ máy ghi bàn vĩ đại nhất
					</S>
					<div style={{position: 'absolute', left: 70, top: 410, width: 940, display: 'flex', flexDirection: 'column', gap: 22, zIndex: 4}}>
						{[
							{yr: '2002 · SPORTING LISBON', m: '17 TUỔI · BÀN THẮNG ĐẦU TIÊN', c: GREEN},
							{yr: '2003–2009 · MANCHESTER UNITED', m: '145 BÀN · QUẢ BÓNG VÀNG ĐẦU TIÊN', c: RED},
							{yr: '2009–2018 · REAL MADRID', m: '450 BÀN / 438 TRẬN · 4 CHAMPIONS LEAGUE', c: NAVY},
							{yr: '2018–2026 · JUVENTUS & AL NASSR', m: 'TIẾN HÓA KHÔNG NGỪNG ĐẾN TUỔI 41', c: GOLD},
						].map((x0, k) => {
							const u = E(t, s(8) + k * 0.55, s(8) + 0.9 + k * 0.55);
							return (
								<div key={k} style={{background: '#faf8f2', borderLeft: `10px solid ${x0.c}`, padding: '18px 24px', boxShadow: '6px 8px 0 rgba(0,0,0,.15)', opacity: u, transform: `translateX(${(1 - u) * 50}px)`}}>
									<div style={{fontFamily: MONO, fontSize: 20, color: '#777', letterSpacing: 2}}>{x0.yr}</div>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: x0.c, marginTop: 4}}>{x0.m}</div>
								</div>
							);
						})}
					</div>
				</Scene>

				{/* SCENE 3 (lines 12-18): Đỉnh cao Real Madrid 450 bàn & Tiến hóa */}
				<Scene t={t} start={s(12)} end={s(19)}>
					<Src x={70} y={115} t={t} a={s(12) + 0.05}>ĐỈNH CAO LỊCH SỬ · REAL MADRID</Src>
					<S x={70} y={175} t={t} a={s(12) + 0.1} size={56}>
						<B c={NAVY}>450 bàn / 438 trận</B> — tự tiến hóa qua từng cột mốc tuổi tác
					</S>
					<BigNum t={t} a={s(12) + 0.1} txt="450" y={400} size={410} c={NAVY} />
					<Stat x={70} y={820} label="JUVENTUS (TUỔI 33–36)" val="101 BÀN" t={t} a={s(16) + 0.1} vc={INK} />
					<Circle x={540} y={1360} r={290} c={GOLD} t={t} a={s(13) + 0.1} />
					<Fig n="cr9_ronaldo_real" x={540} y={1840} h={940} t={t} a={s(13) + 0.1} from="right" />
					<Ground y={1840} t={t} a={s(13) + 0.1} />
				</Scene>

				{/* SCENE 4 (lines 19-25): Tuổi 41 tối giản đáng sợ & HLV Postecoglou */}
				<Scene t={t} start={s(19)} end={s(26)}>
					<Src x={70} y={115} t={t} a={s(19) + 0.05}>SOFASCORE · AL FAYHA 2–4 AL NASSR</Src>
					<S x={70} y={175} t={t} a={s(19) + 0.1} size={56}>
						Bóng đá <B>tối giản đến đáng sợ</B> ở tuổi 41: cứ 5 chạm bóng là 1 cú sút
					</S>
					<Stat x={70} y={400} label="CHẠM BÓNG / 90 PHÚT" val="31 LẦN" t={t} a={s(20) + 0.1} vc={NAVY} />
					<Stat x={70} y={580} label="CÚ SÚT → BÀN THẮNG" val="6 → 2 BÀN" t={t} a={s(21) + 0.1} vc={GOLD} />
					<Stat x={70} y={760} label="SAUDI PRO LEAGUE 26/27" val="13 BÀN (#1)" t={t} a={s(23) + 0.1} vc={GREEN} />
					<Circle x={540} y={1390} r={270} c={NAVY} t={t} a={s(22) + 0.1} />
					<Fig n="cr9_postecoglou" x={540} y={1840} h={880} t={t} a={s(22) + 0.1} from="left" />
					<Ground y={1840} t={t} a={s(22) + 0.1} />
				</Scene>

				{/* SCENE 5 (lines 26-34): CÚ LẬT 2/3 — Tranh cãi 990 hay 991 (Opta) */}
				<Scene t={t} start={s(26)} end={s(35)}>
					<Stamp x={70} y={108} t={t} a={s(26) + 0.05} text="CÚ LẬT THỐNG KÊ" c={RED} rot={-4} />
					<S x={70} y={240} t={t} a={s(26) + 0.1} size={58}>
						Ronaldo đang có <B c={GOLD}>991 bàn</B> hay mới chỉ <B c={RED}>990 bàn</B>?
					</S>
					<div style={{position: 'absolute', left: 70, top: 470, width: 940, display: 'flex', gap: 26, zIndex: 4}}>
						<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${GOLD}`, padding: '26px', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: E(t, s(27), s(27) + 0.45)}}>
							<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: GOLD, letterSpacing: 2}}>SAUDI PRO LEAGUE</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 112, color: INK, marginTop: 8}}>991</div>
							<div style={{fontFamily: SERIF, fontSize: 30, color: '#444'}}>Tính bàn trận Al Faisaly (23/10)</div>
						</div>
						<div style={{flex: 1, background: '#faf8f2', borderTop: `10px solid ${RED}`, padding: '26px', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: E(t, s(27) + 0.4, s(27) + 0.85)}}>
							<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: RED, letterSpacing: 2}}>HÃNG THỐNG KÊ OPTA</div>
							<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 112, color: RED, marginTop: 8}}>990</div>
							<div style={{fontFamily: SERIF, fontSize: 30, color: '#444'}}>Tính phản lưới André Girotto</div>
						</div>
					</div>
					<Clip x={70} y={960} w={940} t={t} a={s(31) + 0.1} src="TIMES OF INDIA · OPTA (17/12/2026)">
						Chênh đúng <B c={RED}>1 bàn</B>: nếu CR7 chạm 1.000 theo mình, Opta vẫn sẽ bắt anh ghi thêm 1 bàn nữa!
					</Clip>
					<Stat x={70} y={1320} label="IVAN TONEY PHÁ KỶ LỤC 20 BÀN NHANH NHẤT" val="14 TRẬN" t={t} a={s(33) + 0.1} vc={NAVY} />
				</Scene>

				{/* SCENE 6 (lines 35-43): Khép vòng tròn 1.000 bàn & Câu hỏi bình luận */}
				<Scene t={t} start={s(35)} end={D - 3.0}>
					<ClubBadge x={70} y={108} t={t} a={s(35) + 0.05} name="90+ · NHẬN ĐỊNH" c={INK} />
					<BigNum t={t} a={s(35) + 0.1} txt="1000" y={420} size={350} c={GOLD} />
					<S x={70} y={235} t={t} a={s(36) + 0.1} size={54}>
						Từ cậu bé Madeira 2002 đến tượng đài <B>kỷ luật thép</B> ở tuổi 41
					</S>
					<S x={70} y={760} t={t} a={s(43) + 0.05} size={56}>
						Theo anh em: chạm <B c={GOLD}>1.000 bàn</B> rồi, Ronaldo nên <B c={NAVY}>giải nghệ</B> hay <B c={RED}>đá tiếp</B>?
					</S>
					<Circle x={540} y={1390} r={270} c={GOLD} t={t} a={s(36) + 0.15} />
					<Fig n="cr9_ronaldo_alnassr" x={540} y={1840} h={920} t={t} a={s(36) + 0.15} from="up" />
					<Ground y={1840} t={t} a={s(36) + 0.15} />
				</Scene>
			</Paper>

			{/* Channel logo top-right 92px */}
			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			{/* Source disclaimer */}
			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 17, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: Sofascore, beIN SPORTS, The National, Times of India, Opta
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

			{/* VieNeu-TTS Hai Dang Voice at 1.30x so total duration is 175.9s (inside 160-180s) */}
			<Audio src={staticFile('cr9/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
