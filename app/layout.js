import './globals.css'

export const metadata = {
  title: 'E-commerce Dashboard',
  description: 'Modern e-commerce dashboard built with Next.js',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet' />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}