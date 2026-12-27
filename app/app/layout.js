export const metadata = {
  title: 'BARAKAH Wholesale',
  description: 'Wholesale marketplace',
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body style={{ margin: 0, fontFamily: 'sans-serif', background: '#0b0b0b', color: '#f5e6b3' }}>
        {children}
      </body>
    </html>
  );
}
