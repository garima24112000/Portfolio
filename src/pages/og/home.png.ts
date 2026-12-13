import sharp from "sharp";
import { profile } from "../../data/profile";
import { box, image, ogColors, ogResponse } from "../../lib/og";

const WIDTH = 316;
const HEIGHT = 395;

export async function GET() {
  const portrait = await sharp("src/assets/profile/pic06.png")
    .resize(WIDTH * 2, HEIGHT * 2, { fit: "cover" })
    .jpeg({ quality: 90 })
    .toBuffer();
  const [first, second] = profile.hero.heading;

  return ogResponse(
    box(
      { flexDirection: "column", justifyContent: "center", flexGrow: 1 },
      box({ fontSize: 36, fontWeight: 400, color: ogColors.muted }, profile.name),
      box(
        { flexDirection: "column", marginTop: 24, fontSize: 52, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.12 },
        box({}, first),
        box({ color: ogColors.lavender }, second),
      ),
      box({ marginTop: 36, fontFamily: "JetBrains Mono", fontSize: 24, color: ogColors.ivory }, profile.seo.jobTitle),
    ),
    box(
      { position: "relative", alignSelf: "center", width: WIDTH + 14, height: HEIGHT + 14, flexShrink: 0 },
      box({
        position: "absolute",
        left: 14,
        top: 14,
        width: WIDTH,
        height: HEIGHT,
        border: `2px solid ${ogColors.lavender}`,
        borderRadius: 18,
      }),
      image(`data:image/jpeg;base64,${portrait.toString("base64")}`, WIDTH, HEIGHT, {
        position: "absolute",
        left: 0,
        top: 0,
        borderRadius: 18,
      }),
    ),
  );
}
