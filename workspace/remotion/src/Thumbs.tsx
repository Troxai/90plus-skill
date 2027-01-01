import React from 'react';
import {AbsoluteFill, Img, staticFile, useVideoConfig} from 'remotion';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

const NAVY = '#182756',
	RED = '#C62828',
	CORAL = '#E85C5C',
	FOOTER = '#111111',
	PAPER = '#ECE8DF',
	INK = '#141414';

export type ThumbVariant = 'navy' | 'paper' | 'bignum' | 'versus' | 'tactical';

export type ThumbProps = {
	variant?: ThumbVariant;
	kicker: string;
	w1: string;
	w2: string;
	r1: string;
	r2?: string;
	strip: string;
	fig: string;
	fig2?: string;
	foot1: string;
	foot2: string;
	/** Optional giant stat for 'bignum' variant (e.g. "+16", "17", "51M") */
	bigStat?: string;
	/** Optional club/theme accent color (defaults to #C62828) */
	accent?: string;
	/** Optional secondary color for 'versus' split right side (defaults to #182756) */
	accent2?: string;
};

const Logo90: React.FC<{size: number}> = ({size}) => (
	<Img
		src={staticFile('mu/logo.png')}
		style={{
			width: size,
			height: size,
			borderRadius: '50%',
			boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
			flexShrink: 0,
		}}
	/>
);

/**
 * 1. NAVY — Original 90+ Halftone Navy Poster (classic)
 */
const ThumbNavy: React.FC<ThumbProps> = ({kicker, w1, w2, r1, r2, strip, fig, foot1, foot2, accent = RED}) => {
	const {height} = useVideoConfig();
	const isTall = height >= 1700;
	const footerH = isTall ? 380 : 290;
	const headSize = isTall ? 150 : 128;
	const figH = isTall ? 780 : 620;
	const stripBottom = footerH + (isTall ? 92 : 74);

	return (
		<AbsoluteFill style={{background: NAVY, overflow: 'hidden'}}>
			<AbsoluteFill
				style={{
					backgroundImage: 'radial-gradient(rgba(255,255,255,0.16) 2.2px, transparent 2.4px)',
					backgroundSize: '26px 26px',
				}}
			/>

			<div
				style={{
					position: 'absolute',
					left: 76,
					top: isTall ? 115 : 85,
					background: accent,
					padding: '16px 34px',
					fontFamily: 'JetBrains Mono',
					fontWeight: 700,
					fontSize: isTall ? 38 : 34,
					letterSpacing: 6,
					color: '#FFFFFF',
					textTransform: 'uppercase',
				}}
			>
				{kicker}
			</div>

			<div
				style={{
					position: 'absolute',
					left: 76,
					top: isTall ? 255 : 205,
					width: 930,
					fontFamily: 'Playfair Display',
					fontWeight: 700,
					fontStyle: 'italic',
					fontSize: headSize,
					lineHeight: 1.08,
					zIndex: 2,
				}}
			>
				<div style={{color: '#FFFFFF'}}>{w1}</div>
				<div style={{color: '#FFFFFF'}}>{w2}</div>
				<div style={{color: CORAL}}>{r1}</div>
				{r2 && <div style={{color: CORAL}}>{r2}</div>}
			</div>

			<div
				style={{
					position: 'absolute',
					left: 72,
					bottom: stripBottom,
					background: '#FFFFFF',
					padding: '18px 34px',
					transform: 'rotate(-2.4deg)',
					display: 'flex',
					alignItems: 'center',
					gap: 20,
					boxShadow: '0 10px 26px rgba(0,0,0,0.35)',
					zIndex: 3,
				}}
			>
				<div style={{width: 34, height: 34, border: `4px solid ${accent}`, padding: 4, boxSizing: 'border-box', flexShrink: 0}}>
					<div style={{width: '100%', height: '100%', background: accent}} />
				</div>
				<span
					style={{
						fontFamily: 'JetBrains Mono',
						fontWeight: 700,
						fontSize: isTall ? 40 : 36,
						letterSpacing: 5,
						color: accent,
						textTransform: 'uppercase',
						whiteSpace: 'nowrap',
					}}
				>
					{strip}
				</span>
			</div>

			<Img
				src={staticFile(fig)}
				style={{
					position: 'absolute',
					right: isTall ? 38 : 48,
					bottom: footerH - 12,
					height: figH,
					filter: 'drop-shadow(0 0 18px rgba(255,255,255,0.42))',
					zIndex: 4,
				}}
			/>

			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					bottom: 0,
					height: footerH,
					background: FOOTER,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					padding: '0 76px',
					boxSizing: 'border-box',
					zIndex: 5,
				}}
			>
				<div style={{fontFamily: 'Playfair Display', fontSize: isTall ? 56 : 48, lineHeight: 1.2}}>
					<div style={{color: '#FFFFFF', fontWeight: 400}}>{foot1}</div>
					<div style={{color: CORAL, fontWeight: 700, fontStyle: 'italic'}}>{foot2}</div>
				</div>
				<Logo90 size={isTall ? 156 : 138} />
			</div>
		</AbsoluteFill>
	);
};

