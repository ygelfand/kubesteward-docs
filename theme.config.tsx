import { DocsThemeConfig } from 'nextra-theme-docs'
import React from 'react'

const config: DocsThemeConfig = {
  logo: <span>KubeSteward</span>,
  project: {
    link: 'https://github.com/ygelfand/kubesteward',
  },
  docsRepositoryBase: 'https://github.com/ygelfand/kubesteward-docs/blob/main',
  footer: {
    text: 'KubeSteward Documentation',
  },
}

export default config
