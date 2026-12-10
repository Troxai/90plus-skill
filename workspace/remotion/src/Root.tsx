import React from 'react';
import {Composition, Still} from 'remotion';
import {MU2Video, MU2_DUR} from './MU2';
import {MULVideo, MUL_DUR} from './MUL';
import {MUTVideo, MUT_DUR} from './MUT';
import {MUVVideo, MUV_DUR} from './MUV';
import {MUIVideo, MUI_DUR} from './MUI';
import {ARSVideo, ARS_DUR} from './ARS';
import {Thumb} from './Thumbs';
// Khuôn mẫu kênh 90+. Video mới: copy MUL.tsx (16:9) hoặc MU2.tsx (9:16) → <EP>.tsx, ảnh vào public/<ep>/, thêm Composition ở đây.
// CRV.tsx = ví dụ hoàn chỉnh một video dọc có BigNum (tham khảo code, không đăng ký vì không kèm ảnh/âm thanh của tập đó).
export const Root: React.FC = () => <>
  <Composition id="MUL" component={MULVideo} durationInFrames={Math.round(MUL_DUR*30)} fps={30} width={1920} height={1080} />
  <Composition id="MU2" component={MU2Video} durationInFrames={Math.round(MU2_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="MUT" component={MUTVideo} durationInFrames={Math.round(MUT_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="MUV" component={MUVVideo} durationInFrames={Math.round(MUV_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="MUI" component={MUIVideo} durationInFrames={Math.round(MUI_DUR*30)} fps={30} width={1080} height={1920} />
  <Composition id="ARS" component={ARSVideo} durationInFrames={Math.round(ARS_DUR*30)} fps={30} width={1080} height={1920} />
  <Still id="TH-MAU" component={Thumb} width={1080} height={1920} defaultProps={{kicker: 'KÊNH 90+ · THUMBNAIL MẪU', l1: 'Dòng tiêu đề 1,', l2: 'dòng tiêu đề 2', figs: []}} />
</>;
