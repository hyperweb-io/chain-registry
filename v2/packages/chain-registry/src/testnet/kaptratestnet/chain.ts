import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../../chain.schema.json',
  chainName: 'kaptratestnet',
  status: 'live',
  website: 'https://kaptra.xyz/',
  networkType: 'testnet',
  prettyName: 'Kaptra Testnet',
  chainType: 'cosmos',
  chainId: 'kaptra-testnet-1',
  bech32Prefix: 'kptr',
  daemonName: 'kaptrad',
  nodeHome: '$HOME/.kaptra',
  keyAlgos: ['secp256k1'],
  slip44: 118,
  fees: {
    feeTokens: [{
        denom: 'ukptr',
        fixedMinGasPrice: 0.0025,
        lowGasPrice: 0.0025,
        averageGasPrice: 0.005,
        highGasPrice: 0.01
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'ukptr'
      }]
  },
  codebase: {
    gitRepo: 'https://github.com/kaptra-xyz/kaptra',
    language: {
      type: 'go',
      version: '1.25.0'
    },
    sdk: {
      type: 'cosmos',
      version: '0.53.9'
    },
    consensus: {
      type: 'cometbft',
      version: '0.38.26'
    },
    ibc: {
      type: 'go',
      version: '10.7.0',
      icsEnabled: ['ics20-1']
    }
  },
  description: 'Kaptra is a Cosmos SDK chain for AI-agent payments and in-game currencies, with a fixed supply of 1,000,000,000 KPTR and permissioned validators.',
  keywords: [
    'ai-agents',
    'payments',
    'gaming',
    'fixed-supply'
  ],
  apis: {
    rpc: [{
        address: 'https://rpc.kaptra.xyz',
        provider: 'Kaptra'
      }],
    rest: [{
        address: 'https://api.kaptra.xyz',
        provider: 'Kaptra'
      }],
    wss: [{
        address: 'wss://rpc.kaptra.xyz/websocket',
        provider: 'Kaptra'
      }]
  },
  explorers: [{
      kind: 'Kaptra Explorer',
      url: 'https://block.kaptra.xyz',
      txPage: 'https://block.kaptra.xyz/tx/${txHash}',
      accountPage: 'https://block.kaptra.xyz/account/${accountAddress}'
    }],
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/testnets/kaptratestnet/images/kaptra.png',
    svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/testnets/kaptratestnet/images/kaptra.svg'
  },
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/testnets/kaptratestnet/images/kaptra.png',
      svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/testnets/kaptratestnet/images/kaptra.svg',
      theme: {
        circle: false
      }
    }]
};
export default info;