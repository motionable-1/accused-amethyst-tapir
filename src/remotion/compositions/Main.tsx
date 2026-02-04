import { AbsoluteFill, Artifact, useCurrentFrame } from "remotion";
import { TextAnimation } from "../library/components/text/TextAnimation";
import { loadFont } from "@remotion/google-fonts/Inter";

// This re-runs on every HMR update of this file
const hmrKey = Date.now();

export const Main: React.FC = () => {
  const { fontFamily } = loadFont();
  const frame = useCurrentFrame();

  return (
    <>
      {/* Leave this here to generate a thumbnail */}
      {frame === 0 && (
        <Artifact content={Artifact.Thumbnail} filename="thumbnail.jpeg" />
      )}
      <AbsoluteFill className="flex items-center justify-center bg-neutral-950">
        <TextAnimation
          key={hmrKey}
          className="text-8xl font-black uppercase tracking-wider text-red-500"
          style={{ fontFamily }}
          createTimeline={({ textRef, tl, SplitText }) => {
            const splitText = new SplitText(textRef.current, {
              type: "chars",
              charsClass: "char",
            });

            // Entrée dynamique avec effet de rebond
            tl.fromTo(
              splitText.chars,
              {
                opacity: 0,
                scale: 0,
                rotationY: -180,
              },
              {
                opacity: 1,
                scale: 1,
                rotationY: 0,
                duration: 0.6,
                stagger: 0.08,
                ease: "back.out(2)",
              },
            );

            // Effet de pulsation subtile
            tl.to(
              splitText.chars,
              {
                scale: 1.05,
                duration: 0.3,
                stagger: 0.03,
                yoyo: true,
                repeat: 1,
                ease: "power2.inOut",
              },
              "+=0.3",
            );

            // Léger effet de brillance
            tl.to(
              splitText.chars,
              {
                textShadow:
                  "0 0 30px rgba(239, 68, 68, 0.8), 0 0 60px rgba(239, 68, 68, 0.4)",
                duration: 0.5,
                stagger: 0.05,
                ease: "power2.out",
              },
              "-=0.5",
            );

            return tl;
          }}
        >
          PASSION
        </TextAnimation>
      </AbsoluteFill>
    </>
  );
};