/**
 * 2. PAPER — Magazine Editorial Cream Paper + Giant Circle + Bold Ink Headline
 */
const ThumbPaper: React.FC<ThumbProps> = ({kicker, w1, w2, r1, r2, strip, fig, foot1, foot2, accent = RED}) => {
	const {height} = useVideoConfig();
	const isTall = height >= 1700;
	const headSize = isTall ? 142 : 118;
	const circleSize = isTall ? 820 : 640;
	const figH = isTall ? 940 : 720;

	return (
		<AbsoluteFill style={{background: PAPER, overflow: 'hidden'}}>
			{/* Subtle editorial grid */}
			<AbsoluteFill
				style={{
					backgroundImage:
						'linear-gradient(rgba(20,20,20,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(20,20,20,0.05) 1px, transparent 1px)',
					backgroundSize: '48px 48px',
				}}
			/>

			{/* Top magazine masthead bar */}
			<div
				style={{
					position: 'absolute',
					top: isTall ? 72 : 52,
					left: 72,
					right: 72,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					borderBottom: `5px solid ${INK}`,
					paddingBottom: 22,
					zIndex: 5,
				}}
			>
				<div
					style={{
						fontFamily: 'JetBrains Mono',
						fontWeight: 700,
						fontSize: isTall ? 36 : 32,
						letterSpacing: 5,
						color: INK,
						textTransform: 'uppercase',
					}}
				>
					{kicker}
				</div>
				<Logo90 size={isTall ? 112 : 96} />
			</div>

			{/* Big centered/left editorial headline */}
			<div
				style={{
					position: 'absolute',
					left: 72,
					right: 72,
					top: isTall ? 230 : 185,
					fontFamily: 'Playfair Display',
					fontWeight: 700,
					fontStyle: 'italic',
					fontSize: headSize,
					lineHeight: 1.15,
					fontVariantNumeric: 'lining-nums',
					zIndex: 4,
				}}
			>
				<div style={{color: INK}}>{w1}</div>
				<div style={{color: INK}}>{w2}</div>
				<div style={{color: accent}}>{r1}</div>
				{r2 && <div style={{color: accent}}>{r2}</div>}
			</div>

			{/* Giant club-colored circle behind centered subject */}
			<div
				style={{
					position: 'absolute',
					left: '50%',
					bottom: isTall ? 200 : 130,
					width: circleSize,
					height: circleSize,
					transform: 'translateX(-50%)',
					borderRadius: '50%',
					background: accent,
					opacity: 0.92,
					zIndex: 1,
				}}
			/>

			{/* Centered large cutout */}
			<Img
				src={staticFile(fig)}
				style={{
					position: 'absolute',
					left: '50%',
					bottom: isTall ? 150 : 100,
					height: figH,
					transform: 'translateX(-50%)',
					filter: 'drop-shadow(-18px 10px 0px rgba(20,20,20,0.28))',
					zIndex: 3,
				}}
			/>

			{/* Tilted ink stamp badge */}
			<div
				style={{
					position: 'absolute',
					right: 64,
					bottom: isTall ? 320 : 230,
					background: INK,
					color: '#FFFFFF',
					padding: '16px 30px',
					transform: 'rotate(4deg)',
					fontFamily: 'JetBrains Mono',
					fontWeight: 700,
					fontSize: isTall ? 34 : 30,
					letterSpacing: 4,
					textTransform: 'uppercase',
					boxShadow: '0 12px 24px rgba(0,0,0,0.28)',
					zIndex: 5,
				}}
			>
				{strip}
			</div>

			{/* Bottom editorial caption bar */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					bottom: 0,
					height: isTall ? 190 : 148,
					background: INK,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					padding: '0 64px',
					zIndex: 6,
				}}
			>
				<div
					style={{
						fontFamily: 'Playfair Display',
						fontSize: isTall ? 46 : 40,
						fontVariantNumeric: 'lining-nums',
						color: '#FFFFFF',
						textAlign: 'center',
					}}
				>
					<span>{foot1} </span>
					<span style={{color: '#F59E0B', fontWeight: 700, fontStyle: 'italic'}}>{foot2}</span>
				</div>
			</div>
		</AbsoluteFill>
	);
};

