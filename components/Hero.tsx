import { Box,Flex, Text, Title } from '@mantine/core'
import Image from 'next/image'
import React from 'react'

export function Hero() {
  return (
    <Flex 
      direction={{ base: 'column-reverse', md: 'row' }} 
      justify="space-between" 
      align="center" 
      mb={40} 
      pt={24} 
      pb={40}
      style={{ borderBottom: '1px solid var(--mantine-color-default-border)' }}
    >
      <Box pr={{ md: 20 }} style={{ flex: 1 }}>
        <Title order={1} mb="md" style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-1px' }}>
          KubeSteward
        </Title>
        <Text size="xl" c="dimmed">
          The Kubernetes-native gateway for secure, audited, and policy-driven infrastructure access.
        </Text>
      </Box>
      <Box mb={{ base: 24, md: 0 }}>
        <Image src="/images/logo-transparent.png" alt="KubeSteward Logo" width={240} height={240} priority />
      </Box>
    </Flex>
  )
}
