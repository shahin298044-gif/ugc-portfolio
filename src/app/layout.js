import './globals.css';
import { portfolioData } from '@/data/portfolio';

export const metadata = {
  title: `${portfolioData.name} | UGC Ad Creator`,
  description: portfolioData.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
