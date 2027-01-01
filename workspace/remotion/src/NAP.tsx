import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import SIZES from './nap_sizes.json';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

// 90+ · Tập 19: Năm 100 tuổi thành ác mộng — Vì sao Napoli muốn đẩy De Bruyne chỉ với €5M?
// Khung #8 "Cảnh mở đầu như phim" (Sam Ellis) — xoay xa nhất (10 tập chưa lặp; lần cuối ở Tập 9 CAV)
// Thumbnail: paper (Bìa Tạp Chí Giấy Kem — đúng vòng xoay navy→bignum→paper→tactical→versus→navy→bignum→paper) + accent #0077C8 (Napoli Azzurro)
// QUY TẮC TỐC ĐỘ: KHÓA CỨNG PLAYBACK = 1.0 (SPD = 1.15x từ tts_build.py)
const PLAYBACK = 1.0;
const SPD = 1.15 * PLAYBACK;
const T0: [number, number][] = [
	[0.0, 5.583], [5.903, 11.0], [11.32, 16.634], [16.954, 21.833], [22.153, 29.375],
	[29.695, 35.295], [35.615, 40.594], [40.914, 46.745], [47.066, 53.026], [53.346, 59.157],
	[59.477, 64.084], [64.404, 68.839], [69.159, 75.199], [75.519, 80.963], [81.283, 87.605],
	[87.925, 93.003], [93.323, 97.928], [98.248, 104.731], [105.051, 113.381], [113.701, 119.896],
	[120.216, 124.297], [124.617, 130.646], [130.966, 136.037], [136.357, 141.254], [141.574, 147.482],
	[147.802, 152.64], [152.96, 157.833], [158.153, 164.678], [164.998, 169.843], [170.163, 175.982],
	[176.302, 181.889], [182.209, 187.351],
];
const T = T0.map(([a, b]) => [a / SPD, b / SPD]);
export const NAP_DUR = Math.round((T0[T0.length - 1][1] / SPD + 3.4) * 30) / 30; // ~166.33s (160-180s Shorts, PLAYBACK=1.0)

const W = 1080, H = 1920;
const SERIF = 'Playfair Display', MONO = 'JetBrains Mono';
const INK = '#141414';
const NAP_BLUE = '#0077C8';
const NAP_NAVY = '#0A1D42';
const CITY_SKY = '#6CABDD';
const LAZIO_SKY = '#2B7BBB';
const RED = '#C62828';
const GREEN = '#2E7D32';
const AMBER = '#D97706';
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

const NapoliCrest: React.FC<{size?: number}> = ({size = 38}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'inline-block', verticalAlign: 'middle', flexShrink: 0}}>
		<circle cx="50" cy="50" r="46" fill={NAP_NAVY} stroke="#FFFFFF" strokeWidth="4" />
		<circle cx="50" cy="50" r="39" fill={NAP_BLUE} stroke="#FFFFFF" strokeWidth="3.5" />
		<text x="50" y="67" textAnchor="middle" fontFamily={SERIF} fontWeight="700" fontSize="50" fill="#FFFFFF">N</text>
	</svg>
);

const ClubBadge: React.FC<{x: number; y: number; t: number; a: number; name: string; c: string; tc?: string; rot?: number; size?: number; crest?: boolean}> = ({x, y, t, a, name, c, tc = '#f5f1e8', rot = -2.0, size = 20, crest = false}) => {
	const u = E(Math.floor(t * 12) / 12, a, a + 0.3, Easing.out(Easing.back(2.2)));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${u})`, transformOrigin: '0 50%', opacity: Math.min(1, u), zIndex: 6, background: c, padding: `${size * 0.28}px ${size * 0.56}px`, boxShadow: '7px 9px 0 rgba(0,0,0,.26)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 10}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,.16) 1.2px, transparent 1.5px)', backgroundSize: '6px 6px'}} />
			{crest && <span style={{position: 'relative'}}><NapoliCrest size={size * 1.45} /></span>}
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

const BigNum: React.FC<{t: number; a: number; txt: string; y?: number; x?: number; w?: number; size?: number; c?: string; op?: number}> = ({t, a, txt, y = 320, x = 0, w = W, size = 340, c = NAP_BLUE, op = 0.94}) => {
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
		<div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: SERIF, fontSize: size, color: c, lineHeight: 1.22, opacity: Math.min(1, u * 2), clipPath: `inset(-20% ${(1 - u) * 100}% -20% 0)`, transform: `translateX(${(1 - u) * -28}px)`, zIndex: 4}}>
			{children}
		</div>
	);
};
const B: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = NAP_BLUE}) => <b style={{fontWeight: 700, fontStyle: 'italic', color: c}}>{children}</b>;

const Stat: React.FC<{x: number; y: number; label: string; val: string; t: number; a: number; w?: number; vc?: string; bar?: string; pct?: number}> = ({x, y, label, val, t, a, w = 940, vc = NAP_NAVY, bar = NAP_BLUE, pct = 1}) => {
	const u = E(t, a, a + 0.4);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: u, transform: `translateX(${(1 - u) * -26}px)`, zIndex: 4}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontFamily: MONO, color: INK}}>
				<span style={{fontSize: 19, letterSpacing: 1.2, textTransform: 'uppercase', opacity: 0.88, maxWidth: w * 0.66}}>{label}</span>
				<span style={{fontSize: 38, fontWeight: 700, color: vc, whiteSpace: 'nowrap'}}>{val}</span>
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

const DashArrow: React.FC<{d: string; t: number; a: number; dur?: number; c?: string; w?: number}> = ({d, t, a, dur = 0.7, c = NAP_BLUE, w = 8}) => {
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

// Custom mini 5-4-1 tactical block pitch for KDB's criticism of Conte
const Pitch541: React.FC<{x: number; y: number; t: number; a: number}> = ({x, y, t, a}) => {
	const u = E(t, a, a + 0.55);
	const defs: [number, number][] = [[100, 390], [180, 390], [260, 390], [340, 390], [420, 390]];
	const mids: [number, number][] = [[135, 305], [220, 305], [300, 305], [385, 305]];
	const fwd: [number, number] = [260, 175];
	return (
		<div style={{position: 'absolute', left: x, top: y, width: 520, height: 470, background: '#0B241E', border: `5px solid ${INK}`, boxShadow: '10px 12px 0 rgba(0,0,0,.22)', opacity: u, transform: `scale(${lerp(0.92, 1, u)})`, zIndex: 4}}>
			<svg width="520" height="470" viewBox="0 0 520 470">
				<rect x="24" y="24" width="472" height="422" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="3" />
				<line x1="24" y1="235" x2="496" y2="235" stroke="rgba(255,255,255,0.45)" strokeWidth="3" />
				<circle cx="260" cy="235" r="46" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="3" />
				<rect x="140" y="346" width="240" height="100" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="3" />
				<rect x="140" y="24" width="240" height="100" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="3" />
				{defs.map(([cx, cy], i) => (
					<circle key={`d${i}`} cx={cx} cy={cy} r={18 * E(t, a + 0.1 + i * 0.04, a + 0.4 + i * 0.04)} fill={NAP_BLUE} stroke="#FFFFFF" strokeWidth="3" />
				))}
				{mids.map(([cx, cy], i) => (
					<circle key={`m${i}`} cx={cx} cy={cy} r={18 * E(t, a + 0.25 + i * 0.04, a + 0.55 + i * 0.04)} fill={NAP_BLUE} stroke="#FFFFFF" strokeWidth="3" />
				))}
				<circle cx={fwd[0]} cy={fwd[1]} r={20 * E(t, a + 0.4, a + 0.65)} fill={RED} stroke="#FFFFFF" strokeWidth="3" />
				<text x="260" y="432" textAnchor="middle" fontFamily={MONO} fontWeight="700" fontSize="18" fill="#FDE68A" letterSpacing="2">KHỐI THẤP 5-4-1</text>
			</svg>
		</div>
	);
};

export const NAPVideo: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / 30;
	const D = NAP_DUR;

	return (
		<AbsoluteFill style={{background: '#e9e9e7', overflow: 'hidden', fontVariantNumeric: 'lining-nums'}}>
			<svg width={0} height={0} style={{position: 'absolute'}}>
				<defs>
					<filter id="rough">
						<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="17" result="n" />
						<feDisplacementMap in="SourceGraphic" in2="n" scale="9" />
					</filter>
				</defs>
			</svg>

			<Paper>
				{/* SCENE 0 (lines 0–4): CẢNH MỞ ĐẦU NHƯ PHIM — Đêm 20/12 tại Bergamo + Cuộc gọi máy bay LA + Biểu ngữ đêm giao thừa */}
				<Scene t={t} start={s(0)} end={s(5)}>
					<ClubBadge x={70} y={84} t={t} a={s(0)} name="BERGAMO · 20/12/2026" c={NAP_NAVY} crest size={22} />

					{t < s(1) && (
						<>
							<S x={70} y={208} t={t} a={s(0)} size={45}>
								Trước giờ bóng lăn trận <B c={NAP_NAVY}>Atalanta 2–2 Napoli</B>, một khoảnh khắc <B c={RED}>lạnh người</B>…
							</S>
							<BigNum t={t} a={s(0) + 0.12} txt="2–2" y={390} size={360} c={NAP_BLUE} />
							<Stamp x={92} y={790} t={t} a={s(0) + 0.35} text="SERIE A · BERGAMO" c={NAP_NAVY} rot={-4} size={26} />
							<Circle x={620} y={1395} r={240} c={NAP_BLUE} t={t} a={s(0) + 0.1} />
							<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={620} y={1845} h={940} t={t} a={s(0) + 0.1} from="none" dim={0.8} />
						</>
					)}

					{t >= s(1) && t < s(2) && (
						<>
							<S x={70} y={208} t={t} a={s(1)} size={45}>
								Danh sách thi đấu <B c={RED}>vắng bóng</B> cả ba cái tên:
							</S>
							<div style={{position: 'absolute', left: 70, top: 380, width: 940, zIndex: 4}}>
								{[
									['#11', 'KEVIN DE BRUYNE', 'Tiền vệ · Đòi rời đi'],
									['#13', 'AMIR RRAHMANI', 'Trung vệ · Đòi rời đi'],
									['#20', 'LORENZO LUCCA', 'Tiền đạo · Bị gạch tên'],
								].map(([num, name, sub], idx) => {
									const d = s(1) + 0.08 + idx * 0.18;
									return (
										<div key={num} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#faf8f2', borderLeft: `12px solid ${RED}`, padding: '20px 26px', marginBottom: 18, boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: E(t, d, d + 0.35), transform: `translateX(${(1 - E(t, d, d + 0.35)) * -36}px)`}}>
											<div>
												<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: RED, marginRight: 16}}>{num}</span>
												<span style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 38, color: INK, textDecoration: 'line-through', textDecorationColor: RED, textDecorationThickness: 4}}>{name}</span>
											</div>
											<span style={{fontFamily: MONO, fontSize: 18, color: '#555'}}>{sub}</span>
										</div>
									);
								})}
							</div>
							<Stamp x={615} y={765} t={t} a={s(1) + 0.55} text="KHÔNG ĐĂNG KÝ" c={RED} rot={-6} size={28} />
							<Circle x={315} y={1420} r={215} c={NAP_BLUE} t={t} a={s(1) + 0.1} />
							<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={315} y={1845} h={880} t={t} a={s(1) + 0.1} from="left" dim={0.75} />
							<Circle x={770} y={1420} r={215} c={NAP_NAVY} t={t} a={s(1) + 0.2} />
							<Fig src="nap/nap_lucca.png" sizeKey="nap_lucca" x={770} y={1845} h={880} t={t} a={s(1) + 0.2} from="right" dim={0.75} />
						</>
					)}

					{t >= s(2) && t < s(3) && (
						<>
							<S x={70} y={208} t={t} a={s(2)} size={43}>
								GĐTT <B c={NAP_NAVY}>Giovanni Manna</B> nói thẳng trước ống kính:
							</S>
							<Clip x={70} y={370} w={940} t={t} a={s(2) + 0.12} src="DAZN · BERGAMO · 20/12/2026" border={RED} rot={-1.2}>
								“<b style={{fontStyle: 'italic', color: RED}}>De Bruyne và Rrahmani đã quyết định rời đi.</b> Ai không đủ thể lực và tinh thần thì không phù hợp với chúng tôi.”
							</Clip>
							<DashArrow d="M 430 650 Q 430 850 610 1010" t={t} a={s(2) + 0.35} dur={0.6} c={RED} w={9} />
							<Circle x={665} y={1395} r={240} c={NAP_BLUE} t={t} a={s(2) + 0.15} />
							<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={665} y={1845} h={940} t={t} a={s(2) + 0.15} from="right" />
						</>
					)}

					{t >= s(3) && t < s(4) && (
						<>
							<S x={70} y={208} t={t} a={s(3)} size={42}>
								Allegri bảo <B c={NAP_NAVY}>“Hãy hỏi chủ tịch”</B> — De Laurentiis liền gọi thẳng từ <B c={RED}>máy bay đi Los Angeles!</B>
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 940, background: NAP_NAVY, color: '#fff', padding: '18px 26px', boxShadow: '8px 10px 0 rgba(0,0,0,.22)', zIndex: 5, opacity: E(t, s(3) + 0.12, s(3) + 0.45)}}>
								<div style={{fontFamily: MONO, fontSize: 18, color: '#93C5FD', letterSpacing: 2}}>CUỘC GỌI TRỰC TIẾP · SÓNG DAZN</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 34, marginTop: 6}}>
									NAPLES ✈ LOS ANGELES · “Allegri vẫn ở lại!”
								</div>
							</div>
							<DashArrow d="M 320 885 Q 535 675 745 845" t={t} a={s(3) + 0.4} dur={0.65} c={AMBER} w={8} />
							<Circle x={295} y={1425} r={205} c={NAP_BLUE} t={t} a={s(3) + 0.1} />
							<Fig src="nap/nap_allegri.png" sizeKey="nap_allegri" x={295} y={1845} h={870} t={t} a={s(3) + 0.1} from="left" />
							<Circle x={765} y={1425} r={220} c={RED} t={t} a={s(3) + 0.25} />
							<Fig src="nap/nap_adl.png" sizeKey="nap_adl" x={765} y={1845} h={910} t={t} a={s(3) + 0.25} from="right" />
						</>
					)}

					{t >= s(4) && (
						<>
							<S x={70} y={208} t={t} a={s(4)} size={42}>
								Đêm giao thừa <B c={RED}>31/12/2026</B>, CĐV Napoli treo biểu ngữ giữa phố:
							</S>
							<div style={{position: 'absolute', left: 56, top: 385, width: 968, transform: 'rotate(-2.6deg)', background: '#111111', color: '#FFFFFF', padding: '40px 34px', borderTop: `12px solid ${RED}`, borderBottom: `12px solid ${NAP_BLUE}`, boxShadow: '14px 18px 0 rgba(0,0,0,.3)', textAlign: 'center', zIndex: 5, opacity: E(t, s(4) + 0.1, s(4) + 0.4)}}>
								<div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 4, color: '#FBBF24', marginBottom: 14}}>ANIMA AZZURRA · NAPLES</div>
								<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 64, lineHeight: 1.1}}>
									“GET LOST, KDB.<br />MR. SADNESS!”
								</div>
								<div style={{fontFamily: MONO, fontSize: 24, color: '#FECACA', marginTop: 18}}>
									(“CÚT ĐI KDB, QUÝ NGÀI U SẦU!”)
								</div>
							</div>
							<Stamp x={645} y={760} t={t} a={s(4) + 0.35} text="31/12/2026" c={RED} rot={4} size={28} />
							<Circle x={540} y={1420} r={225} c={NAP_BLUE} t={t} a={s(4) + 0.15} />
							<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={540} y={1845} h={860} t={t} a={s(4) + 0.15} from="none" dim={0.65} />
						</>
					)}
					<Ground y={1845} t={t} a={s(0)} />
				</Scene>

				{/* SCENE 1 (lines 5–9): GIẤC MƠ 100 NĂM (1926 → 2026) & SIÊU CÚP Ý */}
				<Scene t={t} start={s(5)} end={s(10)}>
					<ClubBadge x={70} y={84} t={t} a={s(5)} name="KỶ NIỆM 100 NĂM" c={NAP_BLUE} crest size={22} />

					{t < s(7) && (
						<>
							<S x={70} y={208} t={t} a={s(5)} size={45}>
								ĐKVĐ Serie A 2025, đúng năm <B c={NAP_BLUE}>100 tuổi</B> — sao lại <B c={RED}>tan vỡ</B> nhanh thế?
							</S>
							<BigNum t={t} a={s(5) + 0.1} txt="100" y={360} size={410} c={NAP_BLUE} />
							{t >= s(6) && (
								<div style={{position: 'absolute', left: 70, top: 820, width: 940, zIndex: 4}}>
									{[
										['1926', 'Khai sinh SSC Napoli', NAP_NAVY],
										['1987/90', '2 Scudetto · Kỷ nguyên Maradona', NAP_BLUE],
										['2023/25', 'Scudetto thứ 3 & thứ 4', GREEN],
										['2026', 'Đại tiệc 100 năm → Ác mộng!', RED],
									].map(([yr, lb, col], idx) => (
										<div key={yr} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#faf8f2', borderLeft: `10px solid ${col}`, padding: '14px 22px', marginBottom: 12, boxShadow: '6px 8px 0 rgba(0,0,0,.15)', opacity: E(t, s(6) + idx * 0.12, s(6) + 0.35 + idx * 0.12)}}>
											<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: String(col)}}>{yr}</span>
											<span style={{fontFamily: SERIF, fontSize: 28, color: INK}}>{lb}</span>
										</div>
									))}
								</div>
							)}
							<Circle x={540} y={1485} r={195} c={NAP_NAVY} t={t} a={s(5) + 0.15} />
							<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={540} y={1845} h={700} t={t} a={s(5) + 0.15} from="none" />
						</>
					)}

					{t >= s(7) && t < s(8) && (
						<>
							<S x={70} y={208} t={t} a={s(7)} size={43}>
								Hè 2025: <B c={NAP_NAVY}>Conte</B> giành Scudetto #4, rước <B c={CITY_SKY}>De Bruyne</B> giá <B c={GREEN}>€0!</B>
							</S>
							<BigNum t={t} a={s(7) + 0.1} txt="€0" y={380} size={360} c={GREEN} />
							<Stamp x={365} y={760} t={t} a={s(7) + 0.35} text="CHUYỂN NHƯỢNG TỰ DO" c={GREEN} rot={-4} size={26} />
							<Circle x={315} y={1420} r={215} c={NAP_NAVY} t={t} a={s(7) + 0.1} />
							<Fig src="nap/nap_conte.png" sizeKey="nap_conte" x={315} y={1845} h={890} t={t} a={s(7) + 0.1} from="left" />
							<Circle x={770} y={1420} r={215} c={CITY_SKY} t={t} a={s(7) + 0.18} />
							<Fig src="nap/nap_kdb_city.png" sizeKey="nap_kdb_city" x={770} y={1845} h={880} t={t} a={s(7) + 0.18} from="right" />
						</>
					)}

					{t >= s(8) && t < s(9) && (
						<>
							<S x={70} y={208} t={t} a={s(8)} size={43}>
								10 năm ở <B c={CITY_SKY}>Man City</B>: cả Napoli từng mơ về một <B c={NAP_BLUE}>Maradona mới</B>…
							</S>
							<BigNum t={t} a={s(8) + 0.1} txt="6× PL" y={365} size={280} c={CITY_SKY} />
							<div style={{position: 'absolute', left: 70, top: 690, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18, zIndex: 4}}>
								{[
									['422', 'TRẬN MAN CITY', NAP_NAVY],
									['1', 'CHAMPIONS LEAGUE', AMBER],
									['20', 'KIẾN TẠO / MÙA', NAP_BLUE],
								].map(([v, l, c], i) => (
									<div key={l} style={{background: '#faf8f2', borderTop: `8px solid ${c}`, padding: '20px 14px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.18)', opacity: E(t, s(8) + 0.15 + i * 0.12, s(8) + 0.45 + i * 0.12)}}>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 56, color: c}}>{v}</div>
										<div style={{fontFamily: MONO, fontSize: 16, fontWeight: 700, color: '#444', marginTop: 6}}>{l}</div>
									</div>
								))}
							</div>
							<Circle x={540} y={1425} r={235} c={CITY_SKY} t={t} a={s(8) + 0.12} />
							<Fig src="nap/nap_kdb_city.png" sizeKey="nap_kdb_city" x={540} y={1845} h={910} t={t} a={s(8) + 0.12} from="none" />
						</>
					)}

					{t >= s(9) && (
						<>
							<S x={70} y={208} t={t} a={s(9)} size={43}>
								22/12/2025: Thắng <B c={NAP_BLUE}>Bologna 2–0</B> tại Riyadh — nâng <B c={AMBER}>Siêu cúp Ý!</B>
							</S>
							<BigNum t={t} a={s(9) + 0.1} txt="2–0" y={365} size={350} c={AMBER} />
							<Stamp x={250} y={760} t={t} a={s(9) + 0.25} text="SIÊU CÚP Ý · LẦN THỨ 3" c={AMBER} rot={-3} size={28} />
							<Circle x={540} y={1425} r={225} c={NAP_BLUE} t={t} a={s(9) + 0.12} />
							<Fig src="nap/nap_conte.png" sizeKey="nap_conte" x={540} y={1845} h={900} t={t} a={s(9) + 0.12} from="none" />
							{/* Dramatic red fracture line splitting the screen */}
							<svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 7}}>
								<path d="M 1080 280 L 760 660 L 820 710 L 490 1090 L 545 1140 L 180 1560 L 0 1760" fill="none" stroke={RED} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" pathLength={100} style={{strokeDasharray: 100, strokeDashoffset: (1 - E(t, s(9) + 0.55, s(9) + 1.1)) * 100}} opacity={E(t, s(9) + 0.55, s(9) + 0.7)} />
							</svg>
						</>
					)}
					<Ground y={1845} t={t} a={s(5)} />
				</Scene>

				{/* SCENE 2 (lines 10–13): CHẤN THƯƠNG, CONTE RỜI ĐI, KHẨU CHIẾN 5-4-1 & ALLEGRI */}
				<Scene t={t} start={s(10)} end={s(14)}>
					<ClubBadge x={70} y={84} t={t} a={s(10)} name="VẾT NỨT · 2026" c={RED} crest size={22} />

					{t < s(11) && (
						<>
							<S x={70} y={208} t={t} a={s(10)} size={43}>
								Đầu năm 2026, chấn thương bủa vây: De Bruyne nghỉ <B c={RED}>hơn 4 tháng</B> vì gân khoeo!
							</S>
							<BigNum t={t} a={s(10) + 0.1} txt="4+" y={365} size={360} c={RED} />
							<div style={{position: 'absolute', left: 70, top: 750, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, zIndex: 4}}>
								{['DE BRUYNE (Gân khoeo)', 'ANGUISSA', 'RRAHMANI', 'DI LORENZO', 'MCTOMINAY', 'LUKAKU'].map((p, i) => (
									<div key={p} style={{background: '#faf8f2', borderLeft: `8px solid ${RED}`, padding: '14px 18px', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, boxShadow: '5px 7px 0 rgba(0,0,0,.15)', opacity: E(t, s(10) + 0.15 + i * 0.08, s(10) + 0.4 + i * 0.08)}}>
										✚ {p}
									</div>
								))}
							</div>
							<Circle x={540} y={1460} r={205} c={NAP_BLUE} t={t} a={s(10) + 0.15} />
							<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={540} y={1845} h={770} t={t} a={s(10) + 0.15} from="none" dim={0.7} />
						</>
					)}

					{t >= s(11) && t < s(12) && (
						<>
							<S x={70} y={208} t={t} a={s(11)} size={43}>
								Mất Scudetto vào tay <B c={NAP_NAVY}>Inter</B> (á quân <B c={NAP_BLUE}>76 điểm</B>), Conte tuyên bố rời đi:
							</S>
							<Clip x={70} y={390} w={940} t={t} a={s(11) + 0.15} src="ANTONIO CONTE · 24/05/2026" border={NAP_NAVY} rot={-1.5}>
								“<b style={{fontStyle: 'italic', color: NAP_NAVY}}>Napoli không cần kẻ thất bại!</b>”
							</Clip>
							<Stat x={70} y={670} w={500} label="Á quân Serie A 2025/26" val="76 điểm" t={t} a={s(11) + 0.35} vc={NAP_BLUE} bar={NAP_BLUE} pct={0.82} />
							<Circle x={740} y={1405} r={230} c={NAP_NAVY} t={t} a={s(11) + 0.12} />
							<Fig src="nap/nap_conte.png" sizeKey="nap_conte" x={740} y={1845} h={920} t={t} a={s(11) + 0.12} from="right" />
						</>
					)}

					{t >= s(12) && t < s(13) && (
						<>
							<S x={70} y={208} t={t} a={s(12)} size={41}>
								6 ngày sau (<B c={RED}>30/05</B>), De Bruyne bắn trả trên báo Bỉ:
							</S>
							<Clip x={70} y={355} w={940} t={t} a={s(12) + 0.12} src="HET NIEUWSBLAD · BỈ · 30/05/2026" border={RED} rot={1.2}>
								“<b style={{fontStyle: 'italic', color: RED}}>Tôi mừng vì Conte đi!</b> Chơi 5-4-1 ghi một bàn mỗi trận thì quá ít!”
							</Clip>
							<Pitch541 x={70} y={675} t={t} a={s(12) + 0.25} />
							<Circle x={790} y={1425} r={205} c={NAP_BLUE} t={t} a={s(12) + 0.2} />
							<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={790} y={1845} h={860} t={t} a={s(12) + 0.2} from="right" />
						</>
					)}

					{t >= s(13) && (
						<>
							<S x={70} y={208} t={t} a={s(13)} size={42}>
								Manna phật ý — nhưng Napoli lại bổ nhiệm <B c={NAP_NAVY}>Max Allegri</B>, vừa bị <B c={RED}>AC Milan sa thải!</B>
							</S>
							<BigNum t={t} a={s(13) + 0.1} txt="2029" y={365} size={320} c={NAP_NAVY} />
							<Stamp x={90} y={760} t={t} a={s(13) + 0.3} text="HĐ ĐẾN 2029 · 03/07/2026" c={NAP_NAVY} rot={-3} size={25} />
							<Stamp x={90} y={880} t={t} a={s(13) + 0.5} text="THỰC DỤNG = THỰC DỤNG" c={RED} rot={2} size={24} />
							<Circle x={715} y={1405} r={235} c={NAP_BLUE} t={t} a={s(13) + 0.15} />
							<Fig src="nap/nap_allegri.png" sizeKey="nap_allegri" x={715} y={1845} h={920} t={t} a={s(13) + 0.15} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(10)} />
				</Scene>

				{/* SCENE 3 (lines 14–15): BÙNG NỔ PHÒNG THAY ĐỒ — THUA PORTO 1–4 */}
				<Scene t={t} start={s(14)} end={s(16)}>
					<ClubBadge x={70} y={84} t={t} a={s(14)} name="PORTO · 04/11/2026" c={RED} crest size={22} />

					<S x={70} y={208} t={t} a={s(14)} size={43}>
						{t < s(15) ? <>Thua <B c={RED}>Porto 1–4</B> ở Champions League: phút <B c={AMBER}>82'</B>, KDB cãi nhau ngay trên sân với <B c={NAP_NAVY}>Lucca!</B></> : <>Ống kính bắt trọn tiếng hét — và <B c={NAP_NAVY}>Højlund</B> công khai bất đồng với <B c={RED}>Allegri!</B></>}
					</S>
					<BigNum t={t} a={s(14) + 0.1} txt="1–4" y={365} size={360} c={RED} op={0.28} />

					{/* Red lightning clash divider */}
					<svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5}}>
						<path d="M 540 940 L 505 1120 L 565 1160 L 515 1370" fill="none" stroke={RED} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" opacity={E(t, s(14) + 0.35, s(14) + 0.55)} />
					</svg>

					<div style={{position: 'absolute', left: 70, top: 750, width: 410, background: '#faf8f2', border: `5px solid ${NAP_BLUE}`, padding: '16px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)', zIndex: 6, opacity: E(t, s(14) + 0.3, s(14) + 0.6)}}>
						<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: NAP_BLUE}}>PHÚT 82' · KDB (#11)</div>
						<div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 27, color: INK, marginTop: 4}}>Phản ứng gay gắt trên sân</div>
					</div>

					<div style={{position: 'absolute', right: 70, top: 700, width: 440, background: RED, color: '#fff', padding: '18px 22px', boxShadow: '8px 10px 0 rgba(0,0,0,.24)', zIndex: 6, opacity: E(t, s(15), s(15) + 0.3)}}>
						<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: '#FECACA'}}>LORENZO LUCCA (#20)</div>
						<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 31, marginTop: 6}}>“Why are you talking?”</div>
						<div style={{fontFamily: MONO, fontSize: 17, color: '#FEF3C7', marginTop: 4}}>→ “Sao anh lại nói?”</div>
					</div>

					{t >= s(15) && (
						<Stamp x={280} y={535} t={t} a={s(15) + 0.3} text="HØJLUND BẤT ĐỒNG ALLEGRI!" c={RED} rot={-3} size={26} />
					)}

					<Circle x={280} y={1420} r={215} c={NAP_BLUE} t={t} a={s(14) + 0.1} />
					<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={280} y={1845} h={900} t={t} a={s(14) + 0.1} from="left" />
					<Circle x={795} y={1420} r={215} c={RED} t={t} a={s(14) + 0.2} />
					<Fig src="nap/nap_lucca.png" sizeKey="nap_lucca" x={795} y={1845} h={910} t={t} a={s(14) + 0.2} from="right" />
					<Ground y={1845} t={t} a={s(14)} />
				</Scene>

				{/* SCENE 4 (lines 16–19): CƠ CHẾ TÀI CHÍNH — SỔ SÁCH DE LAURENTIIS (€204M RÒNG) */}
				<Scene t={t} start={s(16)} end={s(20)}>
					<ClubBadge x={70} y={84} t={t} a={s(16)} name="SỔ SÁCH · 8 MÙA GIẢI" c={NAP_NAVY} crest size={22} />

					{t < s(17) && (
						<>
							<S x={70} y={208} t={t} a={s(16)} size={45}>
								Vì sao Napoli <B c={RED}>không mua sao</B> cứu vãn? Đáp án nằm ở ông chủ <B c={NAP_NAVY}>De Laurentiis!</B>
							</S>
							<BigNum t={t} a={s(16) + 0.1} txt="€204M" y={420} size={270} c={NAP_BLUE} op={0.26} />
							<Circle x={540} y={1360} r={250} c={NAP_BLUE} t={t} a={s(16) + 0.12} />
							<Fig src="nap/nap_adl.png" sizeKey="nap_adl" x={540} y={1845} h={1010} t={t} a={s(16) + 0.12} from="none" />
						</>
					)}

					{t >= s(17) && t < s(18) && (
						<>
							<S x={70} y={208} t={t} a={s(17)} size={42}>
								8 mùa qua (<em>TuttoMercatoWeb</em>, 01/01/2027), Napoli <B c={RED}>chi ròng €204M:</B>
							</S>
							<BigNum t={t} a={s(17) + 0.1} txt="-€204M" y={385} size={215} c={RED} />
							<Stat x={70} y={695} w={940} label="Tổng chi chuyển nhượng (8 mùa)" val="€895,3M" t={t} a={s(17) + 0.2} vc={RED} bar={RED} pct={0.95} />
							<Stat x={70} y={825} w={940} label="Tổng thu bán cầu thủ (8 mùa)" val="€691,3M" t={t} a={s(17) + 0.35} vc={GREEN} bar={GREEN} pct={0.73} />
							<Circle x={540} y={1445} r={215} c={NAP_NAVY} t={t} a={s(17) + 0.15} />
							<Fig src="nap/nap_adl.png" sizeKey="nap_adl" x={540} y={1845} h={820} t={t} a={s(17) + 0.15} from="none" />
						</>
					)}

					{t >= s(18) && t < s(19) && (
						<>
							<S x={70} y={208} t={t} a={s(18)} size={40}>
								Hai mùa trước chi gần <B c={NAP_BLUE}>€303M</B> — mua <B c={NAP_NAVY}>McTominay, Lukaku, Neres, Buongiorno</B>:
							</S>
							<div style={{position: 'absolute', left: 70, top: 410, width: 520, zIndex: 4}}>
								{[
									['2024/25', '€155,0M', 'McTominay €30,5M · Lukaku €30,7M', NAP_BLUE, 1.0],
									['2025/26', '€147,5M', 'Bán Osimhen €75M · KDB €0', CITY_SKY, 0.95],
									['HÈ 2026', 'THẮT KÉT', 'Bán 25 cầu thủ trước khi mua', RED, 0.16],
								].map(([yr, v, sub, c, p], i) => (
									<div key={String(yr)} style={{background: '#faf8f2', borderLeft: `10px solid ${c}`, padding: '16px 20px', marginBottom: 16, boxShadow: '6px 8px 0 rgba(0,0,0,.16)', opacity: E(t, s(18) + i * 0.14, s(18) + 0.4 + i * 0.14)}}>
										<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700}}>
											<span style={{fontSize: 22, color: INK}}>{yr}</span>
											<span style={{fontSize: 26, color: String(c)}}>{v}</span>
										</div>
										<div style={{height: 10, background: 'rgba(0,0,0,.08)', marginTop: 8}}>
											<div style={{height: '100%', background: String(c), width: `${Number(p) * E(t, s(18) + 0.15 + i * 0.14, s(18) + 0.65 + i * 0.14) * 100}%`}} />
										</div>
										<div style={{fontFamily: MONO, fontSize: 16, color: '#555', marginTop: 6}}>{sub}</div>
									</div>
								))}
							</div>
							<Circle x={790} y={1415} r={215} c={NAP_BLUE} t={t} a={s(18) + 0.15} />
							<Fig src="nap/nap_mctominay.png" sizeKey="nap_mctominay" x={790} y={1845} h={900} t={t} a={s(18) + 0.15} from="right" />
						</>
					)}

					{t >= s(19) && (
						<>
							<S x={70} y={208} t={t} a={s(19)} size={42}>
								Hè 2026: De Laurentiis <B c={RED}>khóa chặt két sắt</B>, thanh lý <B c={NAP_NAVY}>25 cầu thủ!</B>
							</S>
							<BigNum t={t} a={s(19) + 0.1} txt="25" y={365} size={420} c={RED} />
							<Stamp x={180} y={810} t={t} a={s(19) + 0.3} text="CHI TIÊU THẤP NHẤT 5 NĂM" c={RED} rot={-4} size={28} />
							<Circle x={540} y={1440} r={220} c={NAP_NAVY} t={t} a={s(19) + 0.12} />
							<Fig src="nap/nap_adl.png" sizeKey="nap_adl" x={540} y={1845} h={840} t={t} a={s(19) + 0.12} from="none" />
						</>
					)}
					<Ground y={1845} t={t} a={s(16)} />
				</Scene>

				{/* SCENE 5 (lines 20–21): HẬU QUẢ TRÊN BXH SERIE A 2026/27 */}
				<Scene t={t} start={s(20)} end={s(22)}>
					<ClubBadge x={70} y={84} t={t} a={s(20)} name="SERIE A · VÒNG 16" c={NAP_BLUE} crest size={22} />

					<S x={70} y={208} t={t} a={s(20)} size={42}>
						{t < s(21) ? <>Napoli chìm ở <B c={RED}>hạng 10</B> với 21 điểm (5T · 6H · 5B):</> : <>Kém <B c={LAZIO_SKY}>Lazio 21 điểm</B>, kém nhóm C1 <B c={RED}>12 điểm</B> — từng thua <B c={RED}>PSV 2–6!</B></>}
					</S>
					<BigNum t={t} a={s(20) + 0.1} txt="#10" y={325} size={320} c={RED} op={0.2} />

					<div style={{position: 'absolute', left: 70, top: 385, width: 940, zIndex: 4, fontFamily: MONO}}>
						{[
							['#1', 'LAZIO', '42 điểm · Bất bại', LAZIO_SKY, false],
							['#2', 'INTER MILAN', '37 điểm', NAP_NAVY, false],
							['#3', 'AC MILAN', '35 điểm', '#374151', false],
							['#10', 'NAPOLI', '21 điểm · 5T–6H–5B', RED, true],
						].map(([rk, team, pts, bg, hi], i) => {
							const d = s(20) + 0.12 + i * 0.12;
							return (
								<div key={String(rk)} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 26px', marginBottom: 14, background: hi ? RED : '#faf8f2', color: hi ? '#FFFFFF' : INK, borderLeft: `12px solid ${hi ? '#FDE68A' : String(bg)}`, boxShadow: '6px 8px 0 rgba(0,0,0,.18)', opacity: E(t, d, d + 0.35), transform: `translateX(${(1 - E(t, d, d + 0.35)) * -28}px)`}}>
									<span style={{fontSize: 30, fontWeight: 700}}>{rk} · {team}</span>
									<span style={{fontSize: 24, fontWeight: 700}}>{pts}</span>
								</div>
							);
						})}
					</div>

					{t >= s(21) && (
						<>
							<Stat x={70} y={845} w={500} label="Kém ngôi đầu Lazio" val="-21 điểm" t={t} a={s(21)} vc={LAZIO_SKY} bar={LAZIO_SKY} pct={1.0} />
							<Stat x={70} y={965} w={500} label="Kém Top dự Champions League" val="-12 điểm" t={t} a={s(21) + 0.2} vc={RED} bar={RED} pct={0.57} />
							<Stamp x={70} y={1105} t={t} a={s(21) + 0.35} text="PSV 6–2 NAPOLI (10/2025)" c={RED} rot={-3} size={24} />
						</>
					)}

					<Circle x={775} y={1425} r={215} c={LAZIO_SKY} t={t} a={s(20) + 0.15} />
					<Fig src="laz/laz_gattuso.png" sizeKey="laz_gattuso" x={775} y={1845} h={880} t={t} a={s(20) + 0.15} from="right" />
					<Ground y={1845} t={t} a={s(20)} />
				</Scene>

				{/* SCENE 6 (lines 22–26): CÚ LẬT Ở ~2/3 — ĐỪNG ĐỔ HẾT TỘI LÊN DE BRUYNE! */}
				<Scene t={t} start={s(22)} end={s(27)}>
					<ClubBadge x={70} y={84} t={t} a={s(22)} name="BÊN KIA CON SỐ" c={GREEN} crest size={22} />

					{t < s(24) && (
						<>
							<S x={70} y={208} t={t} a={s(22)} size={42}>
								{t < s(23) ? <>Đừng đổ hết tội lên <B c={NAP_BLUE}>De Bruyne</B> — nhìn vào số liệu thật:</> : <>Tuổi 35 mùa 26/27: góp <B c={GREEN}>5 bàn + 3 kiến tạo</B> sau 19 trận!</>}
							</S>
							<BigNum t={t} a={s(22) + 0.1} txt={t >= s(23) ? '8 G+A' : '40'} y={360} size={t >= s(23) ? 260 : 390} c={t >= s(23) ? GREEN : NAP_BLUE} />
							{t < s(23) && (
								<div style={{position: 'absolute', left: 70, top: 760, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, zIndex: 4}}>
									<div style={{background: '#faf8f2', borderTop: `10px solid ${NAP_BLUE}`, padding: '22px 24px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.18)'}}>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 66, color: NAP_BLUE}}>10</div>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK}}>BÀN THẮNG</div>
									</div>
									<div style={{background: '#faf8f2', borderTop: `10px solid ${GREEN}`, padding: '22px 24px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.18)'}}>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 66, color: GREEN}}>7</div>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK}}>KIẾN TẠO</div>
									</div>
								</div>
							)}
							{t >= s(23) && (
								<div style={{position: 'absolute', left: 70, top: 690, width: 940, zIndex: 4}}>
									<Stat x={0} y={0} w={940} label="Scott McTominay (#8 · Vua phá lưới)" val="8 bàn" t={t} a={s(23) + 0.1} vc={NAP_NAVY} bar={NAP_NAVY} pct={1.0} />
									<Stat x={0} y={115} w={940} label="Kevin De Bruyne (#11 · 5 bàn + 3 KT)" val="8 G+A" t={t} a={s(23) + 0.25} vc={GREEN} bar={GREEN} pct={1.0} />
								</div>
							)}
							<Circle x={315} y={1425} r={210} c={NAP_BLUE} t={t} a={s(22) + 0.12} />
							<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={315} y={1845} h={870} t={t} a={s(22) + 0.12} from="left" />
							<Circle x={775} y={1425} r={210} c={NAP_NAVY} t={t} a={s(23) + 0.1} />
							{t >= s(23) && <Fig src="nap/nap_mctominay.png" sizeKey="nap_mctominay" x={775} y={1845} h={870} t={t} a={s(23) + 0.1} from="right" />}
						</>
					)}

					{t >= s(24) && t < s(26) && (
						<>
							<S x={70} y={208} t={t} a={s(24)} size={41}>
								{t < s(25) ? <>Xung đột văn hóa: <B c={AMBER}>Napoli cảm xúc</B> vs <B c={CITY_SKY}>KDB kỷ luật</B></> : <>Lời vợ về <B c={NAP_NAVY}>Limburg</B> → CĐV gọi anh là <B c={RED}>“quý ngài u sầu”!</B></>}
							</S>
							<div style={{position: 'absolute', left: 70, top: 380, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, zIndex: 4}}>
								<div style={{background: NAP_BLUE, color: '#fff', padding: '24px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#BFDBFE', letterSpacing: 2}}>DRIES MERTENS</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 34, marginTop: 8}}>Nụ cười · Mặt trời · Cảm xúc</div>
								</div>
								<div style={{background: NAP_NAVY, color: '#fff', padding: '24px 20px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#93C5FD', letterSpacing: 2}}>KEVIN DE BRUYNE</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 34, marginTop: 8}}>Kỷ luật · Lạnh lùng · Man City</div>
								</div>
							</div>
							{t >= s(25) && (
								<Clip x={70} y={660} w={940} t={t} a={s(25) + 0.1} src="PHỎNG VẤN BÁO BỈ / DAILY STAR (31/12/2026)" border={RED} rot={-1.2}>
									Vợ KDB chia sẻ gia đình muốn sớm về sống tại <b style={{fontStyle: 'italic'}}>Limburg (Bỉ)</b> — báo Ý diễn giải thành muốn rời Napoli càng sớm càng tốt.
								</Clip>
							)}
							<Circle x={315} y={1425} r={205} c={CITY_SKY} t={t} a={s(24) + 0.15} />
							<Fig src="nap/nap_kdb_city.png" sizeKey="nap_kdb_city" x={315} y={1845} h={840} t={t} a={s(24) + 0.15} from="left" />
							<Circle x={770} y={1425} r={205} c={NAP_BLUE} t={t} a={s(24) + 0.25} />
							<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={770} y={1845} h={840} t={t} a={s(24) + 0.25} from="right" dim={0.78} />
						</>
					)}

					{t >= s(26) && (
						<>
							<S x={70} y={208} t={t} a={s(26)} size={42} align="center">
								<B c={INK}>Cả hai phía</B> đều có lỗi của riêng mình!
							</S>
							<div style={{position: 'absolute', left: 70, top: 385, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, zIndex: 4}}>
								<div style={{background: '#faf8f2', borderTop: `10px solid ${NAP_BLUE}`, padding: '26px 22px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: NAP_BLUE}}>PHÍA DE BRUYNE</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 34, color: INK, marginTop: 10}}>Lệch hệ thống &amp; lệch văn hóa</div>
								</div>
								<div style={{background: '#faf8f2', borderTop: `10px solid ${RED}`, padding: '26px 22px', boxShadow: '8px 10px 0 rgba(0,0,0,.2)'}}>
									<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: RED}}>PHÍA NAPOLI</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 34, color: INK, marginTop: 10}}>Khóa két đúng năm thứ 100</div>
								</div>
							</div>
							<Circle x={315} y={1425} r={215} c={NAP_BLUE} t={t} a={s(26) + 0.1} />
							<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={315} y={1845} h={880} t={t} a={s(26) + 0.1} from="left" />
							<Circle x={770} y={1425} r={215} c={RED} t={t} a={s(26) + 0.18} />
							<Fig src="nap/nap_adl.png" sizeKey="nap_adl" x={770} y={1845} h={890} t={t} a={s(26) + 0.18} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(22)} />
				</Scene>

				{/* SCENE 7 (lines 27–31): KHÉP VÒNG BERGAMO & GIÁ CHÓT €5M CỦA PSV (01/01/2027) */}
				<Scene t={t} start={s(27)} end={D}>
					<ClubBadge x={70} y={84} t={t} a={s(27)} name="CHỢ ĐÔNG · 01/01/2027" c={NAP_NAVY} crest size={22} />

					{t < s(29) && (
						<>
							<S x={70} y={208} t={t} a={s(27)} size={42}>
								{t < s(28) ? <>Quay lại đêm <B c={NAP_NAVY}>Bergamo</B> — cuộc thanh lọc đã bắt đầu:</> : <>Rrahmani tiến gần <B c={AMBER}>Beşiktaş</B> — KDB bay về <B c={NAP_BLUE}>Bỉ</B>, vắng trận Parma!</>}
							</S>
							<div style={{position: 'absolute', left: 70, top: 385, width: 940, zIndex: 4}}>
								{[
									['30/12/2026', 'LORENZO LUCCA (#20)', '→ GENOA (CHO MƯỢN)', RED],
									['ĐANG ĐÀM PHÁN', 'AMIR RRAHMANI (#13)', '→ BEŞİKTAŞ / THỔ NHĨ KỲ', AMBER],
									['03/01/2027', 'DE BRUYNE (#11)', 'Ở BỈ · VẮNG PARMA', NAP_BLUE],
								].map(([dt, nm, st, c], idx) => (
									<div key={nm} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#faf8f2', borderLeft: `10px solid ${c}`, padding: '18px 24px', marginBottom: 16, boxShadow: '6px 8px 0 rgba(0,0,0,.18)', opacity: E(t, s(27) + idx * 0.25, s(27) + 0.4 + idx * 0.25)}}>
										<div>
											<div style={{fontFamily: MONO, fontSize: 16, color: '#666'}}>{dt}</div>
											<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 32, color: INK}}>{nm}</div>
										</div>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, color: String(c)}}>{st}</div>
									</div>
								))}
							</div>
							<Circle x={315} y={1425} r={210} c={RED} t={t} a={s(27) + 0.12} />
							<Fig src="nap/nap_lucca.png" sizeKey="nap_lucca" x={315} y={1845} h={870} t={t} a={s(27) + 0.12} from="left" />
							<Circle x={775} y={1425} r={210} c={NAP_BLUE} t={t} a={s(27) + 0.22} />
							<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={775} y={1845} h={870} t={t} a={s(27) + 0.22} from="right" />
						</>
					)}

					{t >= s(29) && t < s(31) && (
						<>
							<S x={70} y={208} t={t} a={s(29)} size={42}>
								{t < s(30) ? <>PSV Eindhoven gửi đề nghị mới — Napoli đòi đúng <B c={RED}>€5M cố định!</B></> : <>Từ bom tấn <B c={GREEN}>€0</B> → mong thu <B c={RED}>€5M</B> khép lại <B c={NAP_NAVY}>18 tháng</B> cay đắng!</>}
							</S>
							<BigNum t={t} a={s(29) + 0.1} txt="€5M" y={365} size={370} c={RED} />
							<div style={{position: 'absolute', left: 70, top: 755, width: 940, display: 'flex', gap: 22, zIndex: 4}}>
								<div style={{flex: 1, background: '#faf8f2', borderTop: `8px solid ${GREEN}`, padding: '18px 20px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.18)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#555'}}>PSV EINDHOVEN (01/01)</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 42, color: GREEN, marginTop: 6}}>€4M + €1M</div>
								</div>
								<div style={{flex: 1, background: NAP_NAVY, color: '#fff', borderTop: `8px solid ${RED}`, padding: '18px 20px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.22)'}}>
									<div style={{fontFamily: MONO, fontSize: 18, color: '#FECACA'}}>YÊU CẦU CỦA NAPOLI</div>
									<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 42, color: '#FDE68A', marginTop: 6}}>€5M cố định</div>
								</div>
							</div>
							{t >= s(30) && <DashArrow d="M 240 940 Q 540 1060 840 940" t={t} a={s(30) + 0.15} dur={0.65} c={NAP_BLUE} w={8} />}
							<Circle x={540} y={1445} r={220} c={NAP_BLUE} t={t} a={s(29) + 0.15} />
							<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={540} y={1845} h={840} t={t} a={s(29) + 0.15} from="none" />
						</>
					)}

					{t >= s(31) && (
						<>
							<S x={70} y={208} t={t} a={s(31)} size={42} align="center">
								Lỗi lớn nhất trong <B c={RED}>ác mộng 100 năm</B> của Napoli thuộc về ai?
							</S>
							<div style={{position: 'absolute', left: 70, top: 390, width: 940, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, zIndex: 4}}>
								{[
									['A', 'De Bruyne', NAP_BLUE],
									['B', 'Ban lãnh đạo', RED],
									['C', 'Chọn HLV', NAP_NAVY],
								].map(([k, v, c], idx) => (
									<div key={k} style={{background: String(c), color: '#fff', padding: '22px 12px', textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.22)', opacity: E(t, s(31) + idx * 0.1, s(31) + 0.35 + idx * 0.1)}}>
										<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: '#FEF3C7'}}>PHƯƠNG ÁN {k}</div>
										<div style={{fontFamily: SERIF, fontWeight: 700, fontStyle: 'italic', fontSize: 32, marginTop: 8}}>{v}</div>
									</div>
								))}
							</div>
							<div style={{position: 'absolute', left: 70, top: 585, width: 940, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, zIndex: 4}}>
								BÌNH LUẬN A · B · C BÊN DƯỚI NHÉ!
							</div>
							<Circle x={315} y={1425} r={215} c={NAP_BLUE} t={t} a={s(31) + 0.1} />
							<Fig src="nap/nap_de_bruyne.png" sizeKey="nap_de_bruyne" x={315} y={1845} h={900} t={t} a={s(31) + 0.1} from="left" />
							<Circle x={775} y={1425} r={215} c={RED} t={t} a={s(31) + 0.18} />
							<Fig src="nap/nap_adl.png" sizeKey="nap_adl" x={775} y={1845} h={900} t={t} a={s(31) + 0.18} from="right" />
						</>
					)}
					<Ground y={1845} t={t} a={s(27)} />
				</Scene>
			</Paper>

			<Img src={staticFile('mu/logo.png')} style={{position: 'absolute', right: 36, top: 30, width: 92, height: 92, borderRadius: '50%', opacity: 0.92 * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}} />

			<div style={{position: 'absolute', right: 36, bottom: 50, fontFamily: MONO, fontSize: 14, color: '#666', opacity: E(t, D - 10, D - 9.5) * (1 - E(t, D - 3.1, D - 2.8)), zIndex: 10}}>
				hình minh hoạ · nguồn: Football Italia, Di Marzio, TuttoMercatoWeb, Daily Star, Wikipedia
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
						Đăng ký để không bỏ lỡ <b style={{fontStyle: 'italic', color: NAP_BLUE}}>bên kia bảng tỷ số</b>
					</div>
				</Paper>
			</AbsoluteFill>

			<AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 14}}>
				<Img src={staticFile(`tex/noise${Math.floor(f / 3) % 4}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</AbsoluteFill>

			<AbsoluteFill style={{background: '#000', opacity: E(t, D - 0.5, D - 0.05), zIndex: 15, pointerEvents: 'none'}} />

			{/* VieNeu-TTS Hai Dang Voice (Natural 1.15x, PLAYBACK = 1.0) */}
			<Audio src={staticFile('nap/voice.wav')} playbackRate={PLAYBACK} />
		</AbsoluteFill>
	);
};
