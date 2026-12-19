import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './mup_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 5: MU hạng 19 dưới tay Pochettino (9:16 · ~175.9s)
// Khung #6 "Đế chế: trỗi dậy & sụp đổ" (SOFA Zone) + BigNum (19, 18, 41.3%)
const PLAYBACK = 1.30;
const SPD = 1.15 * PLAYBACK; // 1.495x vs raw T0 -> ~172.6s voice + 3.3s outro = 175.9s (<= 180s Shorts!)
const T0: [number, number][] = [
	[0.0, 2.281], [2.601, 7.194], [7.514, 12.698], [13.018, 20.901], [21.221, 25.682],
	[26.002, 32.223], [32.543, 36.098], [36.418, 41.217], [41.537, 46.814], [47.134, 51.438],
	[51.758, 56.775], [57.095, 62.197], [62.517, 69.283], [69.603, 76.2], [76.52, 83.272],
	[83.592, 91.058], [91.378, 98.726], [99.046, 101.911], [102.231, 107.654], [107.974, 112.747],
	[113.067, 118.263], [118.583, 125.559], [125.879, 131.17], [131.49, 134.702], [135.022, 138.949],
	[139.269, 144.463], [144.783, 154.203], [154.523, 161.007], [161.327, 168.258], [168.578, 173.831],
	[174.151, 178.817], [179.137, 186.459], [186.779, 192.923], [193.243, 200.004], [200.324, 207.038],
	[207.358, 213.95], [214.27, 220.502], [220.822, 228.187], [228.507, 231.689], [232.009, 239.031],
	[239.351, 245.876], [246.196, 249.627], [249.947, 253.263], [253.583, 258.069],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const MUP_DUR = Math.round((258.069 / SPD + 3.3) * 30) / 30; // ~175.9s
const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414', MU_RED = '#DA291C', DARK_RED = '#991B1B', NAVY = '#182756', GOLD = '#D97706', GREEN = '#2E7D32';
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

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name?: string; c?: string; rot?: number; size?: number}> = ({x, y, t, a, name = 'MAN UNITED', c = MU_RED, rot = -3, size = 34}) => {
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; size?: number; c?: string}> = ({t, a, txt, y = 410, size = 400, c = MU_RED}) => {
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
		<Img src={staticFile(`mup/${n}.png`)} style={{position: 'absolute', left: gh ? -gx : 0, top: gh ? gy : 0, width: w, height: h, filter: gh ? 'grayscale(1) brightness(.3)' : undefined, opacity: gh ? 0.35 : 1}} />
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
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = MU_RED}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;
const Src: React.FC<{x: number; y: number; t: number; a: number; children: React.ReactNode}> = ({x, y, t, a, children}) => (
	<div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: '#666', textTransform: 'uppercase', opacity: E(t, a, a + 0.4), zIndex: 4}}>{children}</div>
);

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string}> = ({x, y, label, val, t, a, w = 920, vc = MU_RED}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -28}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 25, letterSpacing: 2.5, textTransform: 'uppercase', opacity: 0.85}}>{label}</span>
				<span style={{fontSize: 58, fontWeight: 700, color: vc}}>{val}</span>
			</div>
			<div style={{height: 4, background: MU_RED, width: `${E(t, a + 0.15, a + 0.7) * 100}%`, marginTop: 8}} />
		</div>
	);
};

