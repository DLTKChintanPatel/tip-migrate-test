// LINT_TAG CC4CCFB224BD4D47D54A7149D7F951499923B4999BA8F4ADBA8C9023048F3C88
'use strict';
import DataSource from 'devextreme/data/data_source';
import $log from '../../../../scripts/hiram-logger.js';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component.js';

const AP = new WeakMap();

export type PartCriticalityCodeDomainEventType = 
    'PART_CRITICALITY_CODE_RECORD_CHANGED' |
    'SAVE_PART_CRITICALITY_CODE_CHANGES';

class PartCriticalityCodeDomain extends EventQueueService<PartCriticalityCodeDomainEventType, any> implements DomainInterface {
    recordEdited: boolean;
    newRecord: boolean;
    currentSelectedRecord: any;
    originalGridData: any;
    originalGridDataResults: any;
    isScreenReadOnly: boolean;
    query: {active: boolean, usingChildren: boolean, partCriticalityCode: string, partCriticalityDesc: string };
    currentRecordIndex: number;
    businessUnit: string;
    mapSource: DataSource;
    dataGrid: GridComponent;
    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear () {
        AP.set( this, {} );
        this.recordEdited = false;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly = false;
        this.query = {
            "active":        true,
            "usingChildren": false,
            "partCriticalityCode": "",
            "partCriticalityDesc": "",
        };
        this.mapSource = undefined;
    }

    createMapSource() {
        this.mapSource = new DataSource({
           "store":    this.originalGridData.slice(),
           "paginate": false
        });
    }

    dumpToLog () {
        $log.info( 'partCriticalityCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new PartCriticalityCodeDomain();
    }
}

export default PartCriticalityCodeDomain;