/**
 * 3. BIGNUM — High-Impact Dark Charcoal + Giant Stat Number behind Cutout
 */
const ThumbBigNum: React.FC<ThumbProps> = ({kicker, w1, w2, r1, r2, strip, fig, foot1, foot2, bigStat = '+16', accent = RED}) => {
	const {height} = useVideoConfig();
	const isTall = height >= 1700;
	const statSize = isTall ? 560 : 440;
	const headSize = isTall ? 128 : 108;
	const figH = isTall ? 920 : 720;

	return (
		<AbsoluteFill style={{background: '#0E1015', overflow: 'hidden'}}>
			{/* Dramatic radial spotlight */}
			<AbsoluteFill
				style={{
					background: `radial-gradient(circle at 68% 58%, ${accent}55 0%, rgba(14,16,21,0) 64%)`,
				}}
			/>

			{/* Diagonal warning stripes top border */}
			<div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 18, background: accent}} />

			{/* Top row: kicker + logo */}
			<div
				style={{
					position: 'absolute',
					top: isTall ? 84 : 62,
					left: 72,
					right: 72,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					zIndex: 5,
				}}
			>
				<div
					style={{
						border: `3px solid ${accent}`,
						padding: '12px 28px',
						fontFamily: 'JetBrains Mono',
						fontWeight: 700,
						fontSize: isTall ? 34 : 30,
						letterSpacing: 5,
						color: '#FFFFFF',
						textTransform: 'uppercase',
					}}
				>
					{kicker}
				</div>
				<Logo90 size={isTall ? 116 : 98} />
			</div>

			{/* Giant background stat number */}
			<div
				style={{
					position: 'absolute',
					left: 48,
					top: isTall ? 260 : 190,
					fontFamily: 'Playfair Display',
					fontWeight: 700,
					fontStyle: 'italic',
					fontSize: statSize,
					lineHeight: 0.88,
					color: accent,
					opacity: 0.9,
					letterSpacing: -16,
					userSelect: 'none',
					zIndex: 1,
				}}
			>
				{bigStat}
			</div>

			{/* Subject cutout overlapping the giant number */}
			<Img
				src={staticFile(fig)}
				style={{
					position: 'absolute',
					right: isTall ? 16 : 24,
					bottom: isTall ? 340 : 240,
					height: figH,
					filter: 'drop-shadow(0 18px 36px rgba(0,0,0,0.75))',
					zIndex: 3,
				}}
			/>

			{/* Bottom dark gradient scrim for crisp text */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					bottom: 0,
					height: isTall ? 780 : 580,
					background: 'linear-gradient(180deg, rgba(14,16,21,0) 0%, rgba(14,16,21,0.92) 38%, #0E1015 100%)',
					zIndex: 4,
				}}
			/>

			{/* Bold bottom headline */}
			<div
				style={{
					position: 'absolute',
					left: 72,
					right: 72,
					bottom: isTall ? 210 : 148,
					fontFamily: 'Playfair Display',
					fontWeight: 700,
					fontStyle: 'italic',
					fontSize: headSize,
					lineHeight: 1.06,
					zIndex: 5,
				}}
			>
				<div style={{color: '#FFFFFF'}}>{w1} {w2}</div>
				<div style={{color: '#FBBF24'}}>{r1}{r2 ? ` ${r2}` : ''}</div>
			</div>

			{/* Bottom strip & subtitle */}
			<div
				style={{
					position: 'absolute',
					left: 72,
					right: 72,
					bottom: isTall ? 88 : 58,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					gap: 24,
					zIndex: 6,
				}}
			>
				<div
					style={{
						background: accent,
						color: '#FFFFFF',
						padding: '12px 26px',
						fontFamily: 'JetBrains Mono',
						fontWeight: 700,
						fontSize: isTall ? 32 : 28,
						letterSpacing: 4,
						textTransform: 'uppercase',
					}}
				>
					{strip}
				</div>
				<div style={{fontFamily: 'Playfair Display', fontSize: isTall ? 38 : 32, color: '#D1D5DB', textAlign: 'right'}}>
					{foot1} <em style={{color: '#FFFFFF'}}>{foot2}</em>
				</div>
			</div>
		</AbsoluteFill>
	);
};

