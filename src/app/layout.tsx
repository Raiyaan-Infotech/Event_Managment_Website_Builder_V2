import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";
import { AppQueryProvider } from "@/components/providers/query-provider";
import { NetworkStatusGuard } from "@/components/status-pages/network-status-guard";

export const metadata: Metadata = {
  title: { default: "Event Invite Website Builder", template: "%s · Event Invite Website Builder" },
  description: "Build and publish your event company's website.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppQueryProvider>
          <ToastProvider>
            <NetworkStatusGuard>{children}</NetworkStatusGuard>
          </ToastProvider>
        </AppQueryProvider>
      </body>
    </html>
  );
}
