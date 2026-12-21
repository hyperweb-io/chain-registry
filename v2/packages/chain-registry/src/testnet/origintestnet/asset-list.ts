import { AssetList } from '@chain-registry/types';
const info: AssetList = {
  $schema: '../../assetlist.schema.json',
  chainName: 'origintestnet',
  assets: [{
      description: 'The native test token of Origin Testnet (Uptick Network)',
      denomUnits: [{
          denom: 'auoc',
          exponent: 0
        }, {
          denom: 'uoc',
          exponent: 18
        }],
      base: 'auoc',
      name: 'UOC',
      display: 'uoc',
      symbol: 'UOC',
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.png',
        svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.svg'
      },
      images: [{
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.png',
          svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.svg'
        }],
      typeAsset: 'sdk.coin'
    }]
};
export default info;