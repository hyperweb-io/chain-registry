import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../../chain.schema.json',
  chainName: 'web3oschaintestnet',
  chainType: 'cosmos',
  status: 'live',
  networkType: 'testnet',
  prettyName: 'Web3OS Testnet',
  chainId: 'web3oschain-testnet-1',
  website: 'https://web3os.space',
  bech32Prefix: 'web3os',
  daemonName: 'web3osd',
  nodeHome: '$HOME/.web3osd/testnet-g1',
  keyAlgos: ['ethsecp256k1'],
  slip44: 60,
  fees: {
    feeTokens: [{
        denom: 'nweb3os',
        fixedMinGasPrice: 1,
        lowGasPrice: 1,
        averageGasPrice: 1,
        highGasPrice: 1
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'nweb3os'
      }],
    lockDuration: {
      time: '1814400s'
    }
  },
  apis: {
    rpc: [{
        address: 'https://rpc.testnet.web3os.space',
        provider: 'Web3OS'
      }],
    rest: [{
        address: 'https://rest.testnet.web3os.space',
        provider: 'Web3OS'
      }]
  },
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/testnets/web3oschaintestnet/images/web3os.png'
  },
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/testnets/web3oschaintestnet/images/web3os.png'
    }]
};
export default info;