import { motion } from "framer-motion";
import { bounce } from "../bounce";

type Props = {
  children: string;
  icon: string;
  tilt?: number;
};

const iconVariants = {
  rest: { opacity: 0, scale: 0.4, y: 4, rotate: 0, x: "-50%" },
  hover: (tilt: number) => ({
    opacity: 1,
    scale: 1,
    y: "24px",
    rotate: tilt,
    x: "10%",
  }),
};

// An underlined word that pops up a decorative icon above it on hover.
export default function HoverIconWord({ children, icon, tilt = 8 }: Props) {
  return (
    <motion.a
      className="relative inline-block"
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      {children}
      <motion.img
        src={icon}
        alt=""
        custom={tilt}
        variants={iconVariants}
        transition={bounce}
        className="absolute bottom-full left-1/2 z-10 h-20 w-20 max-w-none object-contain pointer-events-none"
      />
    </motion.a>
  );
}
