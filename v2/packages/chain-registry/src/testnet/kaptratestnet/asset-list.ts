import { AssetList } from '@chain-registry/types';
const info: AssetList = {
  $schema: '../../assetlist.schema.json',
  chainName: 'kaptratestnet',
  assets: [{
      description: 'The native token of the Kaptra Testnet, used for fees, staking and governance.',
      denomUnits: [{
          denom: 'ukptr',
          exponent: 0
        }, {
          denom: 'kptr',
          exponent: 6
        }],
      typeAsset: 'sdk.coin',
      base: 'ukptr',
      name: 'Kaptra',
      display: 'kptr',
      symbol: 'KPTR',
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/testnets/kaptratestnet/images/kaptra.png',
        svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/testnets/kaptratestnet/images/kaptra.svg'
      },
      images: [{
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/testnets/kaptratestnet/images/kaptra.png',
          svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/testnets/kaptratestnet/images/kaptra.svg',
          theme: {
            circle: false
          }
        }]
    }]
};
export default info;