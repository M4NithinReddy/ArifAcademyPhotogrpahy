import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface LoadingScreenProps {
    onLoadingComplete: () => void;
}

const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => onLoadingComplete(), 500);
                    return 100;
                }
                return prev + 2;
            });
        }, 40);

        return () => clearInterval(timer);
    }, [onLoadingComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
        >
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/30 to-background" />

            {/* Glow effect behind logo */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute w-64 h-64 bg-primary/30 rounded-full blur-3xl"
            />

            {/* Logo container */}
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10"
            >
                {/* Spinning ring */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-8 border-2 border-primary/30 rounded-full border-t-primary"
                />

                {/* Logo */}
                <motion.img
                    src="/Academylogo2.PNG"
                    alt="Arif Academy of Photography"
                    className="w-40 h-40 object-contain relative z-10"
                    animate={{
                        scale: [1, 1.05, 1],
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </motion.div>

            {/* Loading text */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mt-12 text-center relative z-10"
            >
                <h2 className="text-xl font-semibold text-foreground mb-4">
                    Arif Academy of Photography
                </h2>

                {/* Progress bar */}
                <div className="w-48 h-1 bg-secondary rounded-full overflow-hidden mx-auto">
                    <motion.div
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        style={{ width: `${progress}%` }}
                        transition={{ duration: 0.1 }}
                    />
                </div>

                <p className="text-sm text-muted-foreground mt-3">
                    Loading{progress < 100 ? "..." : " Complete!"}
                </p>
            </motion.div>
        </motion.div>
    );
};

export default LoadingScreen;
