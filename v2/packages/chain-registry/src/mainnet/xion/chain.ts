import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chainName: 'xion',
  chainType: 'cosmos',
  chainId: 'xion-mainnet-1',
  prettyName: 'Verona',
  website: 'https://xion.burnt.com',
  networkType: 'mainnet',
  status: 'live',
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
    tag: 'v34.0.0',
    recommendedVersion: 'v34.0.0',
    language: {
      type: 'go',
      version: 'v1.26.10'
    },
    binaries: {
      "darwin/amd64": 'https://github.com/burnt-labs/xion/releases/download/v34.0.0/xiond_34.0.0_darwin_amd64.tar.gz?checksum=sha256:de9e9777a80db2dd158957377d7da20e0d8a1671b14373a780aa7bc43e0c98c8',
      "darwin/arm64": 'https://github.com/burnt-labs/xion/releases/download/v34.0.0/xiond_34.0.0_darwin_arm64.tar.gz?checksum=sha256:ea6c2d1afdab67c09147be3caef6288cfc92cb0c0f5daceeec3197f2b3107792',
      "linux/amd64": 'https://github.com/burnt-labs/xion/releases/download/v34.0.0/xiond_34.0.0_linux_amd64.tar.gz?checksum=sha256:723a4491188b3bbb2f378f33fe35f53e54a3a7cb072e1f934296b12c44518bc3',
      "linux/arm64": 'https://github.com/burnt-labs/xion/releases/download/v34.0.0/xiond_34.0.0_linux_arm64.tar.gz?checksum=sha256:e0562132232606f222e9da2fef983ab07e0db1118201d973a1fc24709680e0a4'
    },
    sdk: {
      type: 'cosmos',
      version: 'v0.55.2',
      repo: 'https://github.com/burnt-labs/cosmos-sdk',
      tag: 'v0.55.2-xion.1'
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
      genesisUrl: 'https://raw.githubusercontent.com/burnt-labs/xion-mainnet-1/main/config/genesis.json'
    },
    compatibleVersions: ['v34.0.0']
  },
  apis: {
    rpc: [
      {
        address: 'https://rpc.xion-mainnet-1.burnt.com:443',
        provider: '🔥BurntLabs🔥'
      },
      {
        address: 'https://xion-rpc.lavenderfive.com:443',
        provider: 'Lavender.Five Nodes 🐝'
      },
      {
        address: 'https://rpc-burnt.imperator.co:443',
        provider: 'Imperator.co'
      },
      {
        address: 'https://xion-mainnet-rpc.autostake.com:443',
        provider: 'AutoStake 🛡️ Slash Protected'
      },
      {
        address: 'https://rpc.xion.nodestake.org:443',
        provider: 'NodeStake'
      },
      {
        address: 'https://xion-rpc.kingnodes.com:443',
        provider: 'kingnodes 👑'
      },
      {
        address: 'https://verona-rpc.polkachu.com:443',
        provider: 'Polkachu'
      }
    ],
    rest: [
      {
        address: 'https://api.xion-mainnet-1.burnt.com',
        provider: '🔥BurntLabs🔥'
      },
      {
        address: 'https://xion-api.lavenderfive.com',
        provider: 'Lavender.Five Nodes 🐝'
      },
      {
        address: 'https://lcd-burnt.imperator.co',
        provider: 'Imperator.co'
      },
      {
        address: 'https://xion-mainnet-lcd.autostake.com',
        provider: 'AutoStake 🛡️ Slash Protected'
      },
      {
        address: 'https://api.xion.nodestake.org',
        provider: 'NodeStake'
      },
      {
        address: 'https://xion-rest.kingnodes.com',
        provider: 'kingnodes 👑'
      },
      {
        address: 'https://verona-api.polkachu.com',
        provider: 'Polkachu'
      }
    ],
    grpc: [
      {
        address: 'grpc.xion-mainnet-1.burnt.com:443',
        provider: '🔥BurntLabs🔥'
      },
      {
        address: 'xion-grpc.lavenderfive.com:443',
        provider: 'Lavender.Five Nodes 🐝'
      },
      {
        address: 'xion-mainnet-grpc.autostake.com:443',
        provider: 'AutoStake 🛡️ Slash Protected'
      },
      {
        address: 'grpc.xion.nodestake.org:443',
        provider: 'NodeStake'
      },
      {
        address: 'xion-grpc.kingnodes.com:443',
        provider: 'kingnodes 👑'
      },
      {
        address: 'verona-grpc.polkachu.com:22390',
        provider: 'Polkachu'
      }
    ]
  },
  explorers: [
    {
      kind: 'mintscan',
      url: 'https://www.mintscan.io/xion',
      txPage: 'https://www.mintscan.io/xion/transactions/${txHash}',
      accountPage: 'https://www.mintscan.io/xion/accounts/${accountAddress}'
    },
    {
      kind: 'ping.pub',
      url: 'https://explorer.burnt.com/xion-mainnet-1',
      txPage: 'https://explorer.burnt.com/xion-mainnet-1/tx/${txHash}',
      accountPage: 'https://explorer.burnt.com/xion-mainnet-1/account/${accountAddress}'
    },
    {
      kind: 'staking-explorer.com',
      url: 'https://staking-explorer.com/explorer/xion',
      txPage: 'https://staking-explorer.com/transaction.php?chain=xion&tx=${txHash}',
      accountPage: 'https://staking-explorer.com/account.php?chain=xion&addr=${accountAddress}'
    },
    {
      kind: 'NodeStake',
      url: 'https://explorer.nodestake.org/xion',
      txPage: 'https://explorer.nodestake.org/xion/tx/${txHash}',
      accountPage: 'https://explorer.nodestake.org/xion/account/${accountAddress}'
    },
    {
      kind: 'Nodes.Guru',
      url: 'https://xion.explorers.guru',
      txPage: 'https://xion.explorers.guru/transactions/${txHash}',
      accountPage: 'https://xion.explorers.guru//account/${accountAddress}'
    },
    {
      kind: 'moon-runners',
      url: 'https://moon-runners.net/xion/mainnet',
      txPage: 'https://moon-runners.net/xion/mainnet/finder?search=${txHash}',
      accountPage: 'https://moon-runners.net/xion/mainnet/finder?search=${accountAddress}'
    },
    {
      kind: 'Valopers',
      url: 'https://verona.valopers.com/',
      txPage: 'https://verona.valopers.com/transactions/${txHash}',
      accountPage: 'https://verona.valopers.com/account/${accountAddress}'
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
    'mainnet'
  ],
  snapshots: [{
      url: 'https://polkachu.com/tendermint_snapshots/verona',
      type: 'pruned',
      compression: 'lz4',
      checksumAvailable: false,
      provider: 'Polkachu'
    }]
};
export default info;