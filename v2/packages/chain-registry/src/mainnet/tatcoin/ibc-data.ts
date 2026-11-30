import { IBCData } from '@chain-registry/types';
const info: IBCData[] = [{
    $schema: '../ibc_data.schema.json',
    chain1: {
      chainName: 'osmosis',
      clientId: '07-tendermint-3775',
      connectionId: 'connection-11107',
      chainId: 'osmosis-1'
    },
    chain2: {
      chainName: 'tatcoin',
      clientId: '07-tendermint-1',
      connectionId: 'connection-1',
      chainId: 'tat-1'
    },
    channels: [{
        chain1: {
          channelId: 'channel-111108',
          portId: 'transfer'
        },
        chain2: {
          channelId: 'channel-1',
          portId: 'transfer'
        },
        ordering: 'unordered',
        version: 'ics20-1',
        tags: {
          status: 'ACTIVE',
          preferred: true
        }
      }]
  }];
export default info;