import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chainName: 'beezee',
  status: 'live',
  networkType: 'mainnet',
  website: 'https://getbze.com/',
  prettyName: 'BeeZee',
  chainType: 'cosmos',
  chainId: 'beezee-1',
  bech32Prefix: 'bze',
  daemonName: 'bzed',
  nodeHome: '$HOME/.bze',
  keyAlgos: ['secp256k1'],
  slip44: 118,
  fees: {
    feeTokens: [{
        denom: 'ubze',
        fixedMinGasPrice: 0.01,
        lowGasPrice: 0.01,
        averageGasPrice: 0.05,
        highGasPrice: 0.1
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'ubze'
      }]
  },
  codebase: {
    gitRepo: 'https://github.com/bze-alphateam/bze',
    recommendedVersion: 'v8.3.0',
    compatibleVersions: ['v8.3.0'],
    binaries: {
      "darwin/amd64": 'https://github.com/bze-alphateam/bze/releases/download/v8.3.0/bze-8.3.0-darwin-amd64.tar.gz?checksum=sha256:b2e2e97b77922cd3d5f315463aecd07fd87cdf75666e2e089022fb26ed4d6f8e',
      "darwin/arm64": 'https://github.com/bze-alphateam/bze/releases/download/v8.3.0/bze-8.3.0-darwin-arm64.tar.gz?checksum=sha256:e810368c280255045395516ca4c40ef6edcb8d85b6b52833b152ead913e187f3',
      "linux/amd64": 'https://github.com/bze-alphateam/bze/releases/download/v8.3.0/bze-8.3.0-linux-amd64.tar.gz?checksum=sha256:66f682af79a33d478e173d2659786ee739e333e07a5d0011b086c66de35e1fea',
      "linux/arm64": 'https://github.com/bze-alphateam/bze/releases/download/v8.3.0/bze-8.3.0-linux-arm64.tar.gz?checksum=sha256:7e09fb8e528fe9ac9610258ac09207049ee96d4b7c4adb16c3b3a8d18ef9db79',
      "windows/amd64": 'https://github.com/bze-alphateam/bze/releases/download/v8.3.0/bze-8.3.0-win64.zip?checksum=sha256:5d1b3e482afe029029e4646e15d3df229fb5e5624559113cafc06aaf2f0a5d92'
    },
    genesis: {
      genesisUrl: 'https://raw.githubusercontent.com/bze-alphateam/bze/main/genesis.json'
    },
    tag: 'v8.3.0',
    sdk: {
      type: 'cosmos',
      version: 'v0.53.9'
    },
    consensus: {
      type: 'cometbft',
      version: 'v0.38.27'
    },
    ibc: {
      type: 'go',
      version: 'v10.7.0'
    }
  },
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/beezee/images/bze.png',
    svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/beezee/images/bze.svg'
  },
  apis: {
    rpc: [
      {
        address: 'https://rpc.getbze.com',
        provider: 'AlphaTeam'
      },
      {
        address: 'https://rpc-1.getbze.com',
        provider: 'AlphaTeam'
      },
      {
        address: 'https://rpc-2.getbze.com',
        provider: 'AlphaTeam'
      },
      {
        address: 'https://beezee_mainnet_rpc.chain.whenmoonwhenlambo.money',
        provider: '🚀 WHEN MOON 🌕 WHEN LAMBO 🔥'
      }
    ],
    rest: [
      {
        address: 'https://rest.getbze.com',
        provider: 'AlphaTeam'
      },
      {
        address: 'https://rest-1.getbze.com',
        provider: 'AlphaTeam'
      },
      {
        address: 'https://rest-2.getbze.com',
        provider: 'AlphaTeam'
      },
      {
        address: 'https://beezee_mainnet_api.chain.whenmoonwhenlambo.money',
        provider: '🚀 WHEN MOON 🌕 WHEN LAMBO 🔥'
      }
    ],
    grpc: [
      {
        address: 'grpc.getbze.com:9099',
        provider: 'AlphaTeam'
      },
      {
        address: 'grpc-1.getbze.com:9099',
        provider: 'AlphaTeam'
      },
      {
        address: 'grpc-2.getbze.com:9099',
        provider: 'AlphaTeam'
      }
    ]
  },
  explorers: [
    {
      kind: 'ping.pub',
      url: 'https://ping.pub/beezee',
      txPage: 'https://ping.pub/beezee/tx/${txHash}',
      accountPage: 'https://ping.pub/beezee/account/${accountAddress}'
    },
    {
      kind: 'staking-explorer.com',
      url: 'https://staking-explorer.com/explorer/beezee',
      txPage: 'https://staking-explorer.com/transaction.php?chain=beezee&tx=${txHash}',
      accountPage: 'https://staking-explorer.com/account.php?chain=beezee&addr=${accountAddress}'
    },
    {
      kind: 'ping.pub',
      url: 'https://explorer.getbze.com/beezee',
      txPage: 'https://explorer.getbze.com/beezee/tx/${txHash}',
      accountPage: 'https://explorer.getbze.com/beezee/account/${accountAddress}'
    },
    {
      kind: 'atomscan',
      url: 'https://atomscan.com/beezee',
      txPage: 'https://atomscan.com/beezee/transactions/${txHash}',
      accountPage: 'https://atomscan.com/beezee/accounts/${accountAddress}'
    },
    {
      kind: '🚀 WHEN MOON 🌕 WHEN LAMBO 🔥',
      url: 'https://explorer.whenmoonwhenlambo.money/beezee',
      txPage: 'https://explorer.whenmoonwhenlambo.money/beezee/tx/${txHash}',
      accountPage: 'https://explorer.whenmoonwhenlambo.money/beezee/account/${accountAddress}'
    }
  ],
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/beezee/images/bze.png',
      svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/beezee/images/bze.svg'
    }]
};
export default info;