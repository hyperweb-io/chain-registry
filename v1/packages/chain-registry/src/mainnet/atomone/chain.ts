import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chain_name: 'atomone',
  chain_type: 'cosmos',
  chain_id: 'atomone-1',
  website: 'https://atom.one',
  pretty_name: 'AtomOne',
  status: 'live',
  network_type: 'mainnet',
  bech32_prefix: 'atone',
  daemon_name: 'atomoned',
  node_home: '$HOME/.atomone',
  key_algos: ['secp256k1'],
  slip44: 118,
  fees: {
    fee_tokens: [{
        denom: 'uphoton',
        fixed_min_gas_price: 0.225,
        low_gas_price: 0.225,
        average_gas_price: 0.36,
        high_gas_price: 0.72
      }, {
        denom: 'uatone',
        fixed_min_gas_price: 0.025,
        low_gas_price: 0.025,
        average_gas_price: 0.04,
        high_gas_price: 0.08
      }]
  },
  staking: {
    staking_tokens: [{
        denom: 'uatone'
      }]
  },
  codebase: {
    git_repo: 'https://github.com/atomone-hub/atomone',
    recommended_version: 'v4.1.0',
    compatible_versions: ['v4.1.0', 'v4.0.1'],
    binaries: {
      "linux/amd64": 'https://github.com/atomone-hub/atomone/releases/download/v4.1.0/atomoned-v4.1.0-linux-amd64',
      "linux/arm64": 'https://github.com/atomone-hub/atomone/releases/download/v4.1.0/atomoned-v4.1.0-linux-arm64',
      "darwin/amd64": 'https://github.com/atomone-hub/atomone/releases/download/v4.1.0/atomoned-v4.1.0-darwin-amd64',
      "darwin/arm64": 'https://github.com/atomone-hub/atomone/releases/download/v4.1.0/atomoned-v4.1.0-darwin-arm64',
      "windows/amd64": 'https://github.com/atomone-hub/atomone/releases/download/v4.1.0/atomoned-v4.1.0-windows-amd64.exe',
      "windows/arm64": 'https://github.com/atomone-hub/atomone/releases/download/v4.1.0/atomoned-v4.1.0-windows-arm64.exe'
    },
    genesis: {
      genesis_url: 'https://atomone.fra1.digitaloceanspaces.com/atomone-1/genesis.json'
    },
    consensus: {
      type: 'cometbft',
      version: 'v0.38.23'
    },
    sdk: {
      type: 'cosmos',
      version: 'v0.500.2'
    },
    tag: 'v4.1.0'
  },
  logo_URIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/atomone/images/atomone.png',
    svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/atomone/images/atomone.svg'
  },
  description: 'The Cosmos community, at a crossroads, confronts divergent views on key aspects such as mission, tokenomics, and security philosophy. AtomOne emerges as a beacon, offering an alternative fork to navigate these waters, equipped to handle contingencies and embodying a bastion for diverse political thought.',
  apis: {
    rpc: [
      {
        address: 'https://atomone-rpc.allinbits.com:443',
        provider: 'AllInBits'
      },
      {
        address: 'https://atomone-rpc.cogwheel.zone',
        provider: 'Cogwheel ⚙️'
      },
      {
        address: 'https://atomone.rpc.nodeshub.online:443',
        provider: 'NodesHub'
      },
      {
        address: 'https://rpc-atomone.nodeist.net',
        provider: 'Nodeist'
      },
      {
        address: 'https://rpc-atomone-1.cros-nest.com:443',
        provider: 'crosnest'
      },
      {
        address: 'https://atomone-rpc.publicnode.com:443',
        provider: 'Allnodes ⚡️ Nodes & Staking'
      },
      {
        address: 'https://atomone_mainnet_rpc.chain.whenmoonwhenlambo.money',
        provider: '🚀 WHEN MOON 🌕 WHEN LAMBO 🔥'
      },
      {
        address: 'https://atomone.ibs.team:443/rpc',
        provider: 'Inter Blockchain Services'
      },
      {
        address: 'https://atomone-mainnet-rpc.autostake.com:443',
        provider: 'AutoStake 🛡️ Slash Protected'
      },
      {
        address: 'https://rpc.atomone-1.atomone.aviaone.com:443',
        provider: 'AVIAONE.com 🟢'
      },
      {
        address: 'https://atomone.rpc.m.stavr.tech:443',
        provider: '🔥STAVR🔥'
      },
      {
        address: 'https://rpc.atomone.citizenweb3.com:443',
        provider: 'Citizen Web3'
      },
      {
        address: 'https://atomone-mainnet-rpc.itrocket.net:443',
        provider: 'ITRocket'
      },
      {
        address: 'https://rpc-m.atomone.vinjan-inc.com',
        provider: 'Vinjan.Inc'
      },
      {
        address: 'https://rpc-atomone.ecostake.com',
        provider: 'ecostake'
      },
      {
        address: 'https://m-atomone.rpc.utsa.tech/',
        provider: 'UTSA'
      },
      {
        address: 'https://rpc.atomone.roomit.xyz',
        provider: 'Roomit'
      },
      {
        address: 'https://rpc.atomone.chaintools.tech',
        provider: 'ChainTools'
      },
      {
        address: 'https://atomone-mainnet-rpc.bonynode.online',
        provider: 'BonyNode💚'
      },
      {
        address: 'https://atomone-mainnet-rpc.shazoes.xyz',
        provider: 'Shazoes'
      },
      {
        address: 'https://rpc-atomone.22node.xyz',
        provider: '22node'
      },
      {
        address: 'https://m-atomone-rpc.ruangnode.com:443',
        provider: 'ruangnode'
      },
      {
        address: 'https://atomone-rpc.stakerhouse.com',
        provider: 'StakerHouse'
      },
      {
        address: 'https://mainnet-atomone-rpc.konsortech.xyz/',
        provider: 'KonsorTech'
      },
      {
        address: 'https://rpc.atomone-archive.citizenweb3.com:443',
        provider: 'Citizen Web3'
      },
      {
        address: 'https://rpc.atomone.indonode.net:443',
        provider: 'Indonode'
      },
      {
        address: 'https://atomone-rpc.nyan-cat.net',
        provider: 'NyanCat'
      },
      {
        address: 'https://atomone.api.pocket.network',
        provider: 'Pocket Network'
      },
      {
        address: 'https://atomone.blocksync.me/rpc',
        provider: 'BlockSync'
      },
      {
        address: 'https://atomone-mainnet-rpc.oshvank.xyz',
        provider: '🏆OshVanK🏆'
      },
      {
        address: 'https://atomone-rpc.kleomedes.network',
        provider: 'Kleomedes'
      },
      {
        address: 'https://atomone-mainnet-rpc.crouton.digital',
        provider: 'Crouton Digital'
      },
      {
        address: 'https://atomone-mainnet-rpc.hazennetworksolutions.com',
        provider: 'Hazen Network Solutions'
      },
      {
        address: 'https://atomone-rpc.kynraze.com',
        provider: 'Kynraze'
      },
      {
        address: 'https://atomone.rpc.m.anode.team',
        provider: 'ANODE.TEAM'
      }
    ],
    rest: [
      {
        address: 'https://atomone-api.allinbits.com',
        provider: 'AllInBits'
      },
      {
        address: 'https://atomone-api.cogwheel.zone',
        provider: 'Cogwheel ⚙️'
      },
      {
        address: 'https://atomone.api.nodeshub.online',
        provider: 'NodesHub'
      },
      {
        address: 'https://api-atomone.nodeist.net',
        provider: 'Nodeist'
      },
      {
        address: 'https://rest-atomone-1.cros-nest.com:443',
        provider: 'crosnest'
      },
      {
        address: 'https://atomone-rest.publicnode.com',
        provider: 'Allnodes ⚡️ Nodes & Staking'
      },
      {
        address: 'https://atomone_mainnet_api.chain.whenmoonwhenlambo.money',
        provider: '🚀 WHEN MOON 🌕 WHEN LAMBO 🔥'
      },
      {
        address: 'https://atomone.ibs.team:443/api',
        provider: 'Inter Blockchain Services'
      },
      {
        address: 'https://atomone-mainnet-lcd.autostake.com:443',
        provider: 'AutoStake 🛡️ Slash Protected'
      },
      {
        address: 'https://api.atomone-1.atomone.aviaone.com',
        provider: 'AVIAONE.com 🟢'
      },
      {
        address: 'https://atomone.api.m.stavr.tech',
        provider: '🔥STAVR🔥'
      },
      {
        address: 'https://api.atomone.citizenweb3.com',
        provider: 'Citizen Web3'
      },
      {
        address: 'https://atomone-mainnet-api.itrocket.net',
        provider: 'ITRocket'
      },
      {
        address: 'https://api-m.atomone.vinjan-inc.com',
        provider: 'Vinjan.Inc'
      },
      {
        address: 'https://rest-atomone.ecostake.com',
        provider: 'ecostake'
      },
      {
        address: 'https://m-atomone.api.utsa.tech/',
        provider: 'UTSA'
      },
      {
        address: 'https://api.atomone.roomit.xyz',
        provider: 'Roomit'
      },
      {
        address: 'https://api.atomone.chaintools.tech',
        provider: 'ChainTools'
      },
      {
        address: 'https://atomone-mainnet-api.bonynode.online',
        provider: 'BonyNode💚'
      },
      {
        address: 'https://atomone-mainnet-api.shazoes.xyz',
        provider: 'Shazoes'
      },
      {
        address: 'https://rest-atomone.22node.xyz',
        provider: '22node'
      },
      {
        address: 'https://m-atomone-api.ruangnode.com:443',
        provider: 'ruangnode'
      },
      {
        address: 'https://atomone-rest.stakerhouse.com',
        provider: 'StakerHouse'
      },
      {
        address: 'https://mainnet-atomone-api.konsortech.xyz/',
        provider: 'KonsorTech'
      },
      {
        address: 'https://api.atomone-archive.citizenweb3.com',
        provider: 'Citizen Web3'
      },
      {
        address: 'https://api.atomone.indonode.net',
        provider: 'Indonode'
      },
      {
        address: 'https://atomone-api.nyan-cat.net',
        provider: 'NyanCat'
      },
      {
        address: 'https://atomone.api.pocket.network',
        provider: 'Pocket Network'
      },
      {
        address: 'https://atomone.blocksync.me/api',
        provider: 'BlockSync'
      },
      {
        address: 'https://atomone-mainnet-api.oshvank.xyz',
        provider: '🏆OshVanK🏆'
      },
      {
        address: 'https://atomone-api.kleomedes.network',
        provider: 'Kleomedes'
      },
      {
        address: 'https://atomone-mainnet-api.crouton.digital',
        provider: 'Crouton Digital'
      },
      {
        address: 'https://atomone-mainnet-api.hazennetworksolutions.com',
        provider: 'Hazen Network Solutions'
      },
      {
        address: 'https://atomone-api.kynraze.com',
        provider: 'Kynraze'
      },
      {
        address: 'https://atomone.api.m.anode.team',
        provider: 'ANODE.TEAM'
      }
    ],
    grpc: [
      {
        address: 'atomone-grpc.allinbits.com:9090',
        provider: 'AllInBits'
      },
      {
        address: 'atomone-grpc.cogwheel.zone:443',
        provider: 'Cogwheel ⚙️'
      },
      {
        address: 'https://grpc-atomone.nodeist.net',
        provider: 'Nodeist'
      },
      {
        address: 'atomone-grpc.publicnode.com:443',
        provider: 'Allnodes ⚡️ Nodes & Staking'
      },
      {
        address: 'atomone-mainnet-grpc.autostake.com:443',
        provider: 'AutoStake 🛡️ Slash Protected'
      },
      {
        address: 'http://grpc.atomone-1.atomone.aviaone.com:9102',
        provider: 'AVIAONE.com 🟢'
      },
      {
        address: 'atomone.grpc.m.stavr.tech:7201',
        provider: '🔥STAVR🔥'
      },
      {
        address: 'grpc.atomone.citizenweb3.com:443',
        provider: 'Citizen Web3'
      },
      {
        address: 'atomone-mainnet-grpc.itrocket.net:443',
        provider: 'ITRocket'
      },
      {
        address: 'grpc.atomone.roomit.xyz:8443',
        provider: 'Roomit'
      },
      {
        address: 'grpc.atomone.chaintools.tech:443',
        provider: 'ChainTools'
      },
      {
        address: 'https://atomone-mainnet-grpc.bonynode.online:443',
        provider: 'BonyNode💚'
      },
      {
        address: 'atomone-mainnet-grpc.shazoes.xyz:12090',
        provider: 'Shazoes'
      },
      {
        address: 'https://grpc-atomone.22node.xyz',
        provider: 'Shazoes'
      },
      {
        address: 'm-atomone-grpc.ruangnode.com:12090',
        provider: 'ruangnode'
      },
      {
        address: 'mainnet-atomone.konsortech.xyz:12090',
        provider: 'KonsorTech'
      },
      {
        address: 'grpc.atomone-archive.citizenweb3.com:443',
        provider: 'Citizen Web3'
      },
      {
        address: 'https://atomone-grpc.nyan-cat.net',
        provider: 'NyanCat'
      },
      {
        address: 'atomone-grpc.blocksync.me:443',
        provider: 'BlockSync'
      },
      {
        address: 'atomone-mainnet-grpc.oshvank.xyz:443',
        provider: '🏆OshVanK🏆'
      },
      {
        address: 'atomone-mainnet-grpc.crouton.digital:30690',
        provider: 'Crouton Digital'
      },
      {
        address: 'grpc.atomone.indonode.net:443',
        provider: 'Indonode'
      },
      {
        address: 'atomone-mainnet-grpc.hazennetworksolutions.com:443',
        provider: 'Hazen Network Solutions'
      },
      {
        address: 'atomone-grpc.kynraze.com:443',
        provider: 'Kynraze'
      },
      {
        address: 'atomone.grpc.m.anode.team:443',
        provider: 'ANODE.TEAM'
      }
    ],
    wss: [{
        address: 'wss://atomone-mainnet-rpc.hazennetworksolutions.com/websocket',
        provider: 'Hazen Network Solutions'
      }]
  },
  explorers: [
    {
      kind: 'ping.pub',
      url: 'https://explorer.allinbits.com/atomone',
      tx_page: 'https://explorer.allinbits.com/atomone/tx/${txHash}',
      account_page: 'https://explorer.allinbits.com/atomone/account/${accountAddress}'
    },
    {
      kind: 'NodesHub',
      url: 'https://explorer.nodeshub.online/atomone/',
      tx_page: 'https://explorer.nodeshub.online/atomone/tx/${txHash}',
      account_page: 'https://explorer.nodeshub.online/atomone/accounts/${accountAddress}'
    },
    {
      kind: 'Nodeist Explorer',
      url: 'https://explorer.ist/atomone',
      tx_page: 'https://explorer.ist/atomone/tx/${txHash}',
      account_page: 'https://explorer.ist/atomone/account/${accountAddress}'
    },
    {
      kind: '🔥STAVR🔥 Explorer',
      url: 'https://explorer.stavr.tech/Atomone-Mainnet',
      tx_page: 'https://explorer.stavr.tech/Atomone-Mainnet/tx/${txHash}',
      account_page: 'https://explorer.stavr.tech/Atomone-Mainnet/account/${accountAddress}'
    },
    {
      kind: '🚀 WHEN MOON 🌕 WHEN LAMBO 🔥',
      url: 'https://explorer.whenmoonwhenlambo.money/atomone',
      tx_page: 'https://explorer.whenmoonwhenlambo.money/atomone/tx/${txHash}',
      account_page: 'https://explorer.whenmoonwhenlambo.money/atomone/account/${accountAddress}'
    },
    {
      kind: 'AVIAONE.com 🟢',
      url: 'https://mainnet.explorer.aviaone.com/atomone',
      tx_page: 'https://mainnet.explorer.aviaone.com/atomone/tx/${txHash}',
      account_page: 'https://mainnet.explorer.aviaone.com/atomone/account/${accountAddress}'
    },
    {
      kind: 'ITRocket',
      url: 'https://mainnet.itrocket.net/atomone',
      tx_page: 'https://mainnet.itrocket.net/atomone/tx/${txHash}',
      account_page: 'https://mainnet.itrocket.net/atomone/account/${accountAddress}'
    },
    {
      kind: 'Roomit',
      url: 'https://explorer.tendermint.roomit.xyz/atomone-mainnet',
      tx_page: 'https://explorer.tendermint.roomit.xyz/atomone-mainnet/tx/${txHash}',
      account_page: 'https://explorer.tendermint.roomit.xyz/atomone-mainnet/account/${accountAddress}'
    },
    {
      kind: 'ChainTools',
      url: 'https://explorer.chaintools.tech/atomone',
      tx_page: 'https://explorer.chaintools.tech/atomone/tx/${txHash}',
      account_page: 'https://explorer.chaintools.tech/atomone/account/${accountAddress}'
    },
    {
      kind: 'Valopers',
      url: 'https://atomone.valopers.com/',
      tx_page: 'https://atomone.valopers.com/transactions/${txHash}',
      account_page: 'https://atomone.valopers.com/account/${accountAddress}'
    },
    {
      kind: 'BonyNode💚',
      url: 'https://explorer.bonynode.online/atomone',
      tx_page: 'https://explorer.bonynode.online/atomone/transactions/${txHash}',
      account_page: 'https://explorer.bonynode.online/atomone/account/${accountAddress}'
    },
    {
      kind: 'Ruangnode Explorer',
      url: 'https://explorer.ruangnode.com/dashboard/atomone',
      tx_page: 'https://explorer.ruangnode.com/dashboard/atomone/tx/${txHash}',
      account_page: 'https://explorer.ruangnode.com/addresses/atomone/${accountAddress}'
    },
    {
      kind: 'Kynraze Explorer',
      url: 'https://explorer.kynraze.com/atomone',
      tx_page: 'https://explorer.kynraze.com/atomone/tx/${txHash}',
      account_page: 'https://explorer.kynraze.com/atomone/account/${accountAddress}',
      validator_page: 'https://explorer.kynraze.com/atomone/validators/${validatorAddress}',
      proposal_page: 'https://explorer.kynraze.com/atomone/gov/${proposalId}',
      block_page: 'https://explorer.kynraze.com/atomone/blocks/${blockHeight}'
    },
    {
      kind: 'Cosmotracker',
      url: 'https://cosmotracker.com/atomone',
      tx_page: 'https://cosmotracker.com/atomone/tx/${txHash}',
      account_page: 'https://cosmotracker.com/atomone/account/${accountAddress}'
    },
    {
      kind: 'KonsorTech',
      url: 'https://explorer.konsortech.xyz/atomone',
      tx_page: 'https://explorer.konsortech.xyz/atomone/tx/${txHash}',
      account_page: 'https://explorer.konsortech.xyz/atomone/account/${accountAddress}'
    },
    {
      kind: 'Validatorinfo',
      url: 'https://validatorinfo.com/networks/atomone/overview',
      validator_page: 'https://validatorinfo.com/networks/atomone/validators',
      proposal_page: 'https://validatorinfo.com/networks/atomone/governance'
    },
    {
      kind: 'Indonode',
      url: 'https://explorer.indonode.net/atomone/staking',
      tx_page: 'https://explorer.indonode.net/atomone/tx/${txHash}',
      account_page: 'https://explorer.indonode.net/atomone/account/${accountAddress}'
    },
    {
      kind: 'NyanCat',
      url: 'https://explorer.nyan-cat.net/atomone',
      tx_page: 'https://explorer.nyan-cat.net/atomone/tx/${txHash}',
      account_page: 'https://explorer.nyan-cat.net/atomone/account/${accountAddress}'
    },
    {
      kind: 'BlockSync',
      url: 'https://dashboard.blocksync.me/atomone',
      tx_page: 'https://dashboard.blocksync.me/atomone/tx/${txHash}',
      account_page: 'https://dashboard.blocksync.me/atomone/account/${accountAddress}'
    },
    {
      kind: '🏆OshVanK🏆',
      url: 'https://explorer.oshvank.xyz/AtomOne',
      tx_page: 'https://explorer.oshvank.xyz/AtomOne/tx/${txHash}',
      account_page: 'https://explorer.oshvank.xyz/AtomOne/account/${accountAddress}'
    },
    {
      kind: 'moon-runners',
      url: 'https://moon-runners.net/atomone/mainnet',
      tx_page: 'https://moon-runners.net/atomone/mainnet/finder?search=${txHash}',
      account_page: 'https://moon-runners.net/atomone/mainnet/finder?search=${accountAddress}'
    },
    {
      kind: 'Crouton Digital',
      url: 'https://explorer.crouton.digital/mainnets/atomone/overview',
      tx_page: 'https://explorer.crouton.digital/mainnets/atomone/transactions/${txHash}',
      account_page: 'https://explorer.crouton.digital/mainnets/atomone/account/${accountAddress}'
    },
    {
      kind: 'Hazen Explorer',
      url: 'https://explorer.hazennetworksolutions.com/atomone-mainnet/',
      tx_page: 'https://explorer.hazennetworksolutions.com/atomone-mainnet/tx/?hash=${txHash}',
      account_page: 'https://explorer.hazennetworksolutions.com/atomone-mainnet/account/?address=${accountAddress}',
      validator_page: 'https://explorer.hazennetworksolutions.com/atomone-mainnet/validator/?address=${validatorAddress}',
      proposal_page: 'https://explorer.hazennetworksolutions.com/atomone-mainnet/proposal/?id=${proposalId}',
      block_page: 'https://explorer.hazennetworksolutions.com/atomone-mainnet/block/?height=${blockHeight}'
    },
    {
      kind: 'ANODE.TEAM',
      url: 'https://explorer.anode.team/main/atomone/',
      tx_page: 'https://explorer.anode.team/main/atomone/tx/${txHash}/',
      account_page: 'https://explorer.anode.team/main/atomone/account/${accountAddress}/'
    }
  ],
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/atomone/images/atomone.png',
      svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/atomone/images/atomone.svg'
    }],
  snapshots: [
    {
      url: 'https://kleomedes.cloud/chains/atomone',
      latest_url: 'https://api.kleomedes.network/api/v2/snapshots/atomone/latest',
      type: 'pruned',
      compression: 'zstd',
      provider: 'Kleomedes'
    },
    {
      provider: 'Crouton Digital',
      url: 'https://storage.crouton.digital/mainnet/atomone/snapshots/atomone_latest.tar.lz4',
      type: 'pruned',
      compression: 'lz4'
    },
    {
      provider: 'Hazen Network Solutions',
      url: 'https://server-3.hazennetworksolutions.com/atomone-mainnet/',
      latest_url: 'https://server-3.hazennetworksolutions.com/atomone-mainnet/atomone-1_latest.tar.zst',
      type: 'pruned',
      db_backend: 'goleveldb',
      frequency: 'daily',
      compression: 'zstd',
      checksum_available: true
    },
    {
      url: 'https://snapshot.kynraze.com/atomone/atomone_latest.tar.lz4',
      latest_url: 'https://snapshot.kynraze.com/atomone/atomone_latest.tar.lz4',
      type: 'pruned',
      db_backend: 'goleveldb',
      frequency: 'every 30m',
      compression: 'lz4',
      checksum_available: true,
      provider: 'Kynraze'
    }
  ]
};
export default info;