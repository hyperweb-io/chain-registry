import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../../chain.schema.json',
  chainName: 'origintestnet',
  status: 'live',
  networkType: 'testnet',
  website: 'https://uptick.network/',
  prettyName: 'Origin Testnet',
  chainType: 'cosmos',
  chainId: 'origin_1170-3',
  bech32Prefix: 'uptick',
  daemonName: 'uptickd',
  nodeHome: '$HOME/.uptickd',
  keyAlgos: ['ethsecp256k1'],
  slip44: 60,
  fees: {
    feeTokens: [{
        denom: 'auoc',
        fixedMinGasPrice: 10000000000,
        lowGasPrice: 13000000000,
        averageGasPrice: 16000000000,
        highGasPrice: 20000000000
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'auoc'
      }]
  },
  codebase: {
    gitRepo: 'https://github.com/UptickNetwork/uptick',
    recommendedVersion: 'v0.5.1-t2',
    compatibleVersions: ['v0.5.1-t2'],
    consensus: {
      type: 'cometbft',
      version: 'v0.38.25'
    },
    sdk: {
      type: 'cosmos',
      version: 'v0.53.8'
    }
  },
  apis: {
    rpc: [{
        address: 'https://rpc.origin.uptick.network',
        provider: 'Uptick'
      }],
    rest: [{
        address: 'https://rest.origin.uptick.network',
        provider: 'Uptick'
      }],
    evmHttpJsonrpc: [{
        address: 'https://json-rpc.origin.uptick.network',
        provider: 'Uptick'
      }]
  },
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.png',
      svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.svg'
    }]
};
export default info;