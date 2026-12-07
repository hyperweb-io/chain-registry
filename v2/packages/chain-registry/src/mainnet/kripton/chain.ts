import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chainName: 'kripton',
  status: 'live',
  networkType: 'mainnet',
  website: 'https://kripton.live',
  prettyName: 'KRIPTON',
  chainType: 'cosmos',
  chainId: 'kripton-1',
  bech32Prefix: 'kripton',
  daemonName: 'kriptond',
  nodeHome: '$HOME/.kripton',
  keyAlgos: ['secp256k1'],
  slip44: 118,
  fees: {
    feeTokens: [{
        denom: 'ukpt',
        fixedMinGasPrice: 1,
        lowGasPrice: 1,
        averageGasPrice: 1.5,
        highGasPrice: 2
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'ukpt'
      }]
  },
  codebase: {
    consensus: {
      type: 'cometbft',
      version: 'v0.38.26'
    },
    sdk: {
      type: 'cosmos',
      version: 'v0.53.8'
    },
    ibc: {
      type: 'go',
      version: 'v10.7.0'
    },
    genesis: {
      genesisUrl: 'https://kripton.live/genesis.json'
    },
    recommendedVersion: 'v0.2.0',
    compatibleVersions: ['v0.2.0']
  },
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/kripton/images/kpt.png',
      theme: {
        circle: true,
        darkMode: false
      }
    }],
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/kripton/images/kpt.png'
  },
  apis: {
    rpc: [{
        address: 'https://rpc.kripton.live',
        provider: 'KRIPTON'
      }],
    rest: [{
        address: 'https://api.kripton.live',
        provider: 'KRIPTON'
      }],
    grpc: [{
        address: 'api.kripton.live:443',
        provider: 'KRIPTON'
      }]
  },
  explorers: [{
      kind: 'kripton-explorer',
      url: 'https://kripton.live/explorer/',
      txPage: 'https://kripton.live/explorer/#/tx/${txHash}',
      accountPage: 'https://kripton.live/explorer/#/account/${accountAddress}'
    }]
};
export default info;