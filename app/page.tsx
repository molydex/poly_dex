import { TelegramProvider } from "../components/TelegramProvider";

export default function HomePage() {
  return (
    <TelegramProvider>
      <main className="flex min-h-screen flex-col items-center justify-center px-4 py-6">
        <section className="w-full max-w-md rounded-2xl bg-black/10 p-6 shadow-lg backdrop-blur">
          <h1 className="mb-2 text-center text-2xl font-semibold">
            Poly Dex Mini App
          </h1>
          <p className="mb-6 text-center text-sm text-white/70">
            This Next.js app is optimized to run as a Telegram Mini App. It
            automatically initializes the Telegram WebApp SDK and adapts to the
            user&apos;s theme.
          </p>
          <div className="space-y-3 text-sm">
            <div className="rounded-xl bg-black/20 px-4 py-3">
              <p className="font-medium text-white">Next steps</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-white/70">
                <li>Wire this UI to your bot via `start_param` or deeplinks.</li>
                <li>Use `window.Telegram.WebApp.initDataUnsafe` to access user data.</li>
                <li>Call your backend from here to fetch live data.</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </TelegramProvider>
  );
}

