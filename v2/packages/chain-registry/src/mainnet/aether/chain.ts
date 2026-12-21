import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chainName: 'aether',
  chainType: 'cosmos',
  chainId: 'aether-1',
  prettyName: 'Aether',
  website: 'https://explorer.aethchain.org',
  description: 'Aether is a proof-of-work Cosmos SDK chain: validator seats are earned by native scrypt mining, not stake, and every account signs with ML-DSA-44 (NIST FIPS 204), a post-quantum signature scheme. Wallets that sign only secp256k1 (or ethsecp256k1) cannot sign for Aether accounts; they can still send to aether1 addresses over IBC.',
  status: 'live',
  networkType: 'mainnet',
  bech32Prefix: 'aether',
  slip44: 118,
  daemonName: 'aetherd',
  nodeHome: '$HOME/.aether',
  keyAlgos: ['mldsa44'],
  fees: {
    feeTokens: [{
        denom: 'uaeth',
        fixedMinGasPrice: 0.0001,
        lowGasPrice: 0.0001,
        averageGasPrice: 0.0002,
        highGasPrice: 0.0005
      }]
  },
  codebase: {
    gitRepo: 'https://github.com/whoyoujoshin/aether',
    recommendedVersion: 'v1.0.7',
    compatibleVersions: ['v1.0.6', 'v1.0.7'],
    tag: 'v1.0.7',
    language: {
      type: 'go',
      version: '1.26'
    },
    binaries: {
      "linux/amd64": 'https://github.com/whoyoujoshin/aether/releases/download/v1.0.7/aether-linux-amd64.tar.gz?checksum=sha256:83d44ec208b85ccbe0427705be3621275be78010e9d5e0f3b33e924e6704ecba',
      "darwin/amd64": 'https://github.com/whoyoujoshin/aether/releases/download/v1.0.7/aether-macos-intel.tar.gz?checksum=sha256:2b9ea1bc4dd8dd3ebd901af9dc11786dc526ffe5c7d2dba8c343aa0440f679b0',
      "darwin/arm64": 'https://github.com/whoyoujoshin/aether/releases/download/v1.0.7/aether-macos-arm64.tar.gz?checksum=sha256:e9feed93e30d7c2912250033607b01fc70aa7efd78effe4106d38314b6d61d5c',
      "windows/amd64": 'https://github.com/whoyoujoshin/aether/releases/download/v1.0.7/aether-windows-amd64.tar.gz?checksum=sha256:71a510f219293dc01c10fd673ffe585f861e9369308c9ff9aa712463fa4ddff0'
    },
    sdk: {
      type: 'cosmos',
      version: '0.50.14'
    },
    consensus: {
      type: 'cometbft',
      version: '0.38.26'
    },
    ibc: {
      type: 'go',
      version: '8.8.0'
    },
    genesis: {
      genesisUrl: 'https://raw.githubusercontent.com/whoyoujoshin/aether/main/mainnet/genesis.json'
    }
  },
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/aether/images/aether.png',
    svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/aether/images/aether.svg'
  },
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/aether/images/aether.png',
      svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/aether/images/aether.svg',
      theme: {
        darkMode: true
      }
    }],
  apis: {
    rpc: [{
        address: 'https://rpc.aethchain.org',
        provider: 'Aether'
      }],
    rest: [{
        address: 'https://rest.aethchain.org',
        provider: 'Aether'
      }],
    grpc: [{
        address: 'grpc.aethchain.org:443',
        provider: 'Aether'
      }]
  },
  explorers: [{
      kind: 'aether-explorer',
      url: 'https://explorer.aethchain.org',
      txPage: 'https://explorer.aethchain.org/tx/${txHash}',
      accountPage: 'https://explorer.aethchain.org/address/${accountAddress}'
    }],
  keywords: [
    'proof-of-work',
    'post-quantum',
    'ml-dsa'
  ]
};
export default info;