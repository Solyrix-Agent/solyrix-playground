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
          className={`text-${
            isSelf ? "cream-600" : accentColor + "-400"
          } uppercase text-xs font-medium tracking-wide`}
        >
          {name}
        </div>
      )}
      <div
        className={`pr-4 text-${
          isSelf ? "cream-300" : accentColor + "-300"
        } text-sm leading-relaxed ${
          isSelf ? "" : "drop-shadow-" + accentColor
        } whitespace-pre-line`}
      >
        {message}
      </div>
    </div>
  );
};

