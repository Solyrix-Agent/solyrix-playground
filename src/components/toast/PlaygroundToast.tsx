import { useToast } from "./ToasterProvider";

export type ToastType = "error" | "success" | "info";
export type ToastProps = {
  message: string;
  type: ToastType;
  onDismiss: () => void;
};

export const PlaygroundToast = () => {
  const { toastMessage, setToastMessage } = useToast();
  const colors = {
    error: { bg: "red", text: "red", border: "red" },
    success: { bg: "emerald", text: "emerald", border: "emerald" },
    info: { bg: "solyrix", text: "solyrix", border: "solyrix" },
  };
  const color = colors[toastMessage?.type || "info"];

  return (
    <div
      className={`absolute text-sm break-words px-5 pr-12 py-3 bg-white/90 backdrop-blur-lg rounded-xl border border-${color.border}-300 text-${color.text}-700 top-4 left-4 right-4 shadow-lg`}
    >
      <button
        className={`absolute right-3 top-1/2 -translate-y-1/2 border border-transparent rounded-lg p-1.5 hover:bg-${color.bg}-100 hover:text-${color.text}-800 transition-all duration-300`}
        onClick={() => {
          setToastMessage(null);
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z"
            fill="currentColor"
          />
        </svg>
      </button>
      {toastMessage?.message}
    </div>
  );
};


