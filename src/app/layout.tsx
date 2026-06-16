import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Taro.AI - 신비로운 잼민이 타로 마스터',
  description: 'AI가 당신의 고민을 잼민이 스타일로 유쾌하게 해석해 드립니다.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        {children}
      </body>
    </html>
  );
}
