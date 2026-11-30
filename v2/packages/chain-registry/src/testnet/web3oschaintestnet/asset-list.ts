import { AssetList } from '@chain-registry/types';
const info: AssetList = {
  $schema: '../../assetlist.schema.json',
  chainName: 'web3oschaintestnet',
  assets: [{
      description: 'The WEB3OS token.',
      denomUnits: [{
          denom: 'nweb3os',
          exponent: 0
        }, {
          denom: 'web3os',
          exponent: 9
        }],
      base: 'nweb3os',
      name: 'web3os.space',
      display: 'web3os',
      symbol: 'WEB3OS',
      typeAsset: 'sdk.coin',
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/testnets/web3oschaintestnet/images/web3os.png'
      },
      images: [{
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/testnets/web3oschaintestnet/images/web3os.png'
        }]
    }]
};
export default info;