import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useMotionValueEvent } from "framer-motion";

interface AnimatedNumberProps {
  value: number;
  suffix?: string;
  className?: string;
}

export default function AnimatedNumber({
  value,
  suffix = "",
  className,
}: AnimatedNumberProps) {
  const motionValue = useMotionValue(value);
  const spring = useSpring(motionValue, { stiffness: 300, damping: 30 });
  const [display, setDisplay] = useState(Math.round(value).toString());

  useEffect(() => {
    motionValue.set(value);
  }, [value, motionValue]);

  useMotionValueEvent(spring, "change", (latest) => {
    setDisplay(Math.round(latest).toString());
  });

  return (
    <motion.span className={className}>
      {display}
      {suffix}
    </motion.span>
  );
}
