import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../../chain.schema.json',
  chainName: 'xiontestnet2',
  chainType: 'cosmos',
  chainId: 'xion-testnet-2',
  prettyName: 'Verona Testnet',
  website: 'https://xion.burnt.com',
  status: 'live',
  networkType: 'testnet',
  bech32Prefix: 'xion',
  bech32Config: {
    bech32PrefixAccAddr: 'xion',
    bech32PrefixAccPub: 'xionpub',
    bech32PrefixValAddr: 'xionvaloper',
    bech32PrefixValPub: 'xionvaloperpub',
    bech32PrefixConsAddr: 'xionvalcons',
    bech32PrefixConsPub: 'xionvalconspub'
  },
  daemonName: 'xiond',
  nodeHome: '$HOME/.xiond',
  keyAlgos: ['secp256k1'],
  slip44: 118,
  fees: {
    feeTokens: [{
        denom: 'uxion',
        fixedMinGasPrice: 0.001,
        lowGasPrice: 0.001,
        averageGasPrice: 0.001,
        highGasPrice: 0.01
      }, {
        denom: 'factory/xion17grq736740r70awldugfs3mls3stu9haewctv2/verusd',
        fixedMinGasPrice: 0.005,
        lowGasPrice: 0.005,
        averageGasPrice: 0.005,
        highGasPrice: 0.01
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'uxion'
      }]
  },
  codebase: {
    gitRepo: 'https://github.com/burnt-labs/xion',
    tag: 'v35.0.0-rc6',
    recommendedVersion: 'v35.0.0-rc6',
    language: {
      type: 'go',
      version: 'v1.26.12'
    },
    binaries: {
      "darwin/amd64": 'https://github.com/burnt-labs/xion/releases/download/v35.0.0-rc6/xiond_35.0.0-rc6_darwin_amd64.tar.gz?checksum=sha256:caeee10ca6268b31d325188523d3bb481db2377665665eef0c2d5eea9d2666e1',
      "darwin/arm64": 'https://github.com/burnt-labs/xion/releases/download/v35.0.0-rc6/xiond_35.0.0-rc6_darwin_arm64.tar.gz?checksum=sha256:27bda8156b265dc5bef5c89109838355454c757015d332df023da33510f7bafb',
      "linux/amd64": 'https://github.com/burnt-labs/xion/releases/download/v35.0.0-rc6/xiond_35.0.0-rc6_linux_amd64.tar.gz?checksum=sha256:6554eab650452a852e51805f350c02b8263e0ff57f08076cf334ae4059614347',
      "linux/arm64": 'https://github.com/burnt-labs/xion/releases/download/v35.0.0-rc6/xiond_35.0.0-rc6_linux_arm64.tar.gz?checksum=sha256:6fc0138226b62d0fab996140c87a9c3bbc987f21abb6bd53d7897cec967ad047'
    },
    sdk: {
      type: 'cosmos',
      version: 'v0.55.2',
      repo: 'https://github.com/burnt-labs/cosmos-sdk',
      tag: 'v0.55.2-xion.2'
    },
    consensus: {
      type: 'cometbft',
      version: 'v0.40.1'
    },
    cosmwasm: {
      version: 'v0.70.6',
      repo: 'https://github.com/burnt-labs/wasmd',
      tag: 'v0.70.6-xion.1',
      enabled: true
    },
    ibc: {
      type: 'go',
      version: 'v11',
      repo: 'https://github.com/cosmos/ibc-go',
      tag: 'v11.0.0-20261019144822-2757a8778d05'
    },
    genesis: {
      genesisUrl: 'https://raw.githubusercontent.com/burnt-labs/xion-testnet-2/main/config/genesis.json'
    },
    compatibleVersions: ['v35.0.0-rc5', 'v35.0.0-rc6']
  },
  apis: {
    rpc: [
      {
        address: 'https://rpc.xion-testnet-2.burnt.com:443',
        provider: '🔥BurntLabs🔥'
      },
      {
        address: 'https://testnet-2-rpc.xion-api.com:443',
        provider: 'Lavender.Five Nodes 🐝'
      },
      {
        address: 'https://xion-testnet-rpc.polkachu.com:443',
        provider: 'Polkachu'
      },
      {
        address: 'https://burnt-testnet-rpc.itrocket.net:443',
        provider: 'ITRocket'
      }
    ],
    rest: [
      {
        address: 'https://api.xion-testnet-2.burnt.com',
        provider: '🔥BurntLabs🔥'
      },
      {
        address: 'https://testnet-2-api.xion-api.com',
        provider: 'Lavender.Five Nodes 🐝'
      },
      {
        address: 'https://xion-testnet-api.polkachu.com',
        provider: 'Polkachu'
      },
      {
        address: 'https://burnt-testnet-api.itrocket.net',
        provider: 'ITRocket'
      }
    ],
    grpc: [
      {
        address: 'grpc.xion-testnet-2.burnt.com:443',
        provider: '🔥BurntLabs🔥'
      },
      {
        address: 'testnet-2-grpc.xion-api.com:443',
        provider: 'Lavender.Five Nodes 🐝'
      },
      {
        address: 'xion-testnet-grpc.polkachu.com:22390',
        provider: 'Polkachu'
      },
      {
        address: 'burnt-testnet-grpc.itrocket.net:443',
        provider: 'ITRocket'
      }
    ]
  },
  explorers: [
    {
      kind: 'mintscan',
      url: 'https://www.mintscan.io/xion-testnet',
      txPage: 'https://www.mintscan.io/xion-testnet/transactions/${txHash}',
      accountPage: 'https://www.mintscan.io/xion-testnet/accounts/${accountAddress}'
    },
    {
      url: 'https://explorer.burnt.com/xion-testnet-2',
      txPage: 'https://explorer.burnt.com/xion-testnet-2/tx/${txHash}',
      accountPage: 'https://explorer.burnt.com/xion-testnet-2/account/${accountAddress}'
    },
    {
      kind: 'ITRocket',
      url: 'https://testnet.itrocket.net/burnt',
      txPage: 'https://testnet.itrocket.net/burnt/tx/${txHash}',
      accountPage: 'https://testnet.itrocket.net/burnt/account/${accountAddress}'
    },
    {
      kind: 'Valopers',
      url: 'https://testnet.verona.valopers.com/',
      txPage: 'https://testnet.verona.valopers.com/transactions/${txHash}',
      accountPage: 'https://testnet.verona.valopers.com/account/${accountAddress}'
    }
  ],
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/xion/images/verona-main.png',
      svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/xion/images/verona-main.svg'
    }],
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/xion/images/verona-main.png',
    svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/xion/images/verona-main.svg'
  },
  description: 'Verona is the intelligence layer for AI.',
  keywords: [
    'verona',
    'xion',
    'burnt',
    'testnet'
  ]
};
export default info;