import { PlaygroundConnectProps } from "@/lib/types";
import { TokenSource, TokenSourceConfigurable } from "livekit-client";
import { useState } from "react";
import { CLOUD_ENABLED, CloudConnect } from "../cloud/CloudConnect";
import { Button } from "./button/Button";

const ConnectTab = ({ active, onClick, children }: any) => {
  let className = "px-4 py-2 text-sm font-medium transition-all duration-300 relative";

  if (active) {
    className += " text-solyrix-400 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-solyrix-500";
  } else {
    className += " text-theme-muted hover:text-theme-secondary";
  }

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
};

const TokenConnect = ({
  accentColor,
  onConnectClicked,
}: PlaygroundConnectProps) => {
  const [loading, setLoading] = useState(false);

  const handleConnect = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          room_name: 'quickstart-room',
          participant_identity: 'quickstart-username',
        }),
      });
      const data = await response.json();
      const source = TokenSource.literal({
        serverUrl: process.env.NEXT_PUBLIC_WSS_URL || data.server_url,
        participantToken: data.participant_token,
      });
      onConnectClicked(source, true);
    } catch (error) {
      console.error('Failed to generate token:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 p-8">
      <div className="text-center space-y-2">
        <p className="text-theme-muted text-sm">Ready to connect to your agent</p>
      </div>
      <Button
        accentColor={accentColor}
        className="w-full"
        onClick={handleConnect}
        disabled={loading}
      >
        {loading ? 'Generating Token...' : 'Start Session'}
      </Button>
    </div>
  );
};

export const PlaygroundConnect = ({
  accentColor,
  onConnectClicked,
}: PlaygroundConnectProps) => {
  const [showCloud, setShowCloud] = useState(true);
  return (
    <div className="flex left-0 top-0 w-full h-full items-center justify-center text-center gap-2">
      <div className="min-h-[540px]">
        <div className="flex flex-col glass w-full max-w-[480px] rounded-2xl overflow-hidden shadow-lg">
          {/* Header with Logo */}
          <div className="relative px-10 py-8 space-y-4 border-b border-theme">
            <div className="absolute inset-0 bg-gradient-to-br from-solyrix-500/10 to-transparent pointer-events-none" />
            
            {/* Logo */}
            <div className="flex justify-center relative">
              <img src="/Logo.png" alt="Solyrix" className="h-16 w-auto" />
            </div>
            
            <div className="space-y-2 relative">
              <h1 className="text-2xl font-bold text-theme-primary">
                Connect to Solyrix
              </h1>
              <p className="text-sm text-theme-muted">
                Premium AI Voice Playground
              </p>
            </div>
          </div>
          
          {/* Tabs */}
          {CLOUD_ENABLED && (
            <div className="flex justify-center pt-2 gap-2 border-b border-theme bg-theme-panel">
              <ConnectTab
                active={showCloud}
                onClick={() => {
                  setShowCloud(true);
                }}
              >
                LiveKit Cloud
              </ConnectTab>
              <ConnectTab
                active={!showCloud}
                onClick={() => {
                  setShowCloud(false);
                }}
              >
                Manual
              </ConnectTab>
            </div>
          )}
          
          {/* Content */}
          <div className="flex flex-col bg-theme-panel flex-grow">
            {showCloud && CLOUD_ENABLED ? (
              <CloudConnect
                accentColor={accentColor}
                onConnectClicked={onConnectClicked}
              />
            ) : (
              <TokenConnect
                accentColor={accentColor}
                onConnectClicked={onConnectClicked}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
