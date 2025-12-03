import { createConfig, http } from 'wagmi'
import { mainnet, sepolia } from 'wagmi/chains'
import { defineChain } from 'viem'
import { injected, metaMask } from 'wagmi/connectors'

// 如果需要使用 WalletConnect，请取消下面的注释并设置你的 projectId
// import { walletConnect } from 'wagmi/connectors'
// const projectId = 'YOUR_PROJECT_ID' // 从 https://cloud.walletconnect.com 获取

// 定义本地 Anvil 网络
// 注意：如果从 Windows 访问，使用 WSL IP 地址；如果从 WSL 内部访问，使用 localhost
const anvil = defineChain({
  id: 31337,
  name: 'Anvil',
  nativeCurrency: {
    decimals: 18,
    name: 'Ether',
    symbol: 'ETH',
  },
  rpcUrls: {
    default: {
      http: ['http://172.24.145.180:8545'], // 使用 WSL IP 地址，从 Windows 访问
      // http: ['http://localhost:8545'], // 如果从 WSL 内部访问，使用这个
    },
  },
})

export const config = createConfig({
  chains: [anvil, mainnet, sepolia],
  connectors: [
    injected(),
    metaMask(),
    // walletConnect({ projectId }), // 取消注释以启用 WalletConnect
  ],
  transports: {
    [anvil.id]: http(),
    [mainnet.id]: http(),
    [sepolia.id]: http(),
  },
})

declare module 'wagmi' {
  interface Register {
    config: typeof config
  }
}

