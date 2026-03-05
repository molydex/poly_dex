 "use client";

import { useEffect } from "react";

declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        initData: string;
        initDataUnsafe: unknown;
        colorScheme: "light" | "dark";
        ready: () => void;
        expand: () => void;
        close: () => void;
        MainButton: {
          text: string;
          isVisible: boolean;
          setText: (text: string) => void;
          show: () => void;
          hide: () => void;
          onClick: (cb: () => void) => void;
        };
      };
    };
  }
}

type Props = {
  children: React.ReactNode;
};

export function TelegramProvider({ children }: Props) {
  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (!tg) return;

    tg.ready();
    tg.expand();

    tg.MainButton.setText("Confirm");
    tg.MainButton.show();
  }, []);

  return <>{children}</>;
}

