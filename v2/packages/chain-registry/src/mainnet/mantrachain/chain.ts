import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chainName: 'mantrachain',
  status: 'live',
  networkType: 'mainnet',
  prettyName: 'MANTRA',
  chainType: 'cosmos',
  chainId: 'mantra-1',
  bech32Prefix: 'mantra',
  daemonName: 'mantrachaind',
  nodeHome: '$HOME/.mantrachain',
  keyAlgos: ['ethsecp256k1'],
  extraCodecs: ['ethermint'],
  slip44: 60,
  fees: {
    feeTokens: [{
        denom: 'amantra',
        fixedMinGasPrice: 40000000000,
        lowGasPrice: 40000000000,
        averageGasPrice: 80000000000,
        highGasPrice: 120000000000
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'amantra'
      }],
    lockDuration: {
      time: '691200s'
    }
  },
  codebase: {
    gitRepo: 'https://github.com/MANTRA-Chain/mantrachain',
    recommendedVersion: 'v7.0.0',
    compatibleVersions: ['v7.0.0'],
    consensus: {
      type: 'cometbft',
      version: 'v0.38.21'
    },
    sdk: {
      type: 'cosmos',
      version: 'v0.53.4',
      repo: 'https://github.com/MANTRA-Chain/cosmos-sdk',
      tag: 'v0.53.4-v7-mantra-2'
    },
    cosmwasm: {
      version: 'v0.61.1',
      enabled: true
    },
    ibc: {
      type: 'go',
      version: 'v10.4.0'
    },
    genesis: {
      genesisUrl: 'https://raw.githubusercontent.com/MANTRA-Chain/net/refs/heads/main/mantra-1/genesis.json'
    }
  },
  apis: {
    rpc: [
      {
        address: 'https://rpc.mantrachain.io',
        provider: 'MANTRACHAIN'
      },
      {
        address: 'https://mantra-mainnet-rpc.itrocket.net:443',
        provider: 'ITRocket'
      },
      {
        address: 'https://mantra.rpc.m.stavr.tech',
        provider: '🔥STAVR🔥'
      },
      {
        address: 'https://mantra-rpc.polkachu.com:443',
        provider: 'Polkachu'
      }
    ],
    rest: [
      {
        address: 'https://api.mantrachain.io',
        provider: 'MANTRACHAIN'
      },
      {
        address: 'https://mantra-mainnet-api.itrocket.net',
        provider: 'ITRocket'
      },
      {
        address: 'https://mantra.api.m.stavr.tech',
        provider: '🔥STAVR🔥'
      },
      {
        address: 'https://mantra-api.polkachu.com',
        provider: 'Polkachu'
      }
    ],
    grpc: [
      {
        address: 'https://grpc.mantrachain.io',
        provider: 'MANTRACHAIN'
      },
      {
        address: 'mantra-mainnet-grpc.itrocket.net:443',
        provider: 'ITRocket'
      },
      {
        address: 'mantra.grpc.m.stavr.tech:3601',
        provider: '🔥STAVR🔥'
      },
      {
        address: 'mantra-grpc.polkachu.com:25190',
        provider: 'Polkachu'
      }
    ],
    evmHttpJsonrpc: [{
        address: 'https://evm.mantrachain.io',
        provider: 'MANTRACHAIN'
      }]
  },
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/mantrachain/images/OM-Prim-Col.png',
    svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/mantrachain/images/OM-Prim-Col.svg'
  },
  explorers: [
    {
      kind: 'mintscan',
      url: 'https://www.mintscan.io/mantra',
      txPage: 'https://mintscan.io/mantra/txs/${txHash}',
      accountPage: 'https://mintscan.io/mantra/account/${accountAddress}'
    },
    {
      kind: 'ITRocket',
      url: 'https://mainnet.itrocket.net/mantra',
      txPage: 'https://mainnet.itrocket.net/mantra/transaction/${txHash}',
      accountPage: 'https://mainnet.itrocket.net/mantra/account/${accountAddress}'
    },
    {
      kind: 'mantrascan',
      url: 'https://mantrascan.io/mainnet',
      txPage: 'https://mantrascan.io/mainnet/tx/${txHash}',
      accountPage: 'https://mantrascan.io/mainnet/address/${accountAddress}'
    },
    {
      kind: '🔥STAVR🔥',
      url: 'https://explorer.stavr.tech/Mantra-Mainnet',
      txPage: 'https://explorer.stavr.tech/Mantra-Mainnet/transaction/${txHash}',
      accountPage: 'https://explorer.stavr.tech/Mantra-Mainnet/account/${accountAddress}'
    },
    {
      kind: 'moon-runners',
      url: 'https://moon-runners.net/mantra/mainnet',
      txPage: 'https://moon-runners.net/mantra/mainnet/finder?search=${txHash}',
      accountPage: 'https://moon-runners.net/mantra/mainnet/finder?search=${accountAddress}'
    },
    {
      kind: 'Kynraze Explorer',
      url: 'https://explorer.kynraze.com/mantra',
      txPage: 'https://explorer.kynraze.com/mantra/tx/${txHash}',
      accountPage: 'https://explorer.kynraze.com/mantra/account/${accountAddress}',
      validatorPage: 'https://explorer.kynraze.com/mantra/validators/${validatorAddress}',
      proposalPage: 'https://explorer.kynraze.com/mantra/gov/${proposalId}',
      blockPage: 'https://explorer.kynraze.com/mantra/blocks/${blockHeight}'
    }
  ],
  keywords: [
    'rwa',
    'wasm',
    'evm',
    'staking'
  ],
  images: [{
      imageSync: {
        chainName: 'mantrachain',
        baseDenom: 'uom'
      },
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/mantrachain/images/OM-Prim-Col.png',
      svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/mantrachain/images/OM-Prim-Col.svg',
      theme: {
        circle: true
      }
    }],
  snapshots: [{
      url: 'https://polkachu.com/tendermint_snapshots/mantra',
      type: 'pruned',
      compression: 'lz4',
      checksumAvailable: false,
      provider: 'Polkachu'
    }, {
      url: 'https://snapshot.kynraze.com/mantrachain/mantrachain_latest.tar.lz4',
      latestUrl: 'https://snapshot.kynraze.com/mantrachain/mantrachain_latest.tar.lz4',
      type: 'pruned',
      dbBackend: 'goleveldb',
      frequency: 'every 30m',
      compression: 'lz4',
      checksumAvailable: true,
      provider: 'Kynraze'
    }]
};
export default info;