import React from 'react';
import {AbsoluteFill, Img, staticFile, useVideoConfig} from 'remotion';
import '@fontsource/playfair-display/vietnamese-400.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/vietnamese-700-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/jetbrains-mono/vietnamese-700.css';
import '@fontsource/jetbrains-mono/latin-700.css';

const NAVY = '#182756', RED = '#C62828', CORAL = '#E85C5C', FOOTER = '#111111';

export type ThumbProps = {
	kicker: string;
	w1: string;
	w2: string;
	r1: string;
	r2?: string;
	strip: string;
	fig: string;
	foot1: string;
	foot2: string;
};

export const Thumb: React.FC<ThumbProps> = ({kicker, w1, w2, r1, r2, strip, fig, foot1, foot2}) => {
	const {height} = useVideoConfig();
	const isTall = height >= 1700; // 9:16 (1080x1920) vs 3:4 (1080x1440)
	const footerH = isTall ? 380 : 290;
	const headSize = isTall ? 150 : 128;
	const figH = isTall ? 780 : 620;
	const stripBottom = footerH + (isTall ? 92 : 74);

	return (
		<AbsoluteFill style={{background: NAVY, overflow: 'hidden'}}>
			{/* Halftone dot grid */}
			<AbsoluteFill
				style={{
					backgroundImage: 'radial-gradient(rgba(255,255,255,0.16) 2.2px, transparent 2.4px)',
					backgroundSize: '26px 26px',
				}}
			/>

			{/* Top red kicker pill */}
			<div
				style={{
					position: 'absolute',
					left: 76,
					top: isTall ? 115 : 85,
					background: RED,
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

			{/* Giant Playfair Bold Italic headline */}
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

			{/* Tilted white label strip */}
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
				<div style={{width: 34, height: 34, border: `4px solid ${RED}`, padding: 4, boxSizing: 'border-box', flexShrink: 0}}>
					<div style={{width: '100%', height: '100%', background: RED}} />
				</div>
				<span
					style={{
						fontFamily: 'JetBrains Mono',
						fontWeight: 700,
						fontSize: isTall ? 40 : 36,
						letterSpacing: 5,
						color: RED,
						textTransform: 'uppercase',
						whiteSpace: 'nowrap',
					}}
				>
					{strip}
				</span>
			</div>

			{/* Character cutout on right with subtle white glow */}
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

			{/* Solid black footer band */}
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
				<Img
					src={staticFile('mu/logo.png')}
					style={{
						width: isTall ? 156 : 138,
						height: isTall ? 156 : 138,
						borderRadius: '50%',
					}}
				/>
			</div>
		</AbsoluteFill>
	);
};
