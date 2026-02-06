import Image from 'next/image'
import React from 'react'

export function Hero() {
  return (
    <div className="flex flex-col-reverse md:flex-row justify-between items-center mb-10 pt-6 pb-10 border-b border-gray-200 dark:border-neutral-800">
      <div className="md:pr-5 flex-1">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          KubeSteward
        </h1>
        <p className="text-xl text-gray-600 dark:text-neutral-400">
          The Kubernetes-native gateway for secure, audited, and policy-driven infrastructure access.
        </p>
      </div>
      <div className="mb-6 md:mb-0">
        <Image src="/images/logo-transparent.png" alt="KubeSteward Logo" width={240} height={240} priority />
      </div>
    </div>
  )
}