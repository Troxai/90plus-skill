import React from 'react';
import {Composition, Still} from 'remotion';
import {MU2Video, MU2_DUR} from './MU2';
import {MULVideo, MUL_DUR} from './MUL';
import {MUTVideo, MUT_DUR} from './MUT';
import {MUVVideo, MUV_DUR} from './MUV';
import {MUIVideo, MUI_DUR} from './MUI';
import {ARSVideo, ARS_DUR} from './ARS';
import {BHAVideo, BHA_DUR} from './BHA';
import {Thumb, ThumbProps} from './Thumbs';

const ARS_THUMB_PROPS: ThumbProps = {
	kicker: 'KỶ LỤC 25/26 · 19 BÀN',
	w1: 'Arsenal',
	w2: 'phạt góc!',
	r1: 'Đỉnh cao hay',
	r2: 'lách luật?',
	strip: 'BÀI BÓNG RỔ JOVER',
	fig: 'ars/ars_jover.png',
	foot1: 'Chỉ hạng 5 số quả',
	foot2: 'mà ghi nhiều bàn nhất',
};

const BHA_THUMB_PROPS: ThumbProps = {
	kicker: 'HIỆU SỐ +16 · HẠNG 4',
	w1: 'Brighton',
	w2: 'dị biệt!',
	r1: 'Top 4 hay',
	r2: 'sắp hụt hơi?',
	strip: 'TẮC KÈ HOA HÜRZELER',
	fig: 'bha/bha_hurzeler.png',
	foot1: 'Không tiền đạo gánh bàn',
	foot2: 'vẫn thắng Arsenal 3–0',
};

export const Root: React.FC = () => <>
  <Composition id="MUL" component={MULVideo} durationInFrames={Math.round(MUL_DUR*30)} fps={30} width={1920} height={1080} />
  <Composition id="MU2" component={MU2Video} durationInFrames={Math.round(MU2_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="MUT" component={MUTVideo} durationInFrames={Math.round(MUT_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="MUV" component={MUVVideo} durationInFrames={Math.round(MUV_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="MUI" component={MUIVideo} durationInFrames={Math.round(MUI_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="ARS" component={ARSVideo} durationInFrames={Math.round(ARS_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="BHA" component={BHAVideo} durationInFrames={Math.round(BHA_DUR*30)} fps={30} width={1080} height={1920} />
  <Still id="TH-ARS-3x4" component={Thumb} width={1080} height={1440} defaultProps={ARS_THUMB_PROPS} />
  <Still id="TH-ARS-9x16" component={Thumb} width={1080} height={1920} defaultProps={ARS_THUMB_PROPS} />
  <Still id="TH-BHA-3x4" component={Thumb} width={1080} height={1440} defaultProps={BHA_THUMB_PROPS} />
  <Still id="TH-BHA-9x16" component={Thumb} width={1080} height={1920} defaultProps={BHA_THUMB_PROPS} />
</>;
