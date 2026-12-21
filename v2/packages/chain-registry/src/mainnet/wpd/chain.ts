import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chainName: 'wpd',
  status: 'live',
  networkType: 'mainnet',
  website: 'https://www.peaceism.io/',
  prettyName: 'WPD Mainnet',
  chainType: 'cosmos',
  chainId: 'wpd-mainnet-1',
  bech32Prefix: 'wpd',
  bech32Config: {
    bech32PrefixAccAddr: 'wpd',
    bech32PrefixAccPub: 'wpdpub',
    bech32PrefixValAddr: 'wpdvaloper',
    bech32PrefixValPub: 'wpdvaloperpub',
    bech32PrefixConsAddr: 'wpdvalcons',
    bech32PrefixConsPub: 'wpdvalconspub'
  },
  slip44: 118,
  daemonName: 'wpd-chaind',
  keyAlgos: ['secp256k1'],
  description: 'Cosmos SDK chain wpd-mainnet-1 using CometBFT. Daemon wpd-chaind. Native base denom pcsm, display PCSM, symbol PCSM, exponent 8. Genesis supply 10000000000000000000 raw (100,000,000,000 PCSM). Maximum supply 1000000000000000000000000 raw (10,000,000,000,000,000 PCSM). Fee and staking denom pcsm. Minimum gas price 0. A historical page figure of 10,000,000,000 BEP-20 tokens is not this supply. BEP-20 PCSMCOINS is a separate BNB Smart Chain asset at 18 decimals. This chain implements no conversion ratio.',
  fees: {
    feeTokens: [{
        denom: 'pcsm',
        fixedMinGasPrice: 0
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'pcsm'
      }],
    lockDuration: {
      time: '1814400s'
    }
  },
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/wpd/images/wpd.png'
    }],
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/wpd/images/wpd.png'
  },
  apis: {
    rpc: [{
        address: 'https://rpc.peaceism.io',
        provider: 'Peaceism'
      }],
    rest: [{
        address: 'https://api.peaceism.io',
        provider: 'Peaceism'
      }]
  },
  explorers: [{
      kind: 'WPD Explorer',
      url: 'https://explorer.peaceism.io'
    }]
};
export default info;