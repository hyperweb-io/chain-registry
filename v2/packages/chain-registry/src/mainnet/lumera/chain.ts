import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chainName: 'lumera',
  chainType: 'cosmos',
  chainId: 'lumera-mainnet-1',
  prettyName: 'Lumera',
  website: 'https://lumera.protocol',
  networkType: 'mainnet',
  status: 'live',
  bech32Prefix: 'lumera',
  bech32Config: {
    bech32PrefixAccAddr: 'lumera',
    bech32PrefixAccPub: 'lumerapub',
    bech32PrefixValAddr: 'lumeravaloper',
    bech32PrefixValPub: 'lumeravaloperpub',
    bech32PrefixConsAddr: 'lumeravalcons',
    bech32PrefixConsPub: 'lumeravalconspub'
  },
  daemonName: 'lumerad',
  nodeHome: '$HOME/.lumera',
  keyAlgos: ['ethsecp256k1', 'secp256k1'],
  slip44: 60,
  alternativeSlip44s: [118],
  extraCodecs: ['ethermint'],
  fees: {
    feeTokens: [{
        denom: 'ulume',
        fixedMinGasPrice: 0.025,
        lowGasPrice: 0.025,
        averageGasPrice: 0.025,
        highGasPrice: 0.025
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'ulume'
      }]
  },
  codebase: {
    gitRepo: 'https://github.com/LumeraProtocol/lumera',
    tag: 'v1.23.0',
    recommendedVersion: 'v1.23.0',
    language: {
      type: 'go',
      version: 'v1.27.3'
    },
    binaries: {
      "linux/amd64": 'https://github.com/LumeraProtocol/lumera/releases/download/v1.23.0/lumera_v1.23.0_linux_amd64.tar.gz?checksum=sha256:127951038e0029ffb9dda40087ad43583390083f77c430fb84123485c03044dc'
    },
    sdk: {
      type: 'cosmos',
      version: 'v0.53.8'
    },
    consensus: {
      type: 'cometbft',
      version: 'v0.38.26'
    },
    cosmwasm: {
      version: 'v0.61.15',
      enabled: true
    },
    ibc: {
      type: 'go',
      version: 'v10.7.0'
    },
    genesis: {
      genesisUrl: 'https://raw.githubusercontent.com/LumeraProtocol/lumera-networks/refs/heads/master/mainnet/genesis.json'
    },
    compatibleVersions: ['v1.23.0']
  },
  apis: {
    rpc: [
      {
        address: 'https://rpc.lumera.io:443',
        provider: 'LumeraProtocol'
      },
      {
        address: 'https://lumera.ibs.team:443/rpc',
        provider: 'Inter Blockchain Services'
      },
      {
        address: 'https://lumera-rpc.stakerhouse.com',
        provider: 'StakerHouse'
      },
      {
        address: 'https://lumera.archive.data.nexus',
        provider: 'Data Nexus'
      },
      {
        address: 'https://lumera-rpc.linknode.org',
        provider: 'AstroStake'
      },
      {
        address: 'https://lumera-rpc.polkachu.com:443',
        provider: 'Polkachu'
      }
    ],
    rest: [
      {
        address: 'https://lcd.lumera.io:443',
        provider: 'LumeraProtocol'
      },
      {
        address: 'https://lumera.ibs.team:443/api',
        provider: 'Inter Blockchain Services'
      },
      {
        address: 'https://lumera-rest.stakerhouse.com',
        provider: 'StakerHouse'
      },
      {
        address: 'https://rest.lumera.archive.data.nexus',
        provider: 'Data Nexus'
      },
      {
        address: 'https://lumera-api.linknode.org',
        provider: 'AstroStake'
      },
      {
        address: 'https://lumera-api.polkachu.com',
        provider: 'Polkachu'
      }
    ],
    grpc: [
      {
        address: 'https://grpc.lumera.io:443',
        provider: 'LumeraProtocol'
      },
      {
        address: 'https://grpc.lumera.archive.data.nexus:443',
        provider: 'Data Nexus'
      },
      {
        address: 'lumera-grpc.linknode.org:443',
        provider: 'AstroStake'
      },
      {
        address: 'lumera-grpc.polkachu.com:30790',
        provider: 'Polkachu'
      }
    ],
    evmHttpJsonrpc: [{
        address: 'https://evm-rpc.lumera.io:443',
        provider: 'LumeraProtocol'
      }]
  },
  explorers: [
    {
      kind: 'ping.pub',
      url: 'https://portal.lumera.io/lumera-mainnet-1/',
      txPage: 'https://portal.lumera.io/lumera-mainnet-1/tx/${txHash}',
      accountPage: 'https://portal.lumera.io/lumera-mainnet-1/account/${accountAddress}'
    },
    {
      kind: 'Cosmotracker',
      url: 'https://cosmotracker.com/lumera/',
      txPage: 'https://cosmotracker.com/lumera/tx/${txHash}',
      accountPage: 'https://cosmotracker.com/lumera/account/${accountAddress}'
    },
    {
      kind: 'AstroStake',
      url: 'https://stake.astrostake.xyz/lumera',
      txPage: 'https://stake.astrostake.xyz/lumera/tx/${txHash}',
      accountPage: 'https://stake.astrostake.xyz/lumera/address/${accountAddress}'
    }
  ],
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/lumera/images/lumera.png'
    }],
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/lumera/images/lumera.png'
  },
  keywords: [
    'lumera',
    'lume',
    'mainnet',
    'pastel'
  ],
  snapshots: [{
      url: 'https://polkachu.com/tendermint_snapshots/lumera',
      type: 'pruned',
      compression: 'lz4',
      checksumAvailable: false,
      provider: 'Polkachu'
    }]
};
export default info;