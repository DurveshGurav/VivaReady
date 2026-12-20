import './globals.css';

export const metadata = {
  title: 'VivaReady — Practical Journal + Viva Generator',
  description: 'Free open-source tool for Indian polytechnic & engineering students: paste code, get a formatted practical journal PDF and viva questions from your own code.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
