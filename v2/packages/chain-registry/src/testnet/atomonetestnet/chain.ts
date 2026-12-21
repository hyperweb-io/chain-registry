import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../../chain.schema.json',
  chainName: 'atomonetestnet',
  chainType: 'cosmos',
  chainId: 'atomone-testnet-1',
  website: 'https://github.com/atomone-hub/networks/tree/master/atomone-testnet-1',
  prettyName: 'AtomOne testnet-1',
  status: 'live',
  networkType: 'testnet',
  bech32Prefix: 'atone',
  daemonName: 'atomoned',
  nodeHome: '$HOME/.atomone',
  keyAlgos: ['secp256k1'],
  slip44: 118,
  fees: {
    feeTokens: [{
        denom: 'uphoton',
        fixedMinGasPrice: 0.225,
        lowGasPrice: 0.225,
        averageGasPrice: 0.3,
        highGasPrice: 0.5
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'uatone'
      }]
  },
  codebase: {
    gitRepo: 'https://github.com/atomone-hub/atomone',
    recommendedVersion: 'v4.2.0-rc.2',
    compatibleVersions: ['v4.2.0-rc.2'],
    binaries: {
      "linux/amd64": 'https://github.com/atomone-hub/atomone/releases/download/v4.2.0-rc.2/atomoned-v4.2.0-rc.2-linux-amd64',
      "linux/arm64": 'https://github.com/atomone-hub/atomone/releases/download/v4.2.0-rc.2/atomoned-v4.2.0-rc.2-linux-arm64',
      "darwin/amd64": 'https://github.com/atomone-hub/atomone/releases/download/v4.2.0-rc.2/atomoned-v4.2.0-rc.2-darwin-amd64',
      "darwin/arm64": 'https://github.com/atomone-hub/atomone/releases/download/v4.2.0-rc.2/atomoned-v4.2.0-rc.2-darwin-arm64',
      "windows/amd64": 'https://github.com/atomone-hub/atomone/releases/download/v4.2.0-rc.2/atomoned-v4.2.0-rc.2-windows-amd64.exe',
      "windows/arm64": 'https://github.com/atomone-hub/atomone/releases/download/v4.2.0-rc.2/atomoned-v4.2.0-rc.2-windows-arm64.exe'
    },
    genesis: {
      genesisUrl: 'https://atomone.fra1.digitaloceanspaces.com/atomone-testnet-1/genesis.json'
    },
    consensus: {
      type: 'cometbft',
      version: 'v0.38.23'
    },
    sdk: {
      type: 'cosmos',
      version: 'v0.500.6'
    },
    tag: 'v4.2.0-rc.2'
  },
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/atomone/images/atomone.png',
    svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/atomone/images/atomone.svg'
  },
  description: 'The Cosmos community, at a crossroads, confronts divergent views on key aspects such as mission, tokenomics, and security philosophy. AtomOne emerges as a beacon, offering an alternative fork to navigate these waters, equipped to handle contingencies and embodying a bastion for diverse political thought.',
  apis: {
    rpc: [
      {
        address: 'https://rpc-testnet-atomone.nodeist.net',
        provider: 'Nodeist'
      },
      {
        address: 'https://rpc-test.atomone.vinjan.xyz',
        provider: 'Vinjan'
      },
      {
        address: 'https://atomone.test.rpc.nodeshub.online',
        provider: 'Nodes Hub'
      },
      {
        address: 'https://rpc.atomone-testnet-1.atomone.aviaone.com:443',
        provider: 'AVIAONE.com 🟢'
      },
      {
        address: 'https://atomone-testnet-rpc.cogwheel.zone',
        provider: 'Cogwheel ⚙️'
      },
      {
        address: 'https://atomone-testnet-rpc.hazennetworksolutions.com',
        provider: 'Hazen Network Solutions'
      },
      {
        address: 'https://atomone-testnet-rpc.kynraze.com',
        provider: 'Kynraze'
      },
      {
        address: 'https://atomone.rpc.t.anode.team',
        provider: 'ANODE.TEAM'
      }
    ],
    rest: [
      {
        address: 'https://api-testnet-atomone.nodeist.net',
        provider: 'Nodeist'
      },
      {
        address: 'https://api-test.atomone.vinjan.xyz',
        provider: 'Vinjan'
      },
      {
        address: 'https://atomone-testnet-api.cogwheel.zone',
        provider: 'Cogwheel ⚙️'
      },
      {
        address: 'https://atomone-testnet-api.hazennetworksolutions.com',
        provider: 'Hazen Network Solutions'
      },
      {
        address: 'https://atomone-testnet-api.kynraze.com',
        provider: 'Kynraze'
      },
      {
        address: 'https://atomone.api.t.anode.team',
        provider: 'ANODE.TEAM'
      }
    ],
    grpc: [
      {
        address: 'grpc.atomone-1.atomone.aviaone.com:9102',
        provider: 'AVIAONE.com 🟢'
      },
      {
        address: 'https://grpc-testnet-atomone.nodeist.net:443',
        provider: 'Nodeist'
      },
      {
        address: 'atomone-testnet-grpc.cogwheel.zone:443',
        provider: 'Cogwheel ⚙️'
      },
      {
        address: 'atomone-testnet-grpc.hazennetworksolutions.com:443',
        provider: 'Hazen Network Solutions'
      },
      {
        address: 'https://atomone-testnet-grpc.kynraze.com',
        provider: 'Kynraze'
      },
      {
        address: 'atomone.grpc.t.anode.team:443',
        provider: 'ANODE.TEAM'
      }
    ]
  },
  explorers: [
    {
      kind: 'NodesHub',
      url: 'https://testnet.explorer.nodeshub.online/atomone/',
      txPage: 'https://testnet.explorer.nodeshub.online/atomone/tx/${txHash}',
      accountPage: 'https://testnet.explorer.nodeshub.online/atomone/accounts/${accountAddress}'
    },
    {
      kind: 'Nodeist Explorer',
      url: 'https://explorer.ist/atomone',
      txPage: 'https://explorer.ist/atomone/tx/${txHash}',
      accountPage: 'https://explorer.ist/atomone/account/${accountAddress}'
    },
    {
      kind: '🚀 WHEN MOON 🌕 WHEN LAMBO 🔥',
      url: 'https://explorer.whenmoonwhenlambo.money/atomone-testnet',
      txPage: 'https://explorer.whenmoonwhenlambo.money/atomone-testnet/tx/${txHash}',
      accountPage: 'https://explorer.whenmoonwhenlambo.money/atomone-testnet/account/${accountAddress}'
    },
    {
      kind: 'AVIAONE.com 🟢',
      url: 'https://testnet.explorer.aviaone.com/atomone',
      txPage: 'https://testnet.explorer.aviaone.com/atomone/tx/${txHash}',
      accountPage: 'https://testnet.explorer.aviaone.com/atomone/account/${accountAddress}'
    },
    {
      kind: 'Valopers',
      url: 'https://testnet.atomone.valopers.com/',
      txPage: 'https://testnet.atomone.valopers.com/transactions/${txHash}',
      accountPage: 'https://testnet.atomone.valopers.com/account/${accountAddress}'
    },
    {
      kind: 'Kynraze Explorer',
      url: 'https://explorer.kynraze.com/atomone-testnet',
      txPage: 'https://explorer.kynraze.com/atomone-testnet/tx/${txHash}',
      accountPage: 'https://explorer.kynraze.com/atomone-testnet/account/${accountAddress}',
      validatorPage: 'https://explorer.kynraze.com/atomone-testnet/validators/${validatorAddress}',
      proposalPage: 'https://explorer.kynraze.com/atomone-testnet/gov/${proposalId}',
      blockPage: 'https://explorer.kynraze.com/atomone-testnet/blocks/${blockHeight}'
    },
    {
      kind: 'Hazen Explorer',
      url: 'https://explorer.hazennetworksolutions.com/atomone-testnet/',
      txPage: 'https://explorer.hazennetworksolutions.com/atomone-testnet/tx/?hash=${txHash}',
      accountPage: 'https://explorer.hazennetworksolutions.com/atomone-testnet/account/?address=${accountAddress}',
      validatorPage: 'https://explorer.hazennetworksolutions.com/atomone-testnet/validator/?address=${validatorAddress}',
      proposalPage: 'https://explorer.hazennetworksolutions.com/atomone-testnet/proposal/?id=${proposalId}',
      blockPage: 'https://explorer.hazennetworksolutions.com/atomone-testnet/block/?height=${blockHeight}'
    },
    {
      kind: 'ANODE.TEAM',
      url: 'https://explorer.anode.team/test/atomone/',
      txPage: 'https://explorer.anode.team/test/atomone/tx/${txHash}/',
      accountPage: 'https://explorer.anode.team/test/atomone/account/${accountAddress}/'
    }
  ],
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/atomone/images/atomone.png',
      svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/atomone/images/atomone.svg'
    }],
  snapshots: [{
      url: 'https://snapshot.kynraze.com/testnet/atomone/atomone_latest.tar.lz4',
      latestUrl: 'https://snapshot.kynraze.com/testnet/atomone/atomone_latest.tar.lz4',
      type: 'pruned',
      dbBackend: 'goleveldb',
      frequency: 'every 30m',
      compression: 'lz4',
      checksumAvailable: true,
      provider: 'Kynraze'
    }]
};
export default info;