// components/ui/MotionWrappers.tsx
"use client";

import { motion, HTMLMotionProps } from "framer-motion";

export function MotionDiv(props: HTMLMotionProps<"div">) {
	return <motion.div {...props}>{props.children}</motion.div>;
}
