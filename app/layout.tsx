import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Polyana Fernandes | Psicóloga — CRP-12/31572',
  description:
    'Conheça o trabalho de Polyana Fernandes, psicóloga com abordagem em Terapia Cognitivo-Comportamental (TCC). Entre em contato.',
  openGraph: {
    title: 'Polyana Fernandes | Psicóloga — CRP-12/31572',
    description:
      'Conheça o trabalho de Polyana Fernandes, psicóloga com abordagem em Terapia Cognitivo-Comportamental (TCC). Entre em contato.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Polyana Fernandes | Psicóloga — CRP-12/31572',
    description:
      'Conheça o trabalho de Polyana Fernandes, psicóloga com abordagem em Terapia Cognitivo-Comportamental (TCC). Entre em contato.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
