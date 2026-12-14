import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chainName: 'tatcoin',
  chainType: 'cosmos',
  chainId: 'tat-1',
  prettyName: 'TatCoin',
  status: 'live',
  networkType: 'mainnet',
  website: 'https://tat-coin.duckdns.org',
  explorers: [{
      kind: 'TatCoin Explorer',
      url: 'https://tat-coin.duckdns.org/explorer',
      txPage: 'https://tat-coin.duckdns.org/explorer?tx={txHash}'
    }],
  bech32Prefix: 'tat',
  daemonName: 'tatcoind',
  nodeHome: '$HOME/.tatcoin',
  keyAlgos: ['secp256k1'],
  slip44: 118,
  fees: {
    feeTokens: [{
        denom: 'utat',
        lowGasPrice: 0.025,
        averageGasPrice: 0.03,
        highGasPrice: 0.04
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'utat'
      }]
  },
  codebase: {
    gitRepo: 'https://github.com/alltest0777/tatcoin',
    genesis: {
      genesisUrl: 'https://raw.githubusercontent.com/alltest0777/tatcoin/8e71fb13aba413e4ba8e41e0ae8464219efc41ca/networks/tat-1/genesis.json'
    }
  },
  apis: {
    rpc: [{
        address: 'https://tat-coin.duckdns.org/rpc/',
        provider: 'TatCoin'
      }],
    rest: [{
        address: 'https://tat-coin.duckdns.org',
        provider: 'TatCoin'
      }]
  }
};
export default info;