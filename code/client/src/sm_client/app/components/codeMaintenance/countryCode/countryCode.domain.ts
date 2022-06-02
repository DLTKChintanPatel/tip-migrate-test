// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component.js';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import { GCountryCode } from 'src/sm_client/app/common/dataservice/domain/gCountryCode.model.js';

export type CountryCodeDomainEventTypes = 'COUNTRY_CODE_RECORD_CHANGED' |
    'CREATE_COUNTRY_CODE_RECORD' |
    'CANCEL_COUNTRY_CODE_CHANGES' |
    'SAVE_COUNTRY_CODE_CHANGES';

@Injectable({
  providedIn: 'root',
})
export class CountryCodeDomain extends EventQueueService<CountryCodeDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number;
    currentCountryCodeGridResults: (GCountryCode) [];
    recordEdited: boolean;
    currentSelectedRecord: GCountryCode;
    originalGridData: (GCountryCode) [];
    newRecord: boolean;
    saveDataDisable: boolean;
    queryData: { active: boolean; countryName: string; countryCode: string};
    businessUnit: string;
    firstLoad: boolean;
    dataGrid: GridComponent;
    gridSettings: any;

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
        this.queryData = {
            active: true,
            countryName: null,
            countryCode: null
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentCountryCodeGridResults = [];
        this.firstLoad = false;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentCountryCodeGridResults() {
        return this.currentCountryCodeGridResults;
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

    setOriginalGridData(originalGridData: GCountryCode[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentCountryCodeGridResults(currentCountryCodeGridResults: GCountryCode[]) {
        this.currentCountryCodeGridResults = currentCountryCodeGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GCountryCode) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

}
