import { AssetList } from '@chain-registry/types';
const info: AssetList = {
  $schema: '../assetlist.schema.json',
  chainName: 'wpd',
  assets: [{
      description: 'Native L1 denom pcsm on wpd-mainnet-1. Display PCSM, exponent 8. Genesis supply 10000000000000000000 raw (100,000,000,000 PCSM). Maximum supply 1000000000000000000000000 raw (10,000,000,000,000,000 PCSM). Bank metadata name PEACEISM ECOSYSTEM COINS. A historical page figure of 10,000,000,000 is not this supply. BEP-20 PCSMCOINS (BNB Smart Chain 0x13bA6d98888EA22531478B416cc0Af499dC255Ae, 18 decimals) is a separate asset. This chain implements no conversion ratio.',
      denomUnits: [{
          denom: 'pcsm',
          exponent: 0
        }, {
          denom: 'PCSM',
          exponent: 8
        }],
      typeAsset: 'sdk.coin',
      base: 'pcsm',
      name: 'PEACEISM ECOSYSTEM COINS',
      display: 'PCSM',
      symbol: 'PCSM',
      images: [{
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/wpd/images/wpd.png'
        }],
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/wpd/images/wpd.png'
      },
      socials: {
        website: 'https://www.peaceism.io/'
      }
    }]
};
export default info;