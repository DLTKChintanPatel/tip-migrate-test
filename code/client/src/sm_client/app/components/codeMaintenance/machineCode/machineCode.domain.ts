// LINT_TAG B14D72AD46EF9D30F45DE4C91DA3F67098A60513ECBA9AB2903276A8808C071C
'use strict';
import DataSource from 'devextreme/data/data_source';
import $log from 'hlog';
import { EventQueueService } from '../../../appEvent/event.queue.service';

const AP = new WeakMap();

export type MachineCodeDomainEventType = 'MACHINE_CODE_RECORD_CHANGED' | 'SAVE_MACHINE_CODE_CHANGES';

class MachineCodeDomain extends EventQueueService<MachineCodeDomainEventType, any> implements DomainInterface {
    recordEdited: boolean;
    newRecord: boolean;
    currentSelectedRecord: any;
    originalGridData: any[];
    originalGridDataResults: any[];
    isScreenReadOnly: boolean;
    queryData: { active: boolean, allowQueryLbu: boolean, machine: string, machineDesc: string};
    currentRecordIndex: number;
    businessUnit: string;
    mapSource: DataSource;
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
        this.queryData = {
            "allowQueryLbu": false,
            "active":        true,
            "machine": null,
            "machineDesc": null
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
        $log.info( 'machineCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new MachineCodeDomain();
    }
}

export default MachineCodeDomain;