const Stamp: React.FC<{x: number; y: number; t: number; a: number; text: string; c?: string; rot?: number}> = ({x, y, t, a, text, c = MU_RED, rot = -6}) => {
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

export const MUPVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = MUP_DUR;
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
				{/* SCENE 1 (lines 0-5): Hook Hạng 19 + 41,3% xuống hạng + Pochettino */}
				<Scene t={t} start={0} end={s(6)}>
					<ClubBadge x={70} y={96} t={t} a={0.05} name="MAN UNITED" c={MU_RED} />
					<Stamp x={520} y={102} t={t} a={r(0, 0.45)} text="BÁO ĐỘNG ĐỎ" c={DARK_RED} rot={-5} />
					<S x={70} y={230} t={t} a={0.12} size={56}>
						<B>Hạng 19 Ngoại hạng Anh</B> trước Giáng sinh · xác suất xuống hạng vọt lên <B>41,3%</B>
					</S>
					<BigNum t={t} a={0.08} txt="19" y={420} size={430} c={MU_RED} />
					<Circle x={540} y={1310} r={320} c={INK} t={t} a={0.18} />
					<Fig n="mup_pochettino" x={540} y={1830} h={1080} t={t} a={0.15} from="up" />
					<Ground y={1830} t={t} a={0.15} />
					<Clip x={70} y={840} w={940} t={t} a={s(2) + 0.1} src="PREMIER LEAGUE 26/27 · TACTICAL FOOTBALL ANALYSIS">
						Thua Palace 1–2, bằng điểm đội bét bảng · chuẩn bị làm khách trên sân đầu bảng <B>Arsenal</B>
					</Clip>
				</Scene>

				{/* SCENE 2 (lines 6-16): 5 con số kết án kỷ nguyên Pochettino */}
				<Scene t={t} start={s(6)} end={s(17)}>
					<Src x={70} y={115} t={t} a={s(6) + 0.05}>LIVESCORE · SPORTS ILLUSTRATED (12/2026)</Src>
					<S x={70} y={175} t={t} a={s(6) + 0.1} size={54}>
						5 con số kết án khởi đầu tệ nhất của MU từ năm <B>1921</B>
					</S>
					<div style={{position: 'absolute', left: 70, top: 380, width: 940, display: 'flex', flexDirection: 'column', gap: 20, zIndex: 4}}>
						{[
							{k: '5 TRẬN ĐẦU POCHETTINO', v: 'THUA 4 / 5 TRẬN (TỆ NHẤT TỪ 1921)', c: MU_RED},
							{k: '2 TRẬN MỞ MÀN LIÊN TIẾP', v: 'THUA 0–4 (LẦN ĐẦU TỪ 1963)', c: DARK_RED},
							{k: 'NHỊP KIẾM ĐIỂM HIỆN TẠI', v: '0,6 ĐIỂM/TRẬN (~25 ĐIỂM CẢ MÙA)', c: INK},
							{k: 'CHUỖI KHÔNG SẠCH LƯỚI', v: '18 TRẬN LIÊN TIẾP (TỆ NHẤT TỪ 1964)', c: MU_RED},
							{k: 'BÀN THUA TRUNG BÌNH', v: '2,6 BÀN/TRẬN (TỆ HƠN CARRICK 1,9)', c: DARK_RED},
						].map((row, idx) => {
							const a0 = s(10) + idx * 0.7;
							const u = E(t, a0, a0 + 0.45);
							return (
								<div key={idx} style={{background: '#faf8f2', borderLeft: `10px solid ${row.c}`, padding: '16px 24px', boxShadow: '6px 8px 0 rgba(0,0,0,.15)', opacity: u, transform: `translateX(${(1 - u) * 50}px)`}}>
									<div style={{fontFamily: MONO, fontSize: 20, color: '#777', letterSpacing: 2}}>{row.k}</div>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: row.c, marginTop: 4}}>{row.v}</div>
								</div>
							);
						})}
					</div>
				</Scene>

				{/* SCENE 3 (lines 17-23): Mổ xẻ chiến thuật — Pressing nửa vời & 40+ bàn thua */}
				<Scene t={t} start={s(17)} end={s(24)}>
					<Src x={70} y={115} t={t} a={s(17) + 0.05}>MỔ XẺ CHIẾN THUẬT · LỖ HỔNG CHỐNG PHẢN CÔNG</Src>
					<S x={70} y={175} t={t} a={s(17) + 0.1} size={56}>
						Pressing nửa vời + tuyến giữa hụt hơi → <B>vỡ trận mỗi khi mất bóng</B>
					</S>
					<BigNum t={t} a={s(22) + 0.05} txt="40+" y={410} size={390} c={MU_RED} />
					<Stat x={70} y={820} label="BÀN THUA MỌI ĐẤU TRƯỜNG (TOP 5 CHÂU ÂU)" val="NHIỀU NHẤT" t={t} a={s(22) + 0.1} vc={MU_RED} />
					<Circle x={540} y={1390} r={270} c={MU_RED} t={t} a={s(19) + 0.1} />
					<Fig n="mup_bruno" x={540} y={1840} h={860} t={t} a={s(19) + 0.1} from="left" />
					<Ground y={1840} t={t} a={s(19) + 0.1} />
				</Scene>

				{/* SCENE 4 (lines 24-30): CÚ LẬT 2/3 — Hàng thủ đóng băng 4 năm! */}
				<Scene t={t} start={s(24)} end={s(31)}>
					<Stamp x={70} y={108} t={t} a={s(24) + 0.05} text="CÚ LẬT · HÀNG THỦ ĐÓNG BĂNG 4 NĂM" c={DARK_RED} rot={-3} />
					<S x={70} y={240} t={t} a={s(25) + 0.05} size={54}>
						4/5 hậu vệ trận thua đậm Brentford vẫn là đúng 4 cái tên từ trận thua <B>0–4 thời Ten Hag</B>
					</S>
					<div style={{position: 'absolute', left: 70, top: 510, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, zIndex: 4}}>
						{[
							{n: 'LUKE SHAW', sub: 'Đá chính 2022 & 2026'},
							{n: 'HARRY MAGUIRE', sub: 'Đá chính 2022 & 2026'},
							{n: 'LISANDRO MARTÍNEZ', sub: 'Đá chính 2022 & 2026'},
							{n: 'DIOGO DALOT', sub: 'Đá chính 2022 & 2026'},
						].map((p, k) => {
							const u = E(t, s(26) + k * 0.25, s(26) + 0.6 + k * 0.25);
							return (
								<div key={k} style={{background: '#faf8f2', borderTop: `8px solid ${MU_RED}`, padding: '22px', boxShadow: '8px 10px 0 rgba(0,0,0,.16)', opacity: u}}>
									<div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: INK}}>{p.n}</div>
									<div style={{fontFamily: SERIF, fontSize: 26, color: '#555', marginTop: 6}}>{p.sub}</div>
								</div>
							);
						})}
					</div>
					<Clip x={70} y={960} w={940} t={t} a={s(28) + 0.1} src="SPORTS ILLUSTRATED">
						Đốt hàng trăm triệu bảng, thay hết HLV này đến HLV khác — nhưng bộ khung phòng ngự <B>không hề tiến hóa</B>.
					</Clip>
				</Scene>

				{/* SCENE 5 (lines 31-36): Thử thách sinh tử Arsenal (20/12) & Chuyển nhượng tháng 1 */}
				<Scene t={t} start={s(31)} end={s(37)}>
					<Src x={70} y={115} t={t} a={s(31) + 0.05}>23H30 · 20/12/2026 · SÂN EMIRATES</Src>
					<S x={70} y={175} t={t} a={s(31) + 0.1} size={56}>
						Thử thách sinh tử: làm khách trước nhà ĐKVĐ <B>Arsenal</B> của Mikel Arteta
					</S>
					<Clip x={70} y={420} w={940} t={t} a={s(31) + 0.25} src="MAURICIO POCHETTINO · 18/12/2026">
						“MU vẫn hấp dẫn hơn <B>90% CLB thế giới</B> trước kỳ chuyển nhượng tháng 1.”
					</Clip>
					<Stat x={70} y={710} label="LẦN GẦN NHẤT MU XUỐNG HẠNG" val="1973–74" t={t} a={s(35) + 0.1} vc={DARK_RED} />
					<Circle x={540} y={1380} r={280} c={MU_RED} t={t} a={s(33) + 0.1} />
					<Fig n="mup_arteta" x={540} y={1840} h={920} t={t} a={s(33) + 0.1} from="right" />
					<Ground y={1840} t={t} a={s(33) + 0.1} />
				</Scene>

				{/* SCENE 6 (lines 37-43): Nhận định 90+ & Câu hỏi bình luận */}
				<Scene t={t} start={s(37)} end={D - 3.0}>
					<ClubBadge x={70} y={108} t={t} a={s(37) + 0.05} name="90+ · NHẬN ĐỊNH" c={INK} />
					<S x={70} y={240} t={t} a={s(37) + 0.12} size={54}>
						MU không cần lời hứa hào quang — họ cần sự <B>thực dụng tàn nhẫn</B> để gom từng điểm trụ hạng.
					</S>
					<S x={70} y={530} t={t} a={s(43) + 0.05} size={58}>
						Theo anh em: MU sẽ <B c={GREEN}>trụ hạng thành công</B> hay <B c={MU_RED}>xuống hạng lịch sử</B>?
					</S>
					<Circle x={540} y={1360} r={290} c={MU_RED} t={t} a={s(38) + 0.15} />
					<Fig n="mup_pochettino" x={540} y={1840} h={960} t={t} a={s(38) + 0.15} from="up" />
					<Ground y={1840} t={t} a={s(38) + 0.15} />
				</Scene>
			</Paper>

			{/* Channel logo top-right 92px */}
			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			{/* Source disclaimer */}
			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 17, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: LiveScore, Sports Illustrated, Tactical Football Analysis, Goal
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
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: MU_RED}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			{/* Film grain */}
			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice at 1.30x so total duration is 175.9s (inside 160-180s) */}
			<Audio src={staticFile('mup/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
