// LINT_TAG B14D72AD46EF9D30F45DE4C91DA3F67098A60513ECBA9AB2903276A8808C071C
'use strict';
import DataSource from 'devextreme/data/data_source';
// TODO: Fix hlog import - import $log from "hlog";
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { Injectable } from '@angular/core';
import { SpcMachines } from 'src/sm_client/app/common/dataservice/domain/spcMachines.model';
import { DomainInterface } from "../../../interfaces/domain.interface";

const AP = new WeakMap();

export type MachineCodeDomainEventType = 'MACHINE_CODE_RECORD_CHANGED' | 'SAVE_MACHINE_CODE_CHANGES';

@Injectable({
    providedIn: 'root',
})

export class MachineCodeDomain extends EventQueueService<MachineCodeDomainEventType, any> implements DomainInterface {
    recordEdited: boolean;
    newRecord: boolean;
    currentSelectedRecord: SpcMachines;
    originalGridData: SpcMachines[];
    originalGridDataResults: (SpcMachines)[];
    isScreenReadOnly: boolean;
    dataGrid: GridComponent;
    queryData: { active: boolean, allowQueryLbu: boolean, machine: string, machineDesc: string};
    userData: { active: boolean, allowQueryLbu: boolean, machine: string, machineDesc: string};
    currentRecordIndex: number;
    businessUnit: string;
    mapSource: DataSource;
    machineCodeGridState: any;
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
        this.userData = {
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
        // TODO: Fix hlog usage - $log.info( 'machineCodeDomain ', AP.get( this ) );
    }
    public getCurrentSelectedRecord(): any {
        return this.currentSelectedRecord;
    }

    public setCurrentSelectedRecord(currentSelectedRecord: any): void {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    public getOriginalGridData(): any {
        return this.originalGridData;
    }

    public setOriginalGridData(originalGridData: any): void {
        this.originalGridData = originalGridData;
    }

    public getOriginalGridDataResults(): any {
        return this.originalGridDataResults;
    }

    public setOriginalGridDataResults(originalGridDataResults: any): void {
        this.originalGridDataResults = originalGridDataResults;
    }

    public getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    public setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
    }

    public getMachineCodeGridState(): any {
        return this.machineCodeGridState;
    }

    public setMachineCodeGridState(machineCodeGridState: any): void {
        this.machineCodeGridState = machineCodeGridState;
    }
}