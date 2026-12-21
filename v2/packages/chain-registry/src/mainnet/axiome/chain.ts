import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chainName: 'axiome',
  status: 'live',
  networkType: 'mainnet',
  website: 'https://axiome.pro/',
  prettyName: 'Axiome',
  chainType: 'cosmos',
  chainId: 'axiome-3',
  preForkChainName: 'axiome1',
  bech32Prefix: 'axm',
  daemonName: 'axmd',
  nodeHome: '$HOME/.axmd',
  keyAlgos: ['secp256k1'],
  slip44: 546,
  fees: {
    feeTokens: [{
        denom: 'uaxm',
        fixedMinGasPrice: 1.5,
        lowGasPrice: 1.5,
        averageGasPrice: 1.65,
        highGasPrice: 7.4
      }]
  },
  codebase: {
    gitRepo: 'https://github.com/axiome-pro/axm-node',
    recommendedVersion: 'v2.3.0',
    compatibleVersions: ['v2.3.0'],
    consensus: {
      type: 'cometbft',
      version: 'v0.38.27'
    },
    sdk: {
      type: 'cosmos',
      version: 'v0.53.9'
    },
    cosmwasm: {
      version: 'v0.60.11',
      enabled: true
    }
  },
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/axiome/images/axiome.png'
  },
  apis: {
    rpc: [{
        address: 'https://api-chain.axiomechain.org',
        provider: 'Axiome'
      }],
    rest: [{
        address: 'https://axm-lcd.trickle.pro',
        provider: 'Trickle'
      }]
  },
  explorers: [{
      kind: 'Axiome Explorer',
      url: 'https://axiomechain.pro',
      txPage: 'https://axiomechain.pro/transactions/${txHash}',
      accountPage: 'https://axiomechain.pro/address/${accountAddress}'
    }, {
      kind: 'AxiomeScan',
      url: 'https://axiomescan.pro',
      txPage: 'https://axiomescan.pro/tx/${txHash}',
      accountPage: 'https://axiomescan.pro/address/${accountAddress}',
      validatorPage: 'https://axiomescan.pro/validators/${validatorAddress}',
      blockPage: 'https://axiomescan.pro/blocks/${blockHeight}'
    }],
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/axiome/images/axiome.png'
    }]
};
export default info;