import { PlaygroundDeviceSelector } from "@/components/playground/PlaygroundDeviceSelector";
import type { ToggleSource } from "@livekit/components-core";
import { TrackToggle } from "@livekit/components-react";
import { Track } from "livekit-client";
import { ReactNode, useState } from "react";

type ConfigurationPanelItemProps = {
  title: string;
  children?: ReactNode;
  source?: ToggleSource;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
};

export const ConfigurationPanelItem: React.FC<ConfigurationPanelItemProps> = ({
  children,
  title,
  source,
  collapsible = false,
  defaultCollapsed = false,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);

  return (
    <div className="w-full text-theme-primary py-4 border-b border-theme-secondary relative">
      <div className="flex flex-row justify-between items-center px-4 text-[10px] uppercase tracking-[0.15em] font-semibold">
        <h3 className="text-theme-muted">{title}</h3>
        <div className="flex items-center gap-2">
          {source && (
            <span className="flex flex-row gap-2">
              <TrackToggle
                className="px-2.5 py-1 text-theme-secondary border border-theme-secondary rounded-lg hover:border-primary-500 transition-all text-xs"
                source={source}
              />
              {source === Track.Source.Camera && (
                <PlaygroundDeviceSelector kind="videoinput" />
              )}
              {source === Track.Source.Microphone && (
                <PlaygroundDeviceSelector kind="audioinput" />
              )}
            </span>
          )}
          {collapsible && (
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="text-theme-muted hover:text-theme-primary transition-colors p-1"
            >
              <svg
                className={`w-3 h-3 transform transition-transform duration-200 ${!isCollapsed ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          )}
        </div>
      </div>
      {!isCollapsed && (
        <div className="px-4 py-2 text-xs text-theme-muted leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
};
