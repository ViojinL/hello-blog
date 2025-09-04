import type { Metadata } from "next";

import "./styles/globals.css";

export const metadata: Metadata = {
  title: "我的个人博客",
  description: "分享技术、生活与思考",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
     <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
