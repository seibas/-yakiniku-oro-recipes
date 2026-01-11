
import "../styles/globals.css";
import Meta from "../components/Meta";

import { useState, useEffect } from "react";
import Landing from "../components/Landing";
import { AnimatePresence, motion } from "framer-motion";

export default function App({ Component, pageProps }) {
	const [entered, setEntered] = useState(false);

	// Optionally, skip landing if user already entered in this session
	useEffect(() => {
		if (typeof window !== "undefined" && window.sessionStorage.getItem("entered")) {
			setEntered(true);
		}
	}, []);

	const handleEnter = () => {
		setEntered(true);
		if (typeof window !== "undefined") {
			window.sessionStorage.setItem("entered", "1");
		}
	};

	return (
		<>
			<Meta />
			<AnimatePresence mode="wait" initial={false}>
				{!entered ? (
					<motion.div
						key="landing"
						initial={{ opacity: 1 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.65, 0, 0.35, 1] } }}
						style={{ position: "fixed", inset: 0, zIndex: 1000 }}
					>
						<Landing onEnter={handleEnter} />
					</motion.div>
				) : (
					<motion.div
						key="main"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1, transition: { duration: 0.8, ease: [0.65, 0, 0.35, 1] } }}
						exit={{ opacity: 0 }}
						style={{ minHeight: "100vh" }}
					>
						<Component {...pageProps} />
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
