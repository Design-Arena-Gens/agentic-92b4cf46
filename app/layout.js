export const metadata = {
  title: 'كلب يجري في الشارع - Dog Running Video',
  description: 'فيديو لكلب يجري في الشارع - A dog running in the street',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, padding: 0, fontFamily: 'Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
