import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chainName: 'shentu',
  status: 'live',
  networkType: 'mainnet',
  website: 'https://www.shentu.org/',
  prettyName: 'Shentu',
  chainType: 'cosmos',
  chainId: 'shentu-2.2',
  bech32Prefix: 'shentu',
  daemonName: 'shentud',
  nodeHome: '$HOME/.shentud',
  keyAlgos: ['secp256k1'],
  slip44: 118,
  fees: {
    feeTokens: [{
        denom: 'uctk',
        lowGasPrice: 0.01,
        averageGasPrice: 0.025,
        highGasPrice: 0.04
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'uctk'
      }]
  },
  codebase: {
    gitRepo: 'https://github.com/ShentuChain/shentu',
    genesis: {
      genesisUrl: 'https://raw.githubusercontent.com/ShentuChain/mainnet/main/shentu-2.2/genesis.json'
    },
    recommendedVersion: 'v2.11.0',
    compatibleVersions: ['v2.11.0'],
    binaries: {
      "linux/amd64": 'https://github.com/shentufoundation/shentu/releases/download/v2.11.0/shentud_2.11.0_linux_amd64',
      "darwin/amd64": 'https://github.com/shentufoundation/shentu/releases/download/v2.11.0/shentud_2.11.0_arm64_macos',
      "windows/amd64": 'https://github.com/shentufoundation/shentu/releases/download/v2.11.0/shentud_2.11.0_win_x86_64.exe'
    },
    ibc: {
      type: 'go',
      version: 'v7.4.0',
      icsEnabled: ['ics20-1']
    },
    tag: 'v2.11.0'
  },
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/shentu/images/ctk.png',
    svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/shentu/images/ctk.svg'
  },
  apis: {
    rpc: [
      {
        address: 'https://rpc.shentu.org:443',
        provider: 'Shentu'
      },
      {
        address: 'https://shentu.rpc.m.stavr.tech:443',
        provider: '🔥STAVR🔥'
      },
      {
        address: 'https://shentu-rpc.ramuchi.tech',
        provider: 'ramuchi.tech'
      },
      {
        address: 'https://rpc-shentu-01.stakeflow.io',
        provider: 'Stakeflow'
      },
      {
        address: 'https://shentu-rpc.publicnode.com:443',
        provider: 'Allnodes ⚡️ Nodes & Staking'
      },
      {
        address: 'https://shentu-rpc.highstakes.ch',
        provider: 'High Stakes 🇨🇭'
      },
      {
        address: 'https://shentu-rpc.panthea.eu',
        provider: 'Panthea EU'
      },
      {
        address: 'https://shentu-rpc.kleomedes.network',
        provider: 'Kleomedes'
      },
      {
        address: 'https://shentu-rpc.chainroot.io',
        provider: 'Chainroot'
      },
      {
        address: 'https://shentu-rpc.node39.top:443',
        provider: 'Node39'
      },
      {
        address: 'https://shentu-mainnet-rpc.shazoes.xyz',
        provider: 'Shazoes'
      },
      {
        address: 'https://shentu.api.pocket.network',
        provider: 'Pocket Network'
      },
      {
        address: 'https://shentu-rpc.polkachu.com:443',
        provider: 'Polkachu'
      }
    ],
    rest: [
      {
        address: 'https://rest.shentu.org/',
        provider: 'Shentu'
      },
      {
        address: 'https://shentu-api.polkachu.com',
        provider: 'Polkachu'
      },
      {
        address: 'https://shentu.api.m.stavr.tech',
        provider: '🔥STAVR🔥'
      },
      {
        address: 'https://shentu-api.ramuchi.tech',
        provider: 'ramuchi.tech'
      },
      {
        address: 'https://api-shentu-01.stakeflow.io',
        provider: 'Stakeflow'
      },
      {
        address: 'https://shentu-rest.publicnode.com',
        provider: 'Allnodes ⚡️ Nodes & Staking'
      },
      {
        address: 'https://shentu-api.highstakes.ch',
        provider: 'High Stakes 🇨🇭'
      },
      {
        address: 'https://shentu-api.panthea.eu',
        provider: 'Panthea EU'
      },
      {
        address: 'https://shentu-api.kleomedes.network',
        provider: 'Kleomedes'
      },
      {
        address: 'https://shentu-api.chainroot.io',
        provider: 'Chainroot'
      },
      {
        address: 'https://shentu-api.node39.top:443',
        provider: 'Node39'
      },
      {
        address: 'https://shentu-mainnet-api.shazoes.xyz',
        provider: 'Shazoes'
      },
      {
        address: 'https://shentu.api.pocket.network',
        provider: 'Pocket Network'
      }
    ],
    grpc: [
      {
        address: 'grpc.shentu.org:443',
        provider: 'Shentu'
      },
      {
        address: 'shentu-grpc.polkachu.com:14090',
        provider: 'Polkachu'
      },
      {
        address: 'shentu.grpc.m.stavr.tech:9593',
        provider: '🔥STAVR🔥'
      },
      {
        address: 'https://shentu-grpc.ramuchi.tech:12090',
        provider: 'ramuchi.tech'
      },
      {
        address: 'grpc-shentu-01.stakeflow.io:2402',
        provider: 'Stakeflow'
      },
      {
        address: 'shentu-grpc.publicnode.com:443',
        provider: 'Allnodes ⚡️ Nodes & Staking'
      },
      {
        address: 'shentu-grpc.panthea.eu:16700',
        provider: 'Panthea EU'
      },
      {
        address: 'shentu-grpc.chainroot.io:443',
        provider: 'Chainroot'
      },
      {
        address: 'shentu-grpc.node39.top:12656',
        provider: 'Node39'
      },
      {
        address: 'shentu-mainnet-grpc.shazoes.xyz:9090',
        provider: 'Shazoes'
      }
    ]
  },
  explorers: [
    {
      kind: 'ezstaking',
      url: 'https://ezstaking.app/shentu',
      txPage: 'https://ezstaking.app/shentu/txs/${txHash}',
      accountPage: 'https://ezstaking.app/shentu/account/${accountAddress}'
    },
    {
      kind: '🔥STAVR🔥',
      url: 'https://explorer.stavr.tech/Shentu-Mainnet',
      txPage: 'https://explorer.stavr.tech/Shentu-Mainnet/txs/${txHash}',
      accountPage: 'https://explorer.stavr.tech/Shentu-Mainnet/account/${accountAddress}'
    },
    {
      kind: 'mintscan',
      url: 'https://www.mintscan.io/shentu',
      txPage: 'https://www.mintscan.io/shentu/transactions/${txHash}',
      accountPage: 'https://www.mintscan.io/shentu/accounts/${accountAddress}'
    },
    {
      kind: 'Shentu Explorer',
      url: 'https://explorer.shentu.org/?chain=shentu-2.2',
      txPage: 'https://explorer.shentu.org/transactions/${txHash}?chain=shentu-2.2'
    },
    {
      kind: 'ping.pub',
      url: 'https://ping.pub/shentu',
      txPage: 'https://ping.pub/shentu/tx/${txHash}'
    },
    {
      kind: 'atomscan',
      url: 'https://atomscan.com/shentu',
      txPage: 'https://atomscan.com/shentu/transactions/${txHash}',
      accountPage: 'https://atomscan.com/shentu/accounts/${accountAddress}'
    },
    {
      kind: 'staking-explorer.com',
      url: 'https://staking-explorer.com/explorer/shentu',
      txPage: 'https://staking-explorer.com/transaction.php?chain=shentu&tx=${txHash}',
      accountPage: 'https://staking-explorer.com/account.php?chain=shentu&addr=${accountAddress}'
    },
    {
      kind: 'bigdipper',
      url: 'https://bigdipper.live/shentu',
      txPage: 'https://bigdipper.live/shentu/transactions/${txHash}',
      accountPage: 'https://bigdipper.live/shentu/accounts/${accountAddress}'
    },
    {
      kind: 'Stakeflow',
      url: 'https://stakeflow.io/shentu',
      accountPage: 'https://stakeflow.io/shentu/accounts/${accountAddress}'
    },
    {
      kind: 'Node39',
      url: 'https://explorer.node39.top/shentu',
      txPage: 'https://explorer.node39.top/shentu/transactions/${txHash}',
      accountPage: 'https://explorer.node39.top/shentu/accounts/${accountAddress}'
    },
    {
      kind: 'moon-runners',
      url: 'https://moon-runners.net/shentu/mainnet',
      txPage: 'https://moon-runners.net/shentu/mainnet/finder?search=${txHash}',
      accountPage: 'https://moon-runners.net/shentu/mainnet/finder?search=${accountAddress}'
    },
    {
      kind: 'Kynraze Explorer',
      url: 'https://explorer.kynraze.com/shentu',
      txPage: 'https://explorer.kynraze.com/shentu/tx/${txHash}',
      accountPage: 'https://explorer.kynraze.com/shentu/account/${accountAddress}',
      validatorPage: 'https://explorer.kynraze.com/shentu/validators/${validatorAddress}',
      proposalPage: 'https://explorer.kynraze.com/shentu/gov/${proposalId}',
      blockPage: 'https://explorer.kynraze.com/shentu/blocks/${blockHeight}'
    }
  ],
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/shentu/images/ctk.png',
      svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/shentu/images/ctk.svg'
    }],
  snapshots: [
    {
      url: 'https://polkachu.com/tendermint_snapshots/shentu',
      type: 'pruned',
      compression: 'lz4',
      checksumAvailable: false,
      provider: 'Polkachu'
    },
    {
      url: 'https://kleomedes.cloud/chains/shentu',
      latestUrl: 'https://api.kleomedes.network/api/v2/snapshots/shentu/latest',
      type: 'pruned',
      compression: 'zstd',
      provider: 'Kleomedes'
    },
    {
      url: 'https://snapshot.kynraze.com/shentu/shentu_latest.tar.lz4',
      latestUrl: 'https://snapshot.kynraze.com/shentu/shentu_latest.tar.lz4',
      type: 'pruned',
      dbBackend: 'goleveldb',
      frequency: 'every 30m',
      compression: 'lz4',
      checksumAvailable: true,
      provider: 'Kynraze'
    }
  ]
};
export default info;