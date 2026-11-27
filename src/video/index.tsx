import { registerRoot, Composition } from "remotion";
import { CasePromo } from "./CasePromo";
import { FPS, WIDTH, HEIGHT, DURATION_SEC } from "./data";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="CasePromo"
    component={CasePromo}
    durationInFrames={DURATION_SEC * FPS}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);

registerRoot(RemotionRoot);
