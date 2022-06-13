// LINT_TAG 8583134E26E9BEC58473C1C40FB407746DB165D3610A34FE314CC4B1BAEDEE05
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GManufacturer } from '../../../common/dataservice/domain/gManufacturer.model';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';

const AP = new WeakMap();

export type ManufacturerEventTypes = 'MANUFACTURER_RECORD_CHANGED' | 'CANCEL_MANUFACTURER_CHANGES' | 'CREATE_MANUFACTURER_RECORD' | 'DELETE_MANUFACTURER_RECORD' | 'SAVE_MANUFACTURER_CHANGES';

@Injectable({
    providedIn: 'root',
})

export class ManufacturerDomain extends EventQueueService<ManufacturerEventTypes, any> implements DomainInterface {
    active: boolean;
    queryData: {
        manufacturer: string,
        manufacturerDesc: string,
        city: string,
        state: string,
        zip: string,
        country: string,
        issuingAgencyCode: string,
        enterpriseIdentifier: string,
        usingChildren: boolean,
    }
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: (GManufacturer)[];
    currentRecordIndex: number;
    currentSelectedRecord: GManufacturer;
    currentManufacturerGridResults: (GManufacturer)[];
    businessUnit: string;
    screenReadOnly: boolean;
    gridSettings: any;
    dataGrid: GridComponent;
    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear() {
        AP.set(this, {});
        this.active = true;
        this.queryData = {
            manufacturer: '',
            manufacturerDesc: '',
            city: '',
            state: '',
            zip: '',
            country: '',
            issuingAgencyCode: '',
            enterpriseIdentifier: '',
            usingChildren: false,
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.currentManufacturerGridResults = [];
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.currentManufacturerGridResults;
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

    setOriginalGridData(originalGridData: any[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: any[]) {
        this.currentManufacturerGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: any) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
    dumpToLog() {
        $log.info('manufacturerDomain ', AP.get(this));
    }

    static factory() {
        return new ManufacturerDomain();
    }
}