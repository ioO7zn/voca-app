import "./globals.css"; // これを忘れると見た目が真っ白になります

export const metadata = {
  title: "ボカロ検索アプリ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <meta name="referrer" content="no-referrer" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
