import { PlaygroundConnectProps } from "@/lib/types";
import { TokenSource, TokenSourceConfigurable } from "livekit-client";
import { useState } from "react";
import { CLOUD_ENABLED, CloudConnect } from "../cloud/CloudConnect";
import { Button } from "./button/Button";

const ConnectTab = ({ active, onClick, children }: any) => {
  let className = "px-4 py-2 text-sm font-medium transition-all duration-300 relative";

  if (active) {
    className += " text-primary-400 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary-500";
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
    <div className="fixed inset-0 flex items-center justify-center px-4">
      <div className="w-full max-w-[520px]">
        <div className="overflow-hidden rounded-2xl border border-theme-secondary bg-theme-panel">

          {/* Header */}
          <div className="px-8 py-7 border-b border-theme-secondary">
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <div className="space-y-1">
                <h1 className="text-2xl font-semibold tracking-tight text-theme-primary">
                  Solyrix Playground
                </h1>
                <p className="text-sm text-theme-muted">
                  Test and connect your agents securely.
                </p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          {CLOUD_ENABLED && (
            <div className="px-6 pt-3 pb-2 border-b border-theme-secondary bg-gradient-to-b from-primary-500/5 to-transparent">
              <div className="flex gap-2 justify-center">
                <ConnectTab
                  active={showCloud}
                  onClick={() => setShowCloud(true)}
                >
                  LiveKit Cloud
                </ConnectTab>

                <ConnectTab
                  active={!showCloud}
                  onClick={() => setShowCloud(false)}
                >
                  Manual
                </ConnectTab>
              </div>
            </div>
          )}

          {/* Body */}
          <div className="p-6 sm:p-7">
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

        {/* Footer note (optional, adds professionalism) */}
        <p className="mt-4 text-center text-xs text-theme-muted">
          By connecting, you agree to Solyrix usage policy.
        </p>
      </div>
    </div>
  );
};
