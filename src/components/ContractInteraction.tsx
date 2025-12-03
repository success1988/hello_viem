import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract } from 'wagmi'
import { parseEther, formatEther } from 'viem'
import { useState } from 'react'

// 示例：ERC20 代币合约 ABI（仅用于演示）
// 在实际使用中，请替换为你自己的合约 ABI 和地址
const ERC20_ABI = [
  {
    inputs: [{ name: 'account', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    name: 'transfer',
    outputs: [{ name: '', type: 'bool' }],
    stateMutability: 'nonpayable',
    type: 'function',
  },
] as const

// 示例合约地址（请替换为你的合约地址）
const CONTRACT_ADDRESS = '0x...' as `0x${string}`

function ContractInteraction() {
  const { address, isConnected } = useAccount()
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')

  // 读取合约余额
  const { data: balance, refetch } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: isConnected && !!address,
    },
  })

  // 写入合约（发送交易）
  const { data: hash, writeContract, isPending } = useWriteContract()

  // 等待交易确认
  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({
      hash,
    })

  const handleTransfer = async () => {
    if (!recipient || !amount) {
      alert('请输入接收地址和金额')
      return
    }

    try {
      writeContract({
        address: CONTRACT_ADDRESS,
        abi: ERC20_ABI,
        functionName: 'transfer',
        args: [recipient as `0x${string}`, parseEther(amount)],
      })
    } catch (error) {
      console.error('交易失败:', error)
    }
  }

  if (!isConnected) {
    return (
      <div className="contract-interaction">
        <p>请先连接钱包</p>
      </div>
    )
  }

  return (
    <div className="contract-interaction">
      <h3>智能合约交互示例</h3>
      
      <div className="contract-info">
        <div className="info-item">
          <strong>合约地址:</strong>
          <span className="address">{CONTRACT_ADDRESS}</span>
        </div>
        {balance !== undefined && (
          <div className="info-item">
            <strong>代币余额:</strong>
            <span>{formatEther(balance)}</span>
          </div>
        )}
      </div>

      <div className="transfer-form">
        <h4>转账</h4>
        <div className="form-group">
          <label>接收地址:</label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="0x..."
            className="input"
          />
        </div>
        <div className="form-group">
          <label>金额:</label>
          <input
            type="text"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.0"
            className="input"
          />
        </div>
        <button
          onClick={handleTransfer}
          disabled={isPending || isConfirming}
          className="transfer-btn"
        >
          {isPending
            ? '确认交易...'
            : isConfirming
            ? '等待确认...'
            : '发送交易'}
        </button>

        {isConfirmed && (
          <div className="success-message">
            <p>交易成功！</p>
            <p className="tx-hash">
              交易哈希: <a href={`https://etherscan.io/tx/${hash}`} target="_blank" rel="noopener noreferrer">{hash}</a>
            </p>
            <button onClick={() => refetch()} className="refresh-btn">
              刷新余额
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ContractInteraction

