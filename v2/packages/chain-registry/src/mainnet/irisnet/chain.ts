import { Chain } from '@chain-registry/types';
const info: Chain = {
  $schema: '../chain.schema.json',
  chainName: 'irisnet',
  status: 'live',
  networkType: 'mainnet',
  prettyName: 'IRISnet',
  chainType: 'cosmos',
  chainId: 'irishub-2',
  preForkChainName: 'irisnet1',
  bech32Prefix: 'iaa',
  daemonName: 'iris',
  nodeHome: '$HOME/.iris',
  keyAlgos: ['secp256k1'],
  slip44: 118,
  fees: {
    feeTokens: [{
        denom: 'uiris',
        lowGasPrice: 0.2,
        averageGasPrice: 0.3,
        highGasPrice: 0.4
      }]
  },
  staking: {
    stakingTokens: [{
        denom: 'uiris'
      }]
  },
  codebase: {
    gitRepo: 'https://github.com/irisnet/irishub',
    recommendedVersion: 'v5.0.0',
    compatibleVersions: ['v5.0.0'],
    genesis: {
      genesisUrl: 'https://irishub-snapshot.oss-ap-southeast-1.aliyuncs.com/genesis.json'
    }
  },
  logoURIs: {
    png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/irisnet/images/iris.png',
    svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/irisnet/images/iris.svg'
  },
  apis: {
    rpc: [{
        address: 'https://rpc.irishub-2.irisnet.org',
        provider: 'IRISnet'
      }, {
        address: 'https://mainnet-iris-rpc.konsortech.xyz',
        provider: 'KonsorTech'
      }],
    rest: [{
        address: 'https://api.irishub-2.irisnet.org',
        provider: 'IRISnet'
      }, {
        address: 'https://mainnet-iris-api.konsortech.xyz',
        provider: 'KonsorTech'
      }],
    grpc: [],
    evmHttpJsonrpc: [{
        address: 'https://mainnet-iris-evm.konsortech.xyz',
        provider: 'KonsorTech'
      }]
  },
  explorers: [
    {
      kind: 'Mintscan',
      url: 'https://mintscan.io/iris/',
      txPage: 'https://mintscan.io/iris/tx/${txHash}',
      accountPage: 'https://mintscan.io/iris/address/${accountAddress}'
    },
    {
      kind: 'IRIScan',
      url: 'https://irisscan.io/',
      txPage: 'https://irisscan.io/#/txs/${txHash}',
      accountPage: 'https://irisscan.io/#/address/${accountAddress}'
    },
    {
      kind: 'Valopers',
      url: 'https://iris.valopers.com/',
      txPage: 'https://iris.valopers.com/transactions/${txHash}',
      accountPage: 'https://iris.valopers.com/account/${accountAddress}'
    },
    {
      kind: 'KonsorTech',
      url: 'https://explorer.konsortech.xyz/iris',
      txPage: 'https://explorer.konsortech.xyz/iris/tx/${txHash}'
    },
    {
      kind: 'ezstaking',
      url: 'https://ezstaking.app/irisnet',
      txPage: 'https://ezstaking.app/irisnet/txs/${txHash}',
      accountPage: 'https://ezstaking.app/irisnet/account/${accountAddress}'
    },
    {
      kind: 'Stakeflow',
      url: 'https://stakeflow.io/irisnet',
      txPage: 'https://stakeflow.io/irisnet/transactions/${txHash}',
      accountPage: 'https://stakeflow.io/irisnet/accounts/${accountAddress}'
    },
    {
      kind: 'atomscan',
      url: 'https://atomscan.com/iris-network',
      txPage: 'https://atomscan.com/iris-network/transactions/${txHash}',
      accountPage: 'https://atomscan.com/iris-network/accounts/${accountAddress}'
    }
  ],
  images: [{
      png: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/irisnet/images/iris.png',
      svg: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/irisnet/images/iris.svg'
    }],
  snapshots: []
};
export default info;