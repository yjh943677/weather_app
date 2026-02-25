import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "SimpleWeather - 날씨 정보 서비스",
  description:
    "직관적이고 정확한 실시간 및 주간 날씨 정보를 확인하세요. 도시 검색, 시간별/주간 예보, 즐겨찾기 기능을 제공합니다.",
  keywords: ["날씨", "기상", "예보", "weather", "forecast", "기온"],
  authors: [{ name: "SimpleWeather" }],
  openGraph: {
    title: "SimpleWeather - 날씨 정보 서비스",
    description: "직관적이고 정확한 실시간 및 주간 날씨 정보를 확인하세요",
    type: "website",
    locale: "ko_KR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
