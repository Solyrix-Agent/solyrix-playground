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
            isSelf ? "navy-400" : accentColor + "-600"
          } uppercase text-xs font-medium tracking-wide`}
        >
          {name}
        </div>
      )}
      <div
        className={`pr-4 text-${
          isSelf ? "navy-600" : accentColor + "-700"
        } text-sm leading-relaxed whitespace-pre-line`}
      >
        {message}
      </div>
    </div>
  );
};


