import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../../chain.schema.json',
  chainName: 'celestiatestnet4',
  chainType: 'cosmos',
  chainId: 'mocha-5',
  preForkChainName: 'celestiatestnet3',
  prettyName: 'Mocha Testnet',
  status: 'live',
  networkType: 'testnet',
  bech32Prefix: 'celestia',
  daemonName: 'celestia-appd',
  nodeHome: '$HOME/.celestia-app',
  keyAlgos: ['secp256k1'],
  slip44: 118,
  fees: {
    feeTokens: [{
        denom: 'utia',
        fixedMinGasPrice: 0,
        lowGasPrice: 0.01,
        averageGasPrice: 0.02,
        highGasPrice: 0.1
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'utia'
      }]
  },
  codebase: {
    gitRepo: 'https://github.com/celestiaorg/celestia-app',
    recommendedVersion: 'v10.5.0-mocha',
    compatibleVersions: ['v10.4.0-mocha', 'v10.5.0-mocha'],
    binaries: {
      "linux/amd64": 'https://github.com/celestiaorg/celestia-app/releases/download/v10.5.0-mocha/celestia-app_Linux_x86_64.tar.gz',
      "linux/arm64": 'https://github.com/celestiaorg/celestia-app/releases/download/v10.5.0-mocha/celestia-app_Linux_arm64.tar.gz',
      "darwin/amd64": 'https://github.com/celestiaorg/celestia-app/releases/download/v10.5.0-mocha/celestia-app_Darwin_x86_64.tar.gz',
      "darwin/arm64": 'https://github.com/celestiaorg/celestia-app/releases/download/v10.5.0-mocha/celestia-app_Darwin_arm64.tar.gz'
    },
    consensus: {
      type: 'cometbft',
      version: 'v0.42.3',
      repo: 'https://github.com/celestiaorg/celestia-core',
      tag: 'v0.42.3'
    },
    genesis: {
      genesisUrl: 'https://raw.githubusercontent.com/celestiaorg/networks/master/mocha-5/genesis.json'
    },
    sdk: {
      type: 'cosmos',
      repo: 'https://github.com/celestiaorg/cosmos-sdk',
      version: 'v0.52.12',
      tag: 'v0.52.12'
    },
    ibc: {
      type: 'go',
      repo: 'https://github.com/celestiaorg/ibc-go',
      version: 'v8.7.2',
      tag: 'v8.7.2'
    }
  },
  apis: {
    rpc: [
      {
        address: 'https://rpc-mocha.pops.one',
        provider: 'P-OPs'
      },
      {
        address: 'https://rpc-1.testnet.celestia.nodes.guru',
        provider: 'Nodes.Guru'
      },
      {
        address: 'https://rpc-2.testnet.celestia.nodes.guru',
        provider: 'Nodes.Guru'
      },
      {
        address: 'https://celestia-testnet-rpc.itrocket.net',
        provider: 'itrocket'
      },
      {
        address: 'https://mocha5.celestia.rpc.cumulo.me',
        provider: 'Cumulo'
      },
      {
        address: 'https://celestia-testnet-rpc.crouton.digital',
        provider: 'Crouton Digital'
      },
      {
        address: 'https://celestia-testnet-rpc.kynraze.com',
        provider: 'Kynraze'
      }
    ],
    rest: [
      {
        address: 'https://api-mocha.pops.one',
        provider: 'P-OPs'
      },
      {
        address: 'https://api-1.testnet.celestia.nodes.guru',
        provider: 'Nodes.Guru'
      },
      {
        address: 'https://api-2.testnet.celestia.nodes.guru',
        provider: 'Nodes.Guru'
      },
      {
        address: 'https://celestia-testnet-api.itrocket.net',
        provider: 'itrocket'
      },
      {
        address: 'https://mocha5.celestia.api.cumulo.me',
        provider: 'Cumulo'
      },
      {
        address: 'https://celestia-testnet-api.crouton.digital',
        provider: 'Crouton Digital'
      },
      {
        address: 'https://celestia-testnet-api.kynraze.com',
        provider: 'Kynraze'
      }
    ],
    grpc: [
      {
        address: 'grpc-mocha.pops.one:9090',
        provider: 'P-OPs'
      },
      {
        address: 'grpc-1.testnet.celestia.nodes.guru:10790',
        provider: 'Nodes.Guru'
      },
      {
        address: 'grpc-2.testnet.celestia.nodes.guru:10790',
        provider: 'Nodes.Guru'
      },
      {
        address: 'celestia-testnet-grpc.itrocket.net:443',
        provider: 'itrocket'
      },
      {
        address: 'https://mocha5.celestia.grpc.cumulo.me',
        provider: 'Cumulo'
      },
      {
        address: 'celestia-testnet-grpc.crouton.digital:28690',
        provider: 'Crouton Digital'
      },
      {
        address: 'celestia-testnet-grpc.kynraze.com:443',
        provider: 'Kynraze'
      }
    ],
    wss: [{
        address: 'wss://mocha5.celestia.rpc.cumulo.me/websocket',
        provider: 'Cumulo'
      }]
  },
  snapshots: [{
      provider: 'Crouton Digital',
      url: 'https://storage.crouton.digital/testnet/celestia/snapshots/celestia_latest.tar.lz4',
      type: 'pruned',
      compression: 'lz4'
    }, {
      url: 'https://snapshot.kynraze.com/testnet/celestia/celestia_latest.tar.lz4',
      latestUrl: 'https://snapshot.kynraze.com/testnet/celestia/celestia_latest.tar.lz4',
      type: 'pruned',
      dbBackend: 'pebbledb',
      frequency: 'every 30m',
      compression: 'lz4',
      checksumAvailable: true,
      provider: 'Kynraze'
    }],
  explorers: [
    {
      kind: 'Valopers',
      url: 'https://testnet.celestia.valopers.com/',
      txPage: 'https://testnet.celestia.valopers.com/transactions/${txHash}',
      accountPage: 'https://testnet.celestia.valopers.com/account/${accountAddress}'
    },
    {
      kind: 'NodeStake Explorer',
      url: 'https://explorer.nodestake.org/celestia-testnet',
      txPage: 'https://explorer.nodestake.org/celestia-testnet/tx/${txHash}'
    },
    {
      kind: 'Crouton Digital',
      url: 'https://explorer.crouton.digital/testnets/celestia/overview',
      txPage: 'https://explorer.crouton.digital/testnets/celestia/transactions/${txHash}',
      accountPage: 'https://explorer.crouton.digital/testnets/celestia/account/${accountAddress}'
    },
    {
      kind: 'BitBasic',
      url: 'https://bitbasic.com/celestia-mocha',
      txPage: 'https://bitbasic.com/celestia-mocha/tx/${txHash}',
      accountPage: 'https://bitbasic.com/celestia-mocha/accounts/${accountAddress}',
      validatorPage: 'https://bitbasic.com/celestia-mocha/validators/${validatorAddress}',
      proposalPage: 'https://bitbasic.com/celestia-mocha/proposals/${proposalId}',
      blockPage: 'https://bitbasic.com/celestia-mocha/blocks/${blockHeight}'
    },
    {
      kind: 'Kynraze Explorer',
      url: 'https://explorer.kynraze.com/celestia-testnet',
      txPage: 'https://explorer.kynraze.com/celestia-testnet/tx/${txHash}',
      accountPage: 'https://explorer.kynraze.com/celestia-testnet/account/${accountAddress}',
      validatorPage: 'https://explorer.kynraze.com/celestia-testnet/validators/${validatorAddress}',
      proposalPage: 'https://explorer.kynraze.com/celestia-testnet/gov/${proposalId}',
      blockPage: 'https://explorer.kynraze.com/celestia-testnet/blocks/${blockHeight}'
    }
  ]
};
export default info;