import { AssetList } from '@chain-registry/types';
const info: AssetList = {
  $schema: '../assetlist.schema.json',
  chainName: 'kripton',
  assets: [{
      description: 'Native coin of the KRIPTON blockchain. Fixed total supply of 10,000,000 KPT, no inflation.',
      denomUnits: [{
          denom: 'ukpt',
          exponent: 0
        }, {
          denom: 'kpt',
          exponent: 8
        }],
      typeAsset: 'sdk.coin',
      base: 'ukpt',
      name: 'KRIPTON',
      display: 'kpt',
      symbol: 'KPT',
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/kripton/images/kpt.png'
      },
      images: [{
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/kripton/images/kpt.png',
          theme: {
            circle: true,
            darkMode: false
          }
        }],
      socials: {
        website: 'https://kripton.live'
      }
    }]
};
export default info;