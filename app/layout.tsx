import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import React from 'react'
import './globals.css'

export const metadata = {
  title: 'KubeSteward Documentation',
  description: 'Secure, audited access to Kubernetes infrastructure',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pageMap = await getPageMap()
  
  const navbar = (
    <Navbar
      logo={<span>KubeSteward</span>}
      projectLink="https://github.com/ygelfand/kubesteward"
    />
  )
  const footer = <Footer>KubeSteward Documentation</Footer>

  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={navbar}
          pageMap={pageMap}
          docsRepositoryBase="https://github.com/ygelfand/kubesteward-docs/blob/main"
          footer={footer}
          sidebar={{
            defaultMenuCollapseLevel: 1,
            autoCollapse: true
          }}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
