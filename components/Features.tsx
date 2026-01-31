import { Card, SimpleGrid, Text, Title } from '@mantine/core'
import React from 'react'

export function Features() {
  return (
    <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg" mt="xl">
      <Card withBorder padding="lg" radius="md">
        <Title order={3} size="h4" mb="sm">🔒 Zero-Trust Access</Title>
        <Text c="dimmed">
          No more shared `kubeconfig` files or database passwords. Access is granted via RBAC and ephemeral tokens.
        </Text>
      </Card>
      
      <Card withBorder padding="lg" radius="md">
        <Title order={3} size="h4" mb="sm">📹 Granular Auditing</Title>
        <Text c="dimmed">
          Record every keystroke and SQL query. Replay sessions like a movie for compliance and security reviews.
        </Text>
      </Card>

      <Card withBorder padding="lg" radius="md">
        <Title order={3} size="h4" mb="sm">🛡️ Policy Enforcement</Title>
        <Text c="dimmed">
          Define exactly *where* users can connect (`TerminalTarget`) and *what* queries they can run (`SQLTarget`).
        </Text>
      </Card>

      <Card withBorder padding="lg" radius="md">
        <Title order={3} size="h4" mb="sm">👀 Live Collaboration</Title>
        <Text c="dimmed">
          Watch sessions in real-time. Use "Human-in-the-loop" policies to require approval for sensitive operations.
        </Text>
      </Card>
    </SimpleGrid>
  )
}