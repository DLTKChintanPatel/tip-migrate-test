// LINT_TAG CC4CCFB224BD4D47D54A7149D7F951499923B4999BA8F4ADBA8C9023048F3C88
'use strict';
import { Injectable } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
import $log from '../../../../scripts/hiram-logger.js';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component.js';
import { GPartCriticality } from 'src/sm_client/app/common/dataservice/domain/gPartCriticality.model.js';
import { DomainInterface } from "../../../interfaces/domain.interface";

const AP = new WeakMap();

export type PartCriticalityCodeDomainEventType = 
    'PART_CRITICALITY_CODE_RECORD_CHANGED' |
    'SAVE_PART_CRITICALITY_CODE_CHANGES';

@Injectable({
    providedIn: 'root',
})

export class PartCriticalityCodeDomain extends EventQueueService<PartCriticalityCodeDomainEventType, any> implements DomainInterface {
    recordEdited: boolean;
    newRecord: boolean;
    currentSelectedRecord: GPartCriticality;
    originalGridData: (GPartCriticality)[];
    originalGridDataResults: (GPartCriticality)[];
    isScreenReadOnly: boolean;
    query: {active: boolean, usingChildren: boolean, partCriticalityCode: string, partCriticalityDesc: string };
    currentRecordIndex: number;
    businessUnit: string;
    mapSource: DataSource;
    dataGrid: GridComponent;
    partCriticalityGridState: any;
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
            "partCriticalityCode": null,
            "partCriticalityDesc": null,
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
        // TODO: Fix hlog usage - $log.info( 'partCriticalityCodeDomain ', AP.get( this ) );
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

    public getPartCriticalityGridState(): any {
        return this.partCriticalityGridState;
    }

    public setPartCriticalityGridState(partCriticalityGridState: any): void {
        this.partCriticalityGridState = partCriticalityGridState;
    }

}