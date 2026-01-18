type ChatMessageProps = {
  message: string;
  accentColor: string;
  name: string;
  isSelf: boolean;
  hideName?: boolean;
};

export const ChatMessage = ({
  name,
  message,
  accentColor,
  isSelf,
  hideName,
}: ChatMessageProps) => {
  return (
    <div className={`flex flex-col gap-1.5 ${hideName ? "pt-1" : "pt-5"}`}>
      {!hideName && (
        <div
          className={`text-${isSelf ? "gray-400" : accentColor + "-400"
            } uppercase text-xs font-semibold tracking-wide`}
        >
          {name}
        </div>
      )}
      <div
        className={`pr-4 text-${isSelf ? "gray-300" : "theme-secondary"
          } text-sm leading-relaxed whitespace-pre-line`}
      >
        {message}
      </div>
    </div>
  );
};


