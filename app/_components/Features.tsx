import React from 'react'

export function Features() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
      <div className="p-6 rounded-lg border border-gray-200 dark:border-neutral-800 bg-transparent">
        <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">🔒 Zero-Trust Access</h3>
        <p className="text-gray-600 dark:text-neutral-400">
          No more shared `kubeconfig` files or database passwords. Access is granted via RBAC and ephemeral tokens.
        </p>
      </div>
      
      <div className="p-6 rounded-lg border border-gray-200 dark:border-neutral-800 bg-transparent">
        <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">📹 Granular Auditing</h3>
        <p className="text-gray-600 dark:text-neutral-400">
          Record every keystroke and SQL query. Replay sessions like a movie for compliance and security reviews.
        </p>
      </div>

      <div className="p-6 rounded-lg border border-gray-200 dark:border-neutral-800 bg-transparent">
        <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">🛡️ Policy Enforcement</h3>
        <p className="text-gray-600 dark:text-neutral-400">
          Define exactly *where* users can connect (`TerminalTarget`) and *what* queries they can run (`SQLTarget`).
        </p>
      </div>

      <div className="p-6 rounded-lg border border-gray-200 dark:border-neutral-800 bg-transparent">
        <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">👀 Live Collaboration</h3>
        <p className="text-gray-600 dark:text-neutral-400">
          Watch sessions in real-time. Use "Human-in-the-loop" policies to require approval for sensitive operations.
        </p>
      </div>
    </div>
  )
}
