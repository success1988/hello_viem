import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { config } from './config/wagmi'
import WalletConnect from './components/WalletConnect'
import ContractInteraction from './components/ContractInteraction'
import './index.css'

const queryClient = new QueryClient()

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <div className="app">
          <header className="app-header">
            <h1>Hello Viem - 钱包连接与智能合约交互</h1>
          </header>
          <main className="app-main">
            <WalletConnect />
            <div style={{ marginTop: '2rem' }}>
              <ContractInteraction />
            </div>
          </main>
        </div>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

export default App

