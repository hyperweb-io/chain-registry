import { AssetList } from '@chain-registry/types';
const info: AssetList = {
  $schema: '../assetlist.schema.json',
  chainName: 'aether',
  assets: [{
      description: 'The native token of Aether, paid to native proof-of-work miners and used for fees.',
      denomUnits: [{
          denom: 'uaeth',
          exponent: 0
        }, {
          denom: 'aeth',
          exponent: 6
        }],
      typeAsset: 'sdk.coin',
      base: 'uaeth',
      name: 'Aether',
      display: 'aeth',
      symbol: 'AETH',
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
      socials: {
        website: 'https://explorer.aethchain.org',
        x: 'https://x.com/BuildAether'
      }
    }]
};
export default info;