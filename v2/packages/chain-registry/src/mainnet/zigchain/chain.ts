import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chainName: 'zigchain',
  status: 'live',
  networkType: 'mainnet',
  website: 'https://zigchain.com/',
  prettyName: 'ZIGChain',
  chainType: 'cosmos',
  chainId: 'zigchain-1',
  bech32Prefix: 'zig',
  daemonName: 'zigchaind',
  nodeHome: '$HOME/.zigchain',
  keyAlgos: ['ethsecp256k1', 'secp256k1'],
  extraCodecs: ['ethermint'],
  slip44: 60,
  alternativeSlip44s: [118],
  description: 'ZIGChain (ZIG) is a Layer 1 blockchain focused on unlocking financial opportunities for everyone - regardless of their income, location, or level of knowledge.',
  fees: {
    feeTokens: [{
        denom: 'azig',
        fixedMinGasPrice: 2500000000,
        lowGasPrice: 2500000000,
        averageGasPrice: 25000000000,
        highGasPrice: 50000000000
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'azig'
      }],
    lockDuration: {
      time: '1814400s'
    }
  },
  codebase: {
    gitRepo: 'https://github.com/ZIGChain/zigchain',
    recommendedVersion: '6.3.0',
    compatibleVersions: ['6.3.0'],
    consensus: {
      type: 'cometbft',
      version: '0.38.27'
    },
    sdk: {
      type: 'cosmos',
      version: '0.53.9'
    },
    ibc: {
      type: 'go',
      version: '10.5.0'
    },
    cosmwasm: {
      version: '0.60.11',
      enabled: true
    },
    genesis: {
      genesisUrl: 'https://github.com/ZIGChain/networks/raw/main/zigchain-1/genesis.json'
    },
    binaries: {
      "linux/amd64": 'https://github.com/ZIGChain/networks/raw/refs/heads/main/binaries/v6.3.0/zigchaind-v6.3.0-linux-amd64.tar.gz?checksum=sha256:555daab34073fa8dd69f1e6b21dbc8458bdd983fe17a27e60d5ef5dcec2ee94e',
      "darwin/amd64": 'https://github.com/ZIGChain/networks/raw/refs/heads/main/binaries/v6.3.0/zigchaind-v6.3.0-darwin-amd64.tar.gz?checksum=sha256:51893df5a92ecc1391ae56b6a2c6be05ccc164c55bc7ebec020b603697ec59e1',
      "darwin/arm64": 'https://github.com/ZIGChain/networks/raw/refs/heads/main/binaries/v6.3.0/zigchaind-v6.3.0-darwin-arm64.tar.gz?checksum=sha256:38ce6e42a523d21b70509455836da8fc7613f5eecee4c286c74eba8ba9782576'
    },
    tag: 'v6.3.0',
    language: {
      type: 'go',
      version: '1.26.12'
    }
  },
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/zigchain/images/zigchain.png',
    svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/zigchain/images/zigchain.svg'
  },
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/zigchain/images/zigchain.png',
      svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/zigchain/images/zigchain.svg'
    }],
  apis: {
    rpc: [
      {
        address: 'https://public-zigchain-rpc.numia.xyz/',
        provider: 'Numia'
      },
      {
        address: 'https://rpc.zigchain.com',
        provider: 'ZIGCHAIN'
      },
      {
        address: 'https://zigchain-rpc.polkachu.com:443',
        provider: 'Polkachu'
      },
      {
        address: 'https://rpc.zigchain.nodestake.org:443',
        provider: 'NodeStake'
      },
      {
        address: 'https://zigchain-rpc.stakeandrelax.net',
        provider: 'Stake and Relax'
      }
    ],
    rest: [
      {
        address: 'https://public-zigchain-lcd.numia.xyz/',
        provider: 'Numia'
      },
      {
        address: 'https://api.zigchain.com',
        provider: 'ZIGCHAIN'
      },
      {
        address: 'https://zigchain-api.polkachu.com',
        provider: 'Polkachu'
      },
      {
        address: 'https://api.zigchain.nodestake.org',
        provider: 'NodeStake'
      },
      {
        address: 'https://zigchain-api.stakeandrelax.net',
        provider: 'Stake and Relax'
      }
    ],
    grpc: [
      {
        address: 'grpc.zigchain.com:9090',
        provider: 'ZIGCHAIN'
      },
      {
        address: 'zigchain-grpc.polkachu.com:32890',
        provider: 'Polkachu'
      },
      {
        address: 'grpc.zigchain.nodestake.org:443',
        provider: 'NodeStake'
      }
    ],
    evmHttpJsonrpc: [{
        address: 'https://public-zigchain-evm-rpc.numia.xyz',
        provider: 'Numia'
      }]
  },
  explorers: [
    {
      kind: 'Mintscan',
      url: 'https://mintscan.io/zigchain/',
      txPage: 'https://mintscan.io/zigchain/tx/${txHash}',
      accountPage: 'https://mintscan.io/zigchain/address/${accountAddress}'
    },
    {
      kind: 'range',
      url: 'https://app.range.org/address/zigchain/zigchain',
      txPage: 'https://app.range.org/tx/zigchain/${txHash}',
      accountPage: 'https://app.range.org/address/zigchain/${accountAddress}'
    },
    {
      kind: 'zigscan',
      url: 'https://www.zigscan.org/',
      txPage: 'https://www.zigscan.org/tx/${txHash}',
      accountPage: 'https://www.zigscan.org/address/${accountAddress}'
    },
    {
      kind: 'nodestake',
      url: 'https://explorer.nodestake.org/zigchain',
      txPage: 'https://explorer.nodestake.org/zigchain/tx/${txHash}',
      accountPage: 'https://explorer.nodestake.org/zigchain/account/${accountAddress}'
    },
    {
      kind: 'stakeandrelax',
      url: 'https://explorer.stakeandrelax.net/zigchain',
      txPage: 'https://explorer.stakeandrelax.net/zigchain/tx/${txHash}',
      accountPage: 'https://explorer.stakeandrelax.net/zigchain/account/${accountAddress}'
    }
  ],
  keywords: [
    'zigchain',
    'rwa',
    'wealth generation infrastructure',
    'wasm',
    'evm'
  ],
  snapshots: [{
      url: 'https://polkachu.com/tendermint_snapshots/zigchain',
      type: 'pruned',
      compression: 'lz4',
      checksumAvailable: false,
      provider: 'Polkachu'
    }]
};
export default info;