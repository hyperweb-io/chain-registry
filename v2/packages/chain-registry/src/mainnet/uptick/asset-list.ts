import { AssetList } from '@chain-registry/types';
const info: AssetList = {
  $schema: '../assetlist.schema.json',
  chainName: 'uptick',
  assets: [
    {
      description: 'The native token of Uptick',
      denomUnits: [{
          denom: 'auptick',
          exponent: 0
        }, {
          denom: 'uptick',
          exponent: 18
        }],
      base: 'auptick',
      name: 'Uptick',
      display: 'uptick',
      symbol: 'UPTICK',
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.png',
        svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.svg'
      },
      images: [{
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.png',
          svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/uptick/images/uptick.svg'
        }],
      typeAsset: 'sdk.coin'
    },
    {
      description: 'The native token of Injective, transferred to Uptick via IBC (channel-6 <-> channel-512)',
      denomUnits: [{
          denom: 'ibc/A7454562FF29FE068F42F9DE4805ABEF54F599D1720B345D6518D9B5C64EA6D2',
          exponent: 0
        }, {
          denom: 'inj',
          exponent: 18
        }],
      base: 'ibc/A7454562FF29FE068F42F9DE4805ABEF54F599D1720B345D6518D9B5C64EA6D2',
      name: 'Injective Token',
      display: 'inj',
      symbol: 'INJ',
      coingeckoId: 'injective-protocol',
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/injective/images/inj.png',
        svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/injective/images/inj.svg'
      },
      images: [{
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/injective/images/inj.png',
          svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/injective/images/inj.svg'
        }],
      typeAsset: 'ics20',
      traces: [{
          type: 'ibc',
          counterparty: {
            chainName: 'injective',
            baseDenom: 'inj',
            channelId: 'channel-512'
          },
          chain: {
            channelId: 'channel-6',
            path: 'transfer/channel-6/inj'
          }
        }]
    },
    {
      description: 'Circle\'s native USDC deployed on Injective (erc20:0xa00C59fF5a080D2b954d0c75e46E22a0c371235a), transferred to Uptick via IBC',
      denomUnits: [{
          denom: 'ibc/14D04D4BF1904C18B92D6BEA650AC1EFD97C8EBE8A093DB95A33EB2DE7751632',
          exponent: 0
        }, {
          denom: 'usdc',
          exponent: 6
        }],
      base: 'ibc/14D04D4BF1904C18B92D6BEA650AC1EFD97C8EBE8A093DB95A33EB2DE7751632',
      name: 'USDC',
      display: 'usdc',
      symbol: 'USDC',
      coingeckoId: 'usd-coin',
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/_non-cosmos/ethereum/images/usdc.png',
        svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/_non-cosmos/ethereum/images/usdc.svg'
      },
      images: [{
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/_non-cosmos/ethereum/images/usdc.png',
          svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/_non-cosmos/ethereum/images/usdc.svg'
        }],
      typeAsset: 'ics20',
      traces: [{
          type: 'ibc',
          counterparty: {
            chainName: 'injective',
            baseDenom: 'erc20:0xa00C59fF5a080D2b954d0c75e46E22a0c371235a',
            channelId: 'channel-512'
          },
          chain: {
            channelId: 'channel-6',
            path: 'transfer/channel-6/erc20:0xa00C59fF5a080D2b954d0c75e46E22a0c371235a'
          }
        }]
    },
    {
      description: 'Tether USD from Ethereum, bridged to Cosmos Hub via IBC Eureka (client 08-wasm-1369) and transferred to Uptick via IBC (channel-7 <-> channel-1945)',
      denomUnits: [{
          denom: 'ibc/96E597DC19A650796776F17D973CCB4A9CE5CE4B6F947317E14AEFF4BF33BA0E',
          exponent: 0
        }, {
          denom: 'usdt',
          exponent: 6
        }],
      base: 'ibc/96E597DC19A650796776F17D973CCB4A9CE5CE4B6F947317E14AEFF4BF33BA0E',
      name: 'Tether USD',
      display: 'usdt',
      symbol: 'USDT',
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/_non-cosmos/ethereum/images/usdt.png',
        svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/_non-cosmos/ethereum/images/usdt.svg'
      },
      images: [{
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/_non-cosmos/ethereum/images/usdt.png',
          svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/_non-cosmos/ethereum/images/usdt.svg'
        }],
      typeAsset: 'ics20',
      traces: [{
          type: 'ibc-bridge',
          counterparty: {
            chainName: 'ethereum',
            baseDenom: '0xdac17f958d2ee523a2206206994597c13d831ec7',
            channelId: 'channel-0'
          },
          chain: {
            channelId: '08-wasm-1369',
            path: 'transfer/08-wasm-1369/0xdac17f958d2ee523a2206206994597c13d831ec7'
          },
          provider: 'Eureka'
        }, {
          type: 'ibc',
          counterparty: {
            chainName: 'cosmoshub',
            baseDenom: 'ibc/E7E51FFF94A8B55BE84CEB0345E5CAF0A5DAEB374C6806CE908098B8996C7782',
            channelId: 'channel-1945'
          },
          chain: {
            channelId: 'channel-7',
            path: 'transfer/channel-7/transfer/08-wasm-1369/0xdac17f958d2ee523a2206206994597c13d831ec7'
          }
        }]
    },
    {
      description: 'The native token of Cosmos Hub, transferred to Uptick via IBC (channel-7 <-> channel-1945)',
      denomUnits: [{
          denom: 'ibc/25418646C017D377ADF3202FF1E43590D0DAE3346E594E8D78176A139A928F88',
          exponent: 0
        }, {
          denom: 'atom',
          exponent: 6
        }],
      base: 'ibc/25418646C017D377ADF3202FF1E43590D0DAE3346E594E8D78176A139A928F88',
      name: 'Cosmos Hub Atom',
      display: 'atom',
      symbol: 'ATOM',
      coingeckoId: 'cosmos',
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/cosmoshub/images/atom.png',
        svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/cosmoshub/images/atom.svg'
      },
      images: [{
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/cosmoshub/images/atom.png',
          svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/cosmoshub/images/atom.svg'
        }],
      typeAsset: 'ics20',
      traces: [{
          type: 'ibc',
          counterparty: {
            chainName: 'cosmoshub',
            baseDenom: 'uatom',
            channelId: 'channel-1945'
          },
          chain: {
            channelId: 'channel-7',
            path: 'transfer/channel-7/uatom'
          }
        }]
    }
  ]
};
export default info;