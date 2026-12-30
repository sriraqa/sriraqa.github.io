import { useReducedMotion } from "framer-motion";

interface VideoProps {
  src: string;
  label: string;
  className?: string;
  loop?: boolean;
  autoPlay?: boolean;
}

// Plays only when pressed, unless autoPlay is set. Autoplaying videos hide the
// controls; with reduced motion on, they wait for a press and show them.
// preload="metadata" avoids downloading the whole file up front, and #t=0.001
// makes iOS Safari show the first frame.
const Video = ({
  src,
  label,
  className = "w-full",
  loop = true,
  autoPlay = false,
}: VideoProps) => {
  const reduceMotion = useReducedMotion();
  const playsItself = autoPlay && !reduceMotion;

  return (
    <video
      src={`${src}#t=0.001`}
      className={`aspect-video ${className}`}
      aria-label={label}
      preload="metadata"
      autoPlay={playsItself}
      controls={!playsItself}
      loop={loop}
      muted
      playsInline
      disablePictureInPicture
    />
  );
};

export default Video;
