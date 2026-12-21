import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chainName: 'uptick',
  status: 'live',
  networkType: 'mainnet',
  website: 'https://uptick.network/',
  prettyName: 'Uptick',
  chainType: 'cosmos',
  chainId: 'uptick_117-1',
  bech32Prefix: 'uptick',
  daemonName: 'uptickd',
  nodeHome: '$HOME/.uptickd',
  keyAlgos: ['ethsecp256k1'],
  slip44: 60,
  fees: {
    feeTokens: [{
        denom: 'auptick',
        fixedMinGasPrice: 10000000000,
        lowGasPrice: 13000000000,
        averageGasPrice: 16000000000,
        highGasPrice: 20000000000
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'auptick'
      }]
  },
  codebase: {
    gitRepo: 'https://github.com/UptickNetwork/uptick',
    recommendedVersion: 'v0.5.0',
    compatibleVersions: ['v0.5.0'],
    binaries: {
      "linux/amd64": 'https://github.com/UptickNetwork/uptick/releases/download/v0.5.0/uptick_0.5.0_linux_amd64.tar.gz?checksum=9b457946465290f2918303895129eb5455e7ee9c161e41395aec9dc6377686d4',
      "linux/arm64": 'https://github.com/UptickNetwork/uptick/releases/download/v0.5.0/uptick_0.5.0_linux_arm64.tar.gz?checksum=d5a4186760031f1d2609b3cee17cf14d5ef99224a8c2f8984505d79c771cc853'
    },
    consensus: {
      type: 'cometbft',
      version: 'v0.38.25'
    },
    genesis: {
      genesisUrl: 'https://raw.githubusercontent.com/UptickNetwork/uptick-mainnet/refs/heads/main/uptick_117-1/genesis.json'
    },
    sdk: {
      type: 'cosmos',
      version: 'v0.53.8'
    },
    cosmwasm: {
      version: 'v0.61.14',
      enabled: true
    },
    ibc: {
      type: 'go',
      version: 'v10.5.0'
    }
  },
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.png',
    svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.svg'
  },
  apis: {
    rpc: [
      {
        address: 'https://rpc.uptick.network',
        provider: 'Uptick'
      },
      {
        address: 'https://rpc.uptick.nodestake.org',
        provider: 'NodeStake'
      },
      {
        address: 'https://m-uptick.rpc.utsa.tech',
        provider: '𝐥𝐞𝐬𝐧𝐢𝐤 | 𝐔𝐓𝐒𝐀'
      },
      {
        address: 'https://uptick-mainnet-rpc.itrocket.net:443',
        provider: 'itrocket'
      },
      {
        address: 'https://uptick.rpc.liveraven.net',
        provider: 'LiveRaveN'
      },
      {
        address: 'https://uptick-rpc.stakerhouse.com',
        provider: 'StakerHouse'
      },
      {
        address: 'https://uptick-rpc.noders.services',
        provider: '[NODERS]TEAM'
      },
      {
        address: 'https://rpc.uptick.citizenweb3.com',
        provider: 'Citizen Web3'
      }
    ],
    rest: [
      {
        address: 'https://rest.uptick.network',
        provider: 'Uptick'
      },
      {
        address: 'https://api.uptick.nodestake.org',
        provider: 'NodeStake'
      },
      {
        address: 'https://uptick.api.m.stavr.tech',
        provider: '🔥STAVR🔥'
      },
      {
        address: 'https://m-uptick.api.utsa.tech',
        provider: '𝐥𝐞𝐬𝐧𝐢𝐤 | 𝐔𝐓𝐒𝐀'
      },
      {
        address: 'https://uptick-mainnet-api.itrocket.net:443',
        provider: 'itrocket'
      },
      {
        address: 'https://uptick.api.liveraven.net',
        provider: 'LiveRaveN'
      },
      {
        address: 'https://uptick-rest.stakerhouse.com',
        provider: 'StakerHouse'
      },
      {
        address: 'https://uptick-api.noders.services',
        provider: '[NODERS]TEAM'
      },
      {
        address: 'https://api.uptick.citizenweb3.com',
        provider: 'Citizen Web3'
      }
    ],
    grpc: [
      {
        address: 'grpc.uptick.network:443',
        provider: 'Uptick'
      },
      {
        address: 'https://grpc.uptick.nodestake.org',
        provider: 'NodeStake'
      },
      {
        address: 'uptick-mainnet-grpc.itrocket.net:443',
        provider: 'itrocket'
      },
      {
        address: 'https://uptick.grpc.liveraven.net',
        provider: 'LiveRaveN'
      },
      {
        address: 'uptick-grpc.stakerhouse.com:443',
        provider: 'StakerHouse'
      },
      {
        address: 'uptick-grpc.noders.services:443',
        provider: '[NODERS]TEAM'
      },
      {
        address: 'grpc.uptick.citizenweb3.com:443',
        provider: 'Citizen Web3'
      }
    ],
    evmHttpJsonrpc: [
      {
        address: 'https://json-rpc.uptick.network',
        provider: 'Uptick'
      },
      {
        address: 'https://jsonrpc.uptick.nodestake.org',
        provider: 'NodeStake'
      },
      {
        address: 'https://uptick.jsonrpc.liveraven.net',
        provider: 'LiveRaveN'
      }
    ]
  },
  explorers: [
    {
      kind: 'staking-explorer.com',
      url: 'https://staking-explorer.com/explorer/uptick',
      txPage: 'https://staking-explorer.com/transaction.php?chain=uptick&tx=${txHash}',
      accountPage: 'https://staking-explorer.com/account.php?chain=uptick&addr=${accountAddress}'
    },
    {
      kind: 'NodeStake Explorer',
      url: 'https://explorer.nodestake.org/uptick',
      txPage: 'https://explorer.nodestake.org/uptick/tx/${txHash}'
    },
    {
      kind: '🔥STAVR🔥 Explorer',
      url: 'https://explorer.stavr.tech/uptick-mainnet',
      txPage: 'https://explorer.stavr.tech/uptick-mainnet/tx/${txHash}'
    },
    {
      kind: '𝐥𝐞𝐬𝐧𝐢𝐤 | 𝐔𝐓𝐒𝐀 Explorer',
      url: 'https://exp.utsa.tech/uptick',
      txPage: 'https://exp.utsa.tech/uptick/tx/${txHash}'
    },
    {
      kind: 'cosmotracker',
      url: 'https://cosmotracker.com/uptick',
      txPage: 'https://cosmotracker.com/uptick/tx/${txHash}'
    },
    {
      kind: 'Upscan',
      url: 'https://upscan.xyz/',
      txPage: 'https://upscan.xyz/uptick_117-1/tx/${txHash}'
    },
    {
      kind: 'Sr20de',
      url: 'https://explorer.sr20de.xyz/uptick',
      txPage: 'https://explorer.sr20de.xyz/uptick/tx/${txHash}'
    },
    {
      kind: 'Validatorinfo',
      url: 'https://validatorinfo.com/networks/uptick/overview',
      validatorPage: 'https://validatorinfo.com/networks/uptick/validators',
      proposalPage: 'https://validatorinfo.com/networks/uptick/governance'
    }
  ],
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.png',
      svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.svg'
    }]
};
export default info;