/**
 * 4. VERSUS — Diagonal Split Face-Off (2 characters or 2 contrasting sides)
 */
const ThumbVersus: React.FC<ThumbProps> = ({
	kicker,
	w1,
	w2,
	r1,
	r2,
	strip,
	fig,
	fig2,
	foot1,
	foot2,
	accent = '#B71C1C',
	accent2 = '#12264A',
}) => {
	const {height} = useVideoConfig();
	const isTall = height >= 1700;
	const headSize = isTall ? 124 : 104;
	const figH = isTall ? 820 : 640;

	return (
		<AbsoluteFill style={{background: accent2, overflow: 'hidden'}}>
			{/* Left diagonal color polygon */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background: accent,
					clipPath: 'polygon(0 0, 62% 0, 38% 100%, 0 100%)',
				}}
			/>

			{/* Diagonal white slash line */}
			<svg
				viewBox="0 0 1080 1920"
				preserveAspectRatio="none"
				style={{position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 2}}
			>
				<line x1="670" y1="0" x2="410" y2="1920" stroke="#FFFFFF" strokeWidth="14" />
			</svg>

			{/* Top kicker & logo */}
			<div
				style={{
					position: 'absolute',
					top: isTall ? 78 : 56,
					left: 64,
					right: 64,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					zIndex: 6,
				}}
			>
				<div
					style={{
						background: '#111111',
						color: '#FFFFFF',
						padding: '14px 30px',
						fontFamily: 'JetBrains Mono',
						fontWeight: 700,
						fontSize: isTall ? 34 : 30,
						letterSpacing: 5,
						textTransform: 'uppercase',
					}}
				>
					{kicker}
				</div>
				<Logo90 size={isTall ? 116 : 98} />
			</div>

			{/* Left character */}
			<Img
				src={staticFile(fig)}
				style={{
					position: 'absolute',
					left: -20,
					top: isTall ? 250 : 180,
					height: figH,
					filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.55))',
					zIndex: 3,
				}}
			/>

			{/* Right character (falls back to fig if fig2 not provided) */}
			{fig2 && (
				<Img
					src={staticFile(fig2)}
					style={{
						position: 'absolute',
						right: -20,
						top: isTall ? 250 : 180,
						height: figH,
						filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.55))',
						zIndex: 3,
					}}
				/>
			)}

			{/* Center VS badge */}
			<div
				style={{
					position: 'absolute',
					left: '50%',
					top: isTall ? 600 : 450,
					transform: 'translate(-50%, -50%) rotate(-8deg)',
					background: '#FFFFFF',
					color: '#111111',
					padding: '16px 34px',
					fontFamily: 'JetBrains Mono',
					fontWeight: 700,
					fontSize: isTall ? 68 : 56,
					letterSpacing: 4,
					boxShadow: '0 14px 32px rgba(0,0,0,0.55)',
					border: '6px solid #111111',
					zIndex: 5,
				}}
			>
				VS
			</div>

			{/* Bottom dark card with headline */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					bottom: 0,
					height: isTall ? 720 : 540,
					background: 'linear-gradient(180deg, rgba(10,10,12,0) 0%, rgba(10,10,12,0.94) 28%, #0A0A0C 100%)',
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'flex-end',
					padding: isTall ? '0 72px 78px' : '0 72px 54px',
					boxSizing: 'border-box',
					zIndex: 6,
				}}
			>
				<div
					style={{
						alignSelf: 'flex-start',
						background: '#FBBF24',
						color: '#111111',
						padding: '10px 26px',
						fontFamily: 'JetBrains Mono',
						fontWeight: 700,
						fontSize: isTall ? 32 : 28,
						letterSpacing: 4,
						textTransform: 'uppercase',
						marginBottom: 22,
					}}
				>
					{strip}
				</div>
				<div
					style={{
						fontFamily: 'Playfair Display',
						fontWeight: 700,
						fontStyle: 'italic',
						fontSize: headSize,
						lineHeight: 1.06,
					}}
				>
					<div style={{color: '#FFFFFF'}}>{w1} {w2}</div>
					<div style={{color: '#F87171'}}>{r1}{r2 ? ` ${r2}` : ''}</div>
				</div>
				<div style={{marginTop: 22, fontFamily: 'Playfair Display', fontSize: isTall ? 44 : 36, color: '#D1D5DB'}}>
					{foot1} <em style={{color: '#FFFFFF'}}>{foot2}</em>
				</div>
			</div>
		</AbsoluteFill>
	);
};

/**
 * 5. TACTICAL — Pitch Chalkboard / Blueprint with SVG Pitch Lines & Dotted Arrows
 */
const ThumbTactical: React.FC<ThumbProps> = ({kicker, w1, w2, r1, r2, strip, fig, foot1, foot2, accent = '#22C55E'}) => {
	const {height} = useVideoConfig();
	const isTall = height >= 1700;
	const headSize = isTall ? 136 : 114;
	const figH = isTall ? 840 : 660;

	return (
		<AbsoluteFill style={{background: '#0B241E', overflow: 'hidden'}}>
			{/* Tactical SVG pitch blueprint lines + dotted arrows */}
			<svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.28}}>
				<rect x="60" y="140" width="960" height="1640" fill="none" stroke="#FFFFFF" strokeWidth="5" />
				<line x1="60" y1="960" x2="1020" y2="960" stroke="#FFFFFF" strokeWidth="5" />
				<circle cx="540" cy="960" r="190" fill="none" stroke="#FFFFFF" strokeWidth="5" />
				<rect x="250" y="140" width="580" height="270" fill="none" stroke="#FFFFFF" strokeWidth="5" />
				<rect x="250" y="1510" width="580" height="270" fill="none" stroke="#FFFFFF" strokeWidth="5" />
				{/* Tactical X-O markers & dashed runs */}
				<circle cx="220" cy="1180" r="24" fill={accent} />
				<circle cx="420" cy="1050" r="24" fill={accent} />
				<circle cx="310" cy="1360" r="24" fill="#EF4444" />
				<path
					d="M 220 1160 Q 260 920 460 840"
					fill="none"
					stroke="#FBBF24"
					strokeWidth="10"
					strokeDasharray="22 18"
					strokeLinecap="round"
				/>
				<path
					d="M 420 1030 Q 610 920 740 760"
					fill="none"
					stroke={accent}
					strokeWidth="10"
					strokeDasharray="22 18"
					strokeLinecap="round"
				/>
			</svg>

			{/* Top tactical header */}
			<div
				style={{
					position: 'absolute',
					top: isTall ? 84 : 62,
					left: 72,
					right: 72,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					zIndex: 5,
				}}
			>
				<div
					style={{
						background: accent,
						color: '#062018',
						padding: '14px 30px',
						fontFamily: 'JetBrains Mono',
						fontWeight: 700,
						fontSize: isTall ? 36 : 32,
						letterSpacing: 5,
						textTransform: 'uppercase',
					}}
				>
					{kicker}
				</div>
				<Logo90 size={isTall ? 120 : 102} />
			</div>

			{/* Top headline block */}
			<div
				style={{
					position: 'absolute',
					left: 72,
					right: 72,
					top: isTall ? 235 : 185,
					fontFamily: 'Playfair Display',
					fontWeight: 700,
					fontStyle: 'italic',
					fontSize: headSize,
					lineHeight: 1.08,
					zIndex: 4,
				}}
			>
				<div style={{color: '#FFFFFF'}}>{w1}</div>
				<div style={{color: '#FFFFFF'}}>{w2}</div>
				<div style={{color: '#FBBF24'}}>{r1}</div>
				{r2 && <div style={{color: '#FBBF24'}}>{r2}</div>}
			</div>

			{/* Cutout bottom-right */}
			<Img
				src={staticFile(fig)}
				style={{
					position: 'absolute',
					right: 28,
					bottom: isTall ? 210 : 155,
					height: figH,
					filter: `drop-shadow(0 0 22px ${accent}66)`,
					zIndex: 4,
				}}
			/>

			{/* Left tactical clipboard card */}
			<div
				style={{
					position: 'absolute',
					left: 72,
					bottom: isTall ? 300 : 220,
					maxWidth: 520,
					background: 'rgba(6, 24, 19, 0.88)',
					borderLeft: `10px solid ${accent}`,
					padding: '24px 32px',
					zIndex: 5,
				}}
			>
				<div
					style={{
						fontFamily: 'JetBrains Mono',
						fontWeight: 700,
						fontSize: isTall ? 32 : 28,
						letterSpacing: 4,
						color: accent,
						textTransform: 'uppercase',
						marginBottom: 10,
					}}
				>
					{strip}
				</div>
				<div style={{fontFamily: 'Playfair Display', fontSize: isTall ? 44 : 36, color: '#FFFFFF', lineHeight: 1.2}}>
					{foot1} <em style={{color: '#FBBF24'}}>{foot2}</em>
				</div>
			</div>

			{/* Bottom thin chalkboard bar */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					bottom: 0,
					height: isTall ? 110 : 86,
					background: '#061511',
					borderTop: `3px solid ${accent}66`,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					gap: 24,
					padding: '0 64px',
					fontFamily: 'JetBrains Mono',
					fontWeight: 700,
					fontSize: isTall ? 23 : 22,
					letterSpacing: isTall ? 2.5 : 3,
					color: '#9CA3AF',
					whiteSpace: 'nowrap',
					zIndex: 6,
				}}
			>
				<span>90+ · BÊN KIA BẢNG TỶ SỐ</span>
				<span style={{color: accent}}>PHÂN TÍCH CHIẾN THUẬT</span>
			</div>
		</AbsoluteFill>
	);
};

export const Thumb: React.FC<ThumbProps> = (props) => {
	switch (props.variant ?? 'navy') {
		case 'paper':
			return <ThumbPaper {...props} />;
		case 'bignum':
			return <ThumbBigNum {...props} />;
		case 'versus':
			return <ThumbVersus {...props} />;
		case 'tactical':
			return <ThumbTactical {...props} />;
		case 'navy':
		default:
			return <ThumbNavy {...props} />;
	}
};
