import { forwardRef, ComponentPropsWithoutRef } from "react";
import { motion } from "framer-motion";

import { bounce, lift } from "../bounce";
import "../css/Button.css";

const variants = lift(12);

const Button = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  ({ children, ...props }, ref) => {
    return (
      <motion.div
        initial="rest"
        animate="rest"
        whileHover="hover"
        key={props.key}
        onClick={props.onClick}
        ref={ref}
        className="bg-primary-pattern bg-[length:560px] bg-repeat w-full"
      >
        <motion.div
          variants={variants}
          transition={bounce}
          className="button border-[2.5px] px-12 py-8 cursor-pointer bg-background"
        >
          {children}
        </motion.div>
      </motion.div>
    );
  }
);

export default Button;
