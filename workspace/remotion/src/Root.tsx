import React from 'react';
import {Composition, Still} from 'remotion';
import {MU2Video, MU2_DUR} from './MU2';
import {MULVideo, MUL_DUR} from './MUL';
import {MUTVideo, MUT_DUR} from './MUT';
import {MUVVideo, MUV_DUR} from './MUV';
import {MUIVideo, MUI_DUR} from './MUI';
import {ARSVideo, ARS_DUR} from './ARS';
import {BHAVideo, BHA_DUR} from './BHA';
import {YMLVideo, YML_DUR} from './YML';
import {CR9Video, CR9_DUR} from './CR9';
import {MUPVideo, MUP_DUR} from './MUP';
import {MCIVideo, MCI_DUR} from './MCI';
import {RPHVideo, RPH_DUR} from './RPH';
import {LAZVideo, LAZ_DUR} from './LAZ';
import {CAVVideo, CAV_DUR} from './CAV';
import {RMVVideo, RMV_DUR} from './RMV';
import {LIVVideo, LIV_DUR} from './LIV';
import {HULVideo, HUL_DUR} from './HUL';
import {MOYVideo, MOY_DUR} from './MOY';
import {HKNVideo, HKN_DUR} from './HKN';
import {PSGVideo, PSG_DUR} from './PSG';
import {MSIVideo, MSI_DUR} from './MSI';
import {LEEVideo, LEE_DUR} from './LEE';
import {TOTVideo, TOT_DUR} from './TOT';
import {NAPVideo, NAP_DUR} from './NAP';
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

const YML_THUMB_PROPS: ThumbProps = {
	variant: 'bignum',
	bigStat: '250M',
	accent: '#A50044',
	kicker: 'KỶ LỤC LỊCH SỬ · TUỔI 19',
	w1: 'Yamal',
	w2: '250 triệu!',
	r1: 'Xứng đáng hay',
	r2: 'thổi phồng?',
	strip: 'VƯỢT MESSI & HAALAND',
	fig: 'yml/yml_yamal.png',
	foot1: '168 trận ở tuổi 19',
	foot2: 'và nỗi lo quá tải',
};

const CR9_THUMB_PROPS: ThumbProps = {
	variant: 'paper',
	accent: '#D97706',
	kicker: 'ĐẾM NGƯỢC · CÒN 9 BÀN',
	w1: 'Ronaldo',
	w2: '991 bàn!',
	r1: 'Chạm 1.000 rồi',
	r2: 'có dừng lại?',
	strip: 'TRANH CÃI OPTA 990 VS 991',
	fig: 'cr9/cr9_ronaldo_alnassr.png',
	foot1: 'Cứ 5 chạm bóng là 1 cú sút',
	foot2: 'ở tuổi 41!',
};

const MUP_THUMB_PROPS: ThumbProps = {
	variant: 'tactical',
	accent: '#DA291C',
	kicker: 'HẠNG 19 · 41,3% XUỐNG HẠNG',
	w1: 'Man United',
	w2: 'sụp đổ!',
	r1: 'Pochettino hay',
	r2: 'hàng thủ 4 năm?',
	strip: '18 TRẬN KHÔNG SẠCH LƯỚI',
	fig: 'mup/mup_pochettino.png',
	foot1: 'Báo động đỏ',
	foot2: 'trước đại chiến Arsenal',
};

const MCI_THUMB_PROPS: ThumbProps = {
	variant: 'versus',
	accent: '#1E6091',
	accent2: '#7F1D1D',
	kicker: 'MAN CITY · 19/12/2026',
	w1: 'Haaland',
	w2: 'vs Gigio',
	r1: '151 G+A',
	r2: '· 5 lỗi?',
	strip: 'THIÊN TÀI HAY THẢM HỌA?',
	fig: 'mci/mci_haaland.png',
	fig2: 'mci/mci_donnarumma.png',
	foot1: 'Cùng một trận thắng Hull 2–1,',
	foot2: 'hai thái cực điên rồ!',
};

const RPH_THUMB_PROPS: ThumbProps = {
	variant: 'navy',
	accent: '#A50044',
	kicker: 'BARCELONA · 20/12/2026',
	w1: 'Raphinha',
	w2: '43 bàn!',
	r1: 'Hạ Neymar,',
	r2: 'chờ Messi?',
	strip: 'CÚ XOAY TRỤC SỐ 9 ẢO',
	fig: 'rph/rph_raphinha.png',
	foot1: '24 bàn / 17 trận La Liga',
	foot2: '— 2,4 cú sút mỗi bàn!',
};

