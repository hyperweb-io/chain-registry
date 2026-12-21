import { AssetList } from '@chain-registry/types';
const info: AssetList = {
  $schema: '../../assetlist.schema.json',
  chainName: 'xiontestnet2',
  assets: [
    {
      description: 'Verona is the intelligence layer for AI.',
      extendedDescription: 'Verona is the intelligence layer for AI. It makes user-verified data portable, private, and programmable, so agents can transact on information the user actually owns.',
      denomUnits: [{
          denom: 'uxion',
          exponent: 0,
          aliases: ['microxion']
        }, {
          denom: 'XION',
          exponent: 6,
          aliases: ['xion', 'VERONA']
        }],
      base: 'uxion',
      display: 'VERONA',
      name: 'Verona',
      symbol: 'VERONA',
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/xion/images/verona-main.png',
        svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/xion/images/verona-main.svg'
      },
      images: [{
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/xion/images/verona-main.png',
          svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/xion/images/verona-main.svg'
        }],
      socials: {
        discord: 'https://discord.com/invite/burnt',
        github: 'https://github.com/burnt-labs',
        telegram: 'https://t.me/xion_announcements',
        website: 'https://verona.dev',
        x: 'https://x.com/burnt_xion'
      },
      typeAsset: 'sdk.coin',
      coingeckoId: 'xion-2'
    },
    {
      description: 'Verona USD (verUSD), a U.S. dollar stablecoin issued via Brale.',
      denomUnits: [{
          denom: 'factory/xion17grq736740r70awldugfs3mls3stu9haewctv2/verusd',
          exponent: 0,
          aliases: ['uverusd']
        }, {
          denom: 'verUSD',
          exponent: 6
        }],
      typeAsset: 'sdk.coin',
      base: 'factory/xion17grq736740r70awldugfs3mls3stu9haewctv2/verusd',
      name: 'Verona USD',
      display: 'verUSD',
      symbol: 'verUSD',
      traces: [{
          type: 'test-mintage',
          counterparty: {
            chainName: 'xion',
            baseDenom: 'factory/xion17grq736740r70awldugfs3mls3stu9haewctv2/verusd'
          },
          provider: 'Brale'
        }],
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/xion/images/verusd.png',
        svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/xion/images/verusd.svg'
      },
      images: [{
          imageSync: {
            chainName: 'xion',
            baseDenom: 'factory/xion17grq736740r70awldugfs3mls3stu9haewctv2/verusd'
          },
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/xion/images/verusd.png',
          svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/xion/images/verusd.svg',
          theme: {
            circle: true
          }
        }],
      keywords: ['stablecoin']
    },
    {
      denomUnits: [{
          denom: 'ibc/13B2C536BB057AC79D5616B8EA1B9540EC1F2170718CAFF6F0083C966FFFED0B',
          exponent: 0,
          aliases: ['uosmo']
        }, {
          denom: 'osmo',
          exponent: 6
        }],
      typeAsset: 'ics20',
      base: 'ibc/13B2C536BB057AC79D5616B8EA1B9540EC1F2170718CAFF6F0083C966FFFED0B',
      name: 'Osmosis OSMO Token',
      display: 'osmo',
      symbol: 'OSMO',
      traces: [{
          type: 'ibc',
          counterparty: {
            chainName: 'osmosistestnet',
            baseDenom: 'uosmo',
            channelId: 'channel-10231'
          },
          chain: {
            channelId: 'channel-2',
            path: 'transfer/channel-2/uosmo'
          }
        }],
      images: [{
          imageSync: {
            chainName: 'osmosistestnet',
            baseDenom: 'uosmo'
          },
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/osmosis/images/osmo.png',
          svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/osmosis/images/osmo.svg'
        }],
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/osmosis/images/osmo.png',
        svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/osmosis/images/osmo.svg'
      },
      coingeckoId: 'osmosis'
    },
    {
      denomUnits: [{
          denom: 'ibc/6490A7EAB61059BFC1CDDEB05917DD70BDF3A611654162A1A47DB930D40D8AF4',
          exponent: 0,
          aliases: ['uusdc']
        }, {
          denom: 'usdc',
          exponent: 6
        }],
      typeAsset: 'ics20',
      base: 'ibc/6490A7EAB61059BFC1CDDEB05917DD70BDF3A611654162A1A47DB930D40D8AF4',
      name: 'Noble USDC Token',
      display: 'usdc',
      symbol: 'USDC.n',
      coingeckoId: 'usd-coin',
      traces: [{
          type: 'ibc',
          counterparty: {
            chainName: 'nobletestnet',
            baseDenom: 'uusdc',
            channelId: 'channel-333'
          },
          chain: {
            channelId: 'channel-3',
            path: 'transfer/channel-3/uusdc'
          }
        }],
      images: [{
          imageSync: {
            chainName: 'nobletestnet',
            baseDenom: 'uusdc'
          },
          svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/_non-cosmos/ethereum/images/usdc.svg',
          png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/_non-cosmos/ethereum/images/usdc.png',
          theme: {
            circle: true
          }
        }],
      logoURIs: {
        png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/_non-cosmos/ethereum/images/usdc.png',
        svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/_non-cosmos/ethereum/images/usdc.svg'
      }
    }
  ]
};
export default info;