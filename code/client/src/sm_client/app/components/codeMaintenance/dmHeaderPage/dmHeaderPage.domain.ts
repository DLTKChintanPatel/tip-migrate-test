// LINT_TAG FFC06A22A6E9606BEB47599FE6BB735B55FC0570E8A25926D93675084042C623
'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { DmProcessReport } from 'src/sm_client/app/common/dataservice/domain/dmProcessReport.model';
import DataSource from 'devextreme/data/data_source';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type DmHeaderPageDomainEventTypes = 'DM_HEADER_PAGE_RECORD_CHANGED';

const AP = new WeakMap();

@Injectable({
  providedIn: 'root'
})

export class DmHeaderPageDomain extends EventQueueService<DmHeaderPageDomainEventTypes, any> implements DomainInterface {
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    isScreenReadOnly: boolean;
    currentRecordIndex: number;
    firstLoad: boolean;
    currentSelectedRecord: any;
    currentSelectedRecordOriginalData: any;
    dmHeaderPageGridData: DmProcessReport[];
    dmHeaderPageGridResults: DmProcessReport[];
    mapSource: any;
    businessUnit: string;

    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear() {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.currentSelectedRecordOriginalData = {};
        this.dmHeaderPageGridData = [];
        this.dmHeaderPageGridResults = [];
        this.mapSource = {};
    }

    updateDmHeaderPageGridData() {
        if (!this.newRecord) {
            if (this.dmHeaderPageGridData && this.dmHeaderPageGridData.length > 0) {
                let rowIndex = this.dmHeaderPageGridData.findIndex(item => item.rptHeader == this.currentSelectedRecordOriginalData.rptHeader);
                if (rowIndex != -1) {
                    this.dmHeaderPageGridData[rowIndex] = this.currentSelectedRecordOriginalData;
                    this.createMapSource();
                }
            }
            if (this.dmHeaderPageGridResults && this.dmHeaderPageGridResults.length > 0) {
                let rowIndex = this.dmHeaderPageGridResults.findIndex(item => item.rptHeader == this.currentSelectedRecordOriginalData.rptHeader);
                if (rowIndex != -1) {
                    this.dmHeaderPageGridResults[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.dmHeaderPageGridData.push(this.currentSelectedRecordOriginalData);
            this.dmHeaderPageGridResults.push(this.currentSelectedRecordOriginalData);
            this.createMapSource();
        }
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.dmHeaderPageGridData.slice(),
            "paginate": false
        });
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    dumpToLog() {
        console.info('dmHeaderPageDomain ', AP.get(this));
    }

    dataModified() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    setIsReadOnlyValue(userData: any) {
        if (userData.menuAccessMap.DMfrmDMRptSetup651 &&
            userData.menuAccessMap.DMfrmDMRptSetup651.accessType == 'E' && this.currentSelectedRecord
            && userData.businessUnit == this.currentSelectedRecord.businessUnit) {
            this.isScreenReadOnly = false;
        } else {
            this.isScreenReadOnly = true;
        }
    }
}
