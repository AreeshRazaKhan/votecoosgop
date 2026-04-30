import PropTypes from 'prop-types'

import './globals.css'

export const metadata = {
  title: '2026 Voter Guide · Coos County Republicans',
  description:
    "An independent voter's guide for the May 2026 Republican Primary in Coos County, Oregon.",
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

const RootLayout = ({ children }) => {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700;9..144,800;9..144,900&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}

RootLayout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default RootLayout
