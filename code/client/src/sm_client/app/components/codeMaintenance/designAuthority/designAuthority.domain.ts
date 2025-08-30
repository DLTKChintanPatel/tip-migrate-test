// LINT_TAG 52CDD1931DD62C2F49BDC99B98F1335C45C86478CE851766DD212C87A9463633
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Injectable } from '@angular/core';
import { GDesignAuthority } from 'src/sm_client/app/common/dataservice/domain/gDesignAuthority.model';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type DesignAuthorityDomainEventTypes = 'RECORD_CHANGED' | 'DELETE_DATA' | 'SAVE_DATA' | 'CANCEL_DATA' | 'CREATE_DATA';

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})
export class DesignAuthorityDomain extends EventQueueService<DesignAuthorityDomainEventTypes, any> implements DomainInterface {
    mapSource: any[];
    active: boolean;
    queryData: {usingChildren: boolean, designAuthority: string, description: string};
    userData: {usingChildren: boolean, designAuthority: string, description: string};
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: (GDesignAuthority)[];
    gridSettings: {};
    gridDataResults: (GDesignAuthority)[];
    currentRecordIndex: number;
    currentSelectedRecord: GDesignAuthority;
    businessUnit: string;
    viewOnly: boolean;
    dataGrid: GridComponent;
    
    constructor () {
        super();
        this.clear();
    }
    
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
        this.clear();
    }

    shouldClear(userData: any): boolean {
        return userData && this.businessUnit != userData.businessUnit;
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = {
            usingChildren: false,
            designAuthority: null,
            description: null
        }
        this.userData = {
            usingChildren: false,
            designAuthority: null,
            description: null
        }
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridSettings = {};
        this.gridDataResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
    }

    dumpToLog () {
        // TODO: Fix hlog usage - $log.info( 'DesignAuthorityDomain ', AP.get( this ) );
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentDesignAuthorityGridResults() {
        return this.gridDataResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: GDesignAuthority[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentDesignAuthorityGridResults(currentCountryCodeGridResults: GDesignAuthority[]) {
        this.gridDataResults = currentCountryCodeGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GDesignAuthority) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}