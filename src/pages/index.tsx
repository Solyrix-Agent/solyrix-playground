import { AnimatePresence, motion } from "framer-motion";
import { Inter } from "next/font/google";
import Head from "next/head";
import { useState } from "react";

import { PlaygroundConnect } from "@/components/PlaygroundConnect";
import Playground from "@/components/playground/Playground";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { PlaygroundToast, ToastType } from "@/components/toast/PlaygroundToast";
import { ToastProvider, useToast } from "@/components/toast/ToasterProvider";
import { ConfigProvider, useConfig } from "@/hooks/useConfig";
import { ThemeProvider } from "@/hooks/useTheme";
import { TokenSource, TokenSourceConfigurable } from "livekit-client";

// Elevenlabs-inspired theme colors with violet/purple primary
const themeColors = [
  "primary",
  "violet",
  "purple",
  "cyan",
  "emerald",
  "rose",
  "amber",
];

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <ConfigProvider>
          <HomeInner />
        </ConfigProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export function HomeInner() {
  const { config } = useConfig();
  const { toastMessage, setToastMessage } = useToast();
  const [autoConnect, setAutoConnect] = useState(false);
  const [tokenSource, setTokenSource] = useState<
    TokenSourceConfigurable | undefined
  >(() => {
    if (process.env.NEXT_PUBLIC_LIVEKIT_URL) {
      return TokenSource.endpoint("/api/token");
    }
    return undefined;
  });

  return (
    <>
      <Head>
        <title>Solyrix Playground</title>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
        />
        <meta
          property="og:image"
          content="/meta.png"
        />
        <meta property="og:image:width" content="1400" />
        <meta property="og:image:height" content="800" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="relative flex flex-col justify-center px-4 items-center h-full w-full bg-theme-primary overflow-hidden">
        {/* Aceternity Grid Background - Only on connection screen */}
        {!tokenSource && (
          <>
            <div className="absolute inset-0 w-full h-full bg-grid-small pointer-events-none"></div>
            <div className="absolute inset-0 w-full h-full bg-theme-primary [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] pointer-events-none"></div>
          </>
        )}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              className="left-0 right-0 top-0 absolute z-10"
              initial={{ opacity: 0, translateY: -50 }}
              animate={{ opacity: 1, translateY: 0 }}
              exit={{ opacity: 0, translateY: -50 }}
            >
              <PlaygroundToast />
            </motion.div>
          )}
        </AnimatePresence>
        {tokenSource ? (
          <Playground
            themeColors={themeColors}
            tokenSource={tokenSource}
            autoConnect={autoConnect}
          />
        ) : (
          <PlaygroundConnect
            accentColor={themeColors[0]}
            onConnectClicked={(tokenSource, shouldAutoConnect) => {
              setTokenSource(tokenSource);
              if (shouldAutoConnect) {
                setAutoConnect(true);
              }
            }}
          />
        )}
        <ThemeToggle />
      </main>
    </>
  );
}
