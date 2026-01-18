import { useConfig } from "@/hooks/useConfig";
import { useTheme } from "@/hooks/useTheme";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { CheckIcon, ChevronIcon } from "./icons";

type SettingType = "inputs" | "outputs" | "chat" | "theme_color";

type SettingValue = {
  title: string;
  type: SettingType | "separator";
  key: string;
};

const settingsDropdown: SettingValue[] = [
  {
    title: "Show chat",
    type: "chat",
    key: "N/A",
  },
  {
    title: "---",
    type: "separator",
    key: "separator_1",
  },
  // {
  //   title: "Show video",
  //   type: "outputs",
  //   key: "video",
  // },
  {
    title: "Show audio",
    type: "outputs",
    key: "audio",
  },

  {
    title: "---",
    type: "separator",
    key: "separator_2",
  },
  // {
  //   title: "Enable camera",
  //   type: "inputs",
  //   key: "camera",
  // },
  {
    title: "Enable mic",
    type: "inputs",
    key: "mic",
  },
  // {
  //   title: "Allow screenshare",
  //   type: "inputs",
  //   key: "screen",
  // },
];

const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

export const SettingsDropdown = () => {
  const { config, setUserSettings } = useConfig();
  const { theme, toggleTheme } = useTheme();

  const isEnabled = (setting: SettingValue) => {
    if (setting.type === "separator" || setting.type === "theme_color")
      return false;
    if (setting.type === "chat") {
      return config.settings[setting.type];
    }

    if (setting.type === "inputs") {
      const key = setting.key as "camera" | "mic" | "screen";
      return config.settings.inputs[key];
    } else if (setting.type === "outputs") {
      const key = setting.key as "video" | "audio";
      return config.settings.outputs[key];
    }

    return false;
  };

  const toggleSetting = (setting: SettingValue) => {
    if (setting.type === "separator" || setting.type === "theme_color") return;
    const newValue = !isEnabled(setting);
    const newSettings = { ...config.settings };

    if (setting.type === "chat") {
      newSettings.chat = newValue;
    } else if (setting.type === "inputs") {
      newSettings.inputs[setting.key as "camera" | "mic" | "screen"] = newValue;
    } else if (setting.type === "outputs") {
      newSettings.outputs[setting.key as "video" | "audio"] = newValue;
    }
    setUserSettings(newSettings);
  };

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger className="group inline-flex max-h-12 items-center gap-1 rounded-md border border-theme bg-theme-secondary hover:opacity-80 p-1 pr-2 text-theme-primary my-auto text-sm pl-2 py-1 h-full transition-all">
        Settings
        <ChevronIcon />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="z-50 flex w-60 flex-col gap-0 overflow-hidden rounded border border-theme bg-theme-secondary text-theme-primary py-2 text-sm shadow-lg"
          sideOffset={5}
          collisionPadding={16}
        >
          {/* Theme Toggle */}
          <DropdownMenu.Label
            onClick={toggleTheme}
            className="flex max-w-full flex-row items-center gap-2 px-3 py-2 text-xs hover:opacity-70 cursor-pointer"
          >
            <div className="w-4 h-4 flex items-center">
              {theme === "dark" ? <MoonIcon /> : <SunIcon />}
            </div>
            <span>{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
            <div className="ml-auto px-2 py-0.5 rounded text-[10px] bg-solyrix-500/20 text-solyrix-600">
              {theme === "dark" ? "ON" : "OFF"}
            </div>
          </DropdownMenu.Label>
          
          <div className="border-t border-theme my-2" />
          
          {settingsDropdown.map((setting) => {
            if (setting.type === "separator") {
              return (
                <div
                  key={setting.key}
                  className="border-t border-theme my-2"
                />
              );
            }

            return (
              <DropdownMenu.Label
                key={setting.key}
                onClick={() => toggleSetting(setting)}
                className="flex max-w-full flex-row items-end gap-2 px-3 py-2 text-xs hover:opacity-70 cursor-pointer"
              >
                <div className="w-4 h-4 flex items-center">
                  {isEnabled(setting) && <CheckIcon />}
                </div>
                <span>{setting.title}</span>
              </DropdownMenu.Label>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
