
import "./globals.css";
import { inter } from "./ui/fonts";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className={`${inter.className} antialiased bg-stone-950 text-stone-300`} >{children}</body>
    </html>
  );
}