const LAZ_THUMB_PROPS: ThumbProps = {
	variant: 'bignum',
	bigStat: '42',
	accent: '#2B7BBB',
	kicker: 'SERIE A · BẤT BẠI 16 TRẬN',
	w1: 'Gattuso',
	w2: 'lên đỉnh!',
	r1: 'Thiên tài',
	r2: 'hay ăn may?',
	strip: '40 BÀN · NGANG JUVE 1949',
	fig: 'laz/laz_gattuso.png',
	foot1: 'Siêu cúp Ý',
	foot2: 'vs Inter',
};

const CAV_THUMB_PROPS: ThumbProps = {
	variant: 'paper',
	accent: '#670E36',
	kicker: 'NGOẠI HẠNG ANH · 10 NGƯỜI',
	w1: 'Chelsea',
	w2: 'vỡ trận!',
	r1: '29 bàn thua,',
	r2: 'tệ nhất 48 năm!',
	strip: 'VILLA 12 TRẬN BẤT BẠI',
	fig: 'cav/cav_alysson.png',
	foot1: 'Thua 0–2 ngay sân nhà:',
	foot2: 'lỗi Alonso hay mua sắm?',
};


const RMV_THUMB_PROPS: ThumbProps = {
	variant: 'tactical',
	accent: '#FEBE10',
	kicker: 'REAL MADRID · MOURINHO',
	w1: '“Đau lòng',
	w2: 'lắm!”',
	r1: 'Cất số 7,',
	r2: 'thắng 8/8!',
	strip: 'LUẬT HAI CHIỀU MỚI',
	fig: 'rmv/rmv_vinicius.png',
	foot1: 'HĐ 2032 không còn là',
	foot2: 'tấm vé miễn tử!',
};

const LIV_THUMB_PROPS: ThumbProps = {
	variant: 'versus',
	accent: '#C8102E',
	accent2: '#0F4C5C',
	kicker: 'NGOẠI HẠNG ANH · 24/12/2026',
	w1: 'Salah',
	w2: 'vs £364M',
	r1: '23 bàn',
	r2: '· 16 vòng?',
	strip: 'GAKPO CỨU BỘ BA TRĂM TRIỆU',
	fig: 'liv/liv_salah.png',
	fig2: 'liv/liv_isak.png',
	foot1: '12.000 tỷ cho 3 ngôi sao,',
	foot2: 'kẻ suýt bị bán lại hay nhất!',
};

const HUL_THUMB_PROPS: ThumbProps = {
	variant: 'navy',
	accent: '#E08E00',
	kicker: '31,5% BÓNG · HẠNG 9 PL',
	w1: 'Hull City',
	w2: 'phá luật!',
	r1: 'Cản 81%,',
	r2: 'hạ cả MU!',
	strip: 'BÍ ẨN BẦY HỔ',
	fig: 'hul/hul_tzolakis.png',
	foot1: 'Bất bại sân nhà MKM',
	foot2: '— trước Boxing Day!',
};

const MOY_THUMB_PROPS: ThumbProps = {
	variant: 'bignum',
	bigStat: '600',
	accent: '#2563EB',
	kicker: 'BOXING DAY · 26/12/2026',
	w1: 'Moyes',
	w2: 'vỡ mộng!',
	r1: 'Ai phải',
	r2: 'ra đi?',
	strip: '0 CUỘC GỌI · 2 NĂM',
	fig: 'moy/moy_moyes.png',
	foot1: 'Thua Sunderland',
	foot2: '0–2!',
};

const HKN_THUMB_PROPS: ThumbProps = {
	variant: 'paper',
	accent: '#DC052D',
	kicker: 'QUẢ BÓNG VÀNG · 2026',
	w1: 'Harry Kane',
	w2: '73 bàn!',
	r1: 'Đỉnh hay bẫy?',
	strip: '1.055 VS 1.027 (+28)',
	fig: 'hkn/hkn_kane.png',
	foot1: 'Mất Kane, Bayern tụt',
	foot2: 'hạng 4 Bundesliga!',
};

const PSG_THUMB_PROPS: ThumbProps = {
	variant: 'tactical',
	accent: '#FF5C6C',
	kicker: 'PSG · 2 C1 LIỀN',
	w1: 'Mất MNM,',
	w2: 'ăn 2 C1!',
	r1: 'Quét 5 giải',
	r2: 'tại Dubai!',
	strip: '4-3-3 ENRIQUE',
	fig: 'psg/psg_vitinha.png',
	foot1: 'Tập thể đánh bại',
	foot2: 'đế chế siêu sao!',
};

