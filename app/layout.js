import "./globals.css";

export const metadata = {
  title: "Muhammad Amjad | Software & App Developer",
  description:
    "Software and app developer building reliable web platforms, mobile experiences, and scalable digital products.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
