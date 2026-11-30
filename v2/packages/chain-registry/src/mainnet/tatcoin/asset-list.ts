import { AssetList } from '@chain-registry/types';
const info: AssetList = {
  $schema: '../assetlist.schema.json',
  chainName: 'tatcoin',
  assets: [{
      description: 'The native staking and transaction fee token of the TatCoin blockchain.',
      denomUnits: [{
          denom: 'utat',
          exponent: 0,
          aliases: ['microtat']
        }, {
          denom: 'TAT',
          exponent: 6
        }],
      typeAsset: 'sdk.coin',
      base: 'utat',
      display: 'TAT',
      name: 'TatCoin',
      symbol: 'TAT',
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/tatcoin/images/tatcoin.png'
      },
      images: [{
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/tatcoin/images/tatcoin.png'
        }]
    }]
};
export default info;