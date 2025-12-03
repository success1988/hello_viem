import { useAccount, useConnect, useDisconnect, useBalance, useChainId } from 'wagmi'
import { formatEther } from 'viem'

function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect, connectors, isPending } = useConnect()
  const { disconnect } = useDisconnect()
  const { data: balance } = useBalance({
    address: address,
  })
  const chainId = useChainId()

  if (isConnected) {
    return (
      <div className="wallet-connected">
        <div className="wallet-info">
          <h2>钱包已连接</h2>
          <div className="info-item">
            <strong>地址:</strong> 
            <span className="address">{address}</span>
          </div>
          <div className="info-item">
            <strong>链 ID:</strong> 
            <span>{chainId}</span>
          </div>
          {balance && (
            <div className="info-item">
              <strong>余额:</strong> 
              <span>{formatEther(balance.value)} {balance.symbol}</span>
            </div>
          )}
        </div>
        <button 
          onClick={() => disconnect()} 
          className="disconnect-btn"
        >
          断开连接
        </button>
      </div>
    )
  }

  return (
    <div className="wallet-connect">
      <h2>连接钱包</h2>
      <div className="connectors">
        {connectors.map((connector) => (
          <button
            key={connector.uid}
            onClick={() => connect({ connector })}
            disabled={isPending}
            className="connect-btn"
          >
            {connector.name}
            {isPending && ' (连接中...)'}
          </button>
        ))}
      </div>
    </div>
  )
}

export default WalletConnect