const MSI_THUMB_PROPS: ThumbProps = {
	variant: 'versus',
	accent: '#E84D8A',
	accent2: '#12264A',
	kicker: '62 G+A · TUỔI 39',
	w1: 'Messi',
	w2: 'vs Mbappé',
	r1: '62 vs 60!',
	strip: 'KỲ TÍCH HAY DO MLS?',
	fig: 'msi/msi_messi_miami.png',
	fig2: 'yml/yml_mbappe.png',
	foot1: 'Rời châu Âu 3 năm,',
	foot2: 'vẫn vượt cả thế hệ mới!',
};

const LEE_THUMB_PROPS: ThumbProps = {
	variant: 'navy',
	accent: '#D48806',
	kicker: '£0 · 17 BÀN NĂM 2026',
	w1: 'Bản HĐ',
	w2: 'miễn phí!',
	r1: '17 bàn =',
	r2: '4 năm!',
	strip: 'LEEDS HẠ HULL 5–0',
	fig: 'lee/lee_dcl.png',
	foot1: 'Kẻ hết thời ở Everton',
	foot2: 'giờ chỉ kém Haaland!',
};

const TOT_THUMB_PROPS: ThumbProps = {
	variant: 'bignum',
	bigStat: '7%',
	accent: '#4F6BED',
	kicker: '£300M+ · 271 CÚ SÚT',
	w1: 'Spurs',
	w2: 'thất bại?',
	r1: '19 bàn ·',
	r2: 'hạng 15!',
	strip: 'THỦ #4 · xPTS #6',
	fig: 'tot/tot_de_zerbi.png',
	foot1: 'Kém Top 4',
	foot2: '1 điểm!',
};

const NAP_THUMB_PROPS: ThumbProps = {
	variant: 'paper',
	accent: '#0077C8',
	kicker: '100 NĂM · ÁC MỘNG SERIE A',
	w1: 'De Bruyne',
	w2: 'bị đuổi?',
	r1: 'Giá €5 triệu?',
	strip: 'HẠNG 10 · -21Đ LAZIO',
	fig: 'nap/nap_de_bruyne.png',
	foot1: 'ĐKVĐ năm 100 tuổi',
	foot2: 'sao tan vỡ nhanh thế?',
};

