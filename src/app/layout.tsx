import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "PenguinFinance 🐧 - Quản Lý Tài Chính Cá Nhân",
  description: "Ứng dụng quản lý tài chính cá nhân thông minh với mascot chim cánh cụt dễ thương. Theo dõi thu chi, lập ngân sách, và đạt mục tiêu tiết kiệm.",
  keywords: ["tài chính cá nhân", "quản lý chi tiêu", "tiết kiệm", "ngân sách", "penguin finance"],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐧</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