export const Root: React.FC = () => <>
  <Composition id="MUL" component={MULVideo} durationInFrames={Math.round(MUL_DUR*30)} fps={30} width={1920} height={1080} />
  <Composition id="MU2" component={MU2Video} durationInFrames={Math.round(MU2_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="MUT" component={MUTVideo} durationInFrames={Math.round(MUT_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="MUV" component={MUVVideo} durationInFrames={Math.round(MUV_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="MUI" component={MUIVideo} durationInFrames={Math.round(MUI_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="ARS" component={ARSVideo} durationInFrames={Math.round(ARS_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="BHA" component={BHAVideo} durationInFrames={Math.round(BHA_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="YML" component={YMLVideo} durationInFrames={Math.round(YML_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="CR9" component={CR9Video} durationInFrames={Math.round(CR9_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="MUP" component={MUPVideo} durationInFrames={Math.round(MUP_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="MCI" component={MCIVideo} durationInFrames={Math.round(MCI_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="RPH" component={RPHVideo} durationInFrames={Math.round(RPH_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="LAZ" component={LAZVideo} durationInFrames={Math.round(LAZ_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="CAV" component={CAVVideo} durationInFrames={Math.round(CAV_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="RMV" component={RMVVideo} durationInFrames={Math.round(RMV_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="LIV" component={LIVVideo} durationInFrames={Math.round(LIV_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="HUL" component={HULVideo} durationInFrames={Math.round(HUL_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="MOY" component={MOYVideo} durationInFrames={Math.round(MOY_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="HKN" component={HKNVideo} durationInFrames={Math.round(HKN_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="PSG" component={PSGVideo} durationInFrames={Math.round(PSG_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="MSI" component={MSIVideo} durationInFrames={Math.round(MSI_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="LEE" component={LEEVideo} durationInFrames={Math.round(LEE_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="TOT" component={TOTVideo} durationInFrames={Math.round(TOT_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="NAP" component={NAPVideo} durationInFrames={Math.round(NAP_DUR*30)} fps={30} width={1080} height={1920} />
  <Still id="TH-ARS-3x4" component={Thumb} width={1080} height={1440} defaultProps={ARS_THUMB_PROPS} />
  <Still id="TH-ARS-9x16" component={Thumb} width={1080} height={1920} defaultProps={ARS_THUMB_PROPS} />
  <Still id="TH-BHA-3x4" component={Thumb} width={1080} height={1440} defaultProps={BHA_THUMB_PROPS} />
  <Still id="TH-BHA-9x16" component={Thumb} width={1080} height={1920} defaultProps={BHA_THUMB_PROPS} />
  <Still id="TH-YML-3x4" component={Thumb} width={1080} height={1440} defaultProps={YML_THUMB_PROPS} />
  <Still id="TH-YML-9x16" component={Thumb} width={1080} height={1920} defaultProps={YML_THUMB_PROPS} />
  <Still id="TH-CR9-3x4" component={Thumb} width={1080} height={1440} defaultProps={CR9_THUMB_PROPS} />
  <Still id="TH-CR9-9x16" component={Thumb} width={1080} height={1920} defaultProps={CR9_THUMB_PROPS} />
  <Still id="TH-MUP-3x4" component={Thumb} width={1080} height={1440} defaultProps={MUP_THUMB_PROPS} />
  <Still id="TH-MUP-9x16" component={Thumb} width={1080} height={1920} defaultProps={MUP_THUMB_PROPS} />
  <Still id="TH-MCI-3x4" component={Thumb} width={1080} height={1440} defaultProps={MCI_THUMB_PROPS} />
  <Still id="TH-MCI-9x16" component={Thumb} width={1080} height={1920} defaultProps={MCI_THUMB_PROPS} />
  <Still id="TH-RPH-3x4" component={Thumb} width={1080} height={1440} defaultProps={RPH_THUMB_PROPS} />
  <Still id="TH-RPH-9x16" component={Thumb} width={1080} height={1920} defaultProps={RPH_THUMB_PROPS} />
  <Still id="TH-LAZ-3x4" component={Thumb} width={1080} height={1440} defaultProps={LAZ_THUMB_PROPS} />
  <Still id="TH-LAZ-9x16" component={Thumb} width={1080} height={1920} defaultProps={LAZ_THUMB_PROPS} />
  <Still id="TH-CAV-3x4" component={Thumb} width={1080} height={1440} defaultProps={CAV_THUMB_PROPS} />
  <Still id="TH-CAV-9x16" component={Thumb} width={1080} height={1920} defaultProps={CAV_THUMB_PROPS} />
  <Still id="TH-RMV-3x4" component={Thumb} width={1080} height={1440} defaultProps={RMV_THUMB_PROPS} />
  <Still id="TH-RMV-9x16" component={Thumb} width={1080} height={1920} defaultProps={RMV_THUMB_PROPS} />
  <Still id="TH-LIV-3x4" component={Thumb} width={1080} height={1440} defaultProps={LIV_THUMB_PROPS} />
  <Still id="TH-LIV-9x16" component={Thumb} width={1080} height={1920} defaultProps={LIV_THUMB_PROPS} />
  <Still id="TH-HUL-3x4" component={Thumb} width={1080} height={1440} defaultProps={HUL_THUMB_PROPS} />
  <Still id="TH-HUL-9x16" component={Thumb} width={1080} height={1920} defaultProps={HUL_THUMB_PROPS} />
  <Still id="TH-MOY-3x4" component={Thumb} width={1080} height={1440} defaultProps={MOY_THUMB_PROPS} />
  <Still id="TH-MOY-9x16" component={Thumb} width={1080} height={1920} defaultProps={MOY_THUMB_PROPS} />
  <Still id="TH-HKN-3x4" component={Thumb} width={1080} height={1440} defaultProps={HKN_THUMB_PROPS} />
  <Still id="TH-HKN-9x16" component={Thumb} width={1080} height={1920} defaultProps={HKN_THUMB_PROPS} />
  <Still id="TH-PSG-3x4" component={Thumb} width={1080} height={1440} defaultProps={PSG_THUMB_PROPS} />
  <Still id="TH-PSG-9x16" component={Thumb} width={1080} height={1920} defaultProps={PSG_THUMB_PROPS} />
  <Still id="TH-MSI-3x4" component={Thumb} width={1080} height={1440} defaultProps={MSI_THUMB_PROPS} />
  <Still id="TH-MSI-9x16" component={Thumb} width={1080} height={1920} defaultProps={MSI_THUMB_PROPS} />
  <Still id="TH-LEE-3x4" component={Thumb} width={1080} height={1440} defaultProps={LEE_THUMB_PROPS} />
  <Still id="TH-LEE-9x16" component={Thumb} width={1080} height={1920} defaultProps={LEE_THUMB_PROPS} />
  <Still id="TH-TOT-3x4" component={Thumb} width={1080} height={1440} defaultProps={TOT_THUMB_PROPS} />
  <Still id="TH-TOT-9x16" component={Thumb} width={1080} height={1920} defaultProps={TOT_THUMB_PROPS} />
  <Still id="TH-NAP-3x4" component={Thumb} width={1080} height={1440} defaultProps={NAP_THUMB_PROPS} />
  <Still id="TH-NAP-9x16" component={Thumb} width={1080} height={1920} defaultProps={NAP_THUMB_PROPS} />
</>;
