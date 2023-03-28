// LINT_TAG FFC06A22A6E9606BEB47599FE6BB735B55FC0570E8A25926D93675084042C623
'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { DmProcessReport } from '../../../common/dataservice/domain/dmProcessReport.model';
import DataSource from 'devextreme/data/data_source';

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

    convertDataForUi(item) {
        item.showReportTitle = item.showReportTitle == 'T' ? true : false;
        item.showAuthor = item.showAuthor == 'T' ? true : false;
        item.showOwner = item.showOwner == 'T' ? true : false;
        item.showTitle = item.showTitle == 'T' ? true : false;
        item.showProject = item.showProject == 'T' ? true : false;
        item.showType = item.showType == 'T' ? true : false;
        item.showCategory = item.showCategory == 'T' ? true : false;
        item.showDepartment = item.showDepartment == 'T' ? true : false;
        item.showRevision = item.showRevision == 'T' ? true : false;
        item.showDateReleased = item.showDateReleased == 'T' ? true : false;
        item.addPageHeader = item.addPageHeader == 'T' ? true : false;
        item.addPageFooter = item.addPageFooter == 'T' ? true : false;
        item.showApprovals = item.showApprovals == 'T' ? true : false;
        item.showChkoutinDetails = item.showChkoutinDetails == 'T' ? true : false;
        item.showDmRevision = item.showDmRevision == 'T' ? true : false;
    }

    convertDataForServer(item) {
        item.showReportTitle = item.showReportTitle == true ? 'T' : 'F';
        item.showAuthor = item.showAuthor == true ? 'T' : 'F';
        item.showOwner = item.showOwner == true ? 'T' : 'F';
        item.showTitle = item.showTitle == true ? 'T' : 'F';
        item.showProject = item.showProject == true ? 'T' : 'F';
        item.showType = item.showType == true ? 'T' : 'F';
        item.showCategory = item.showCategory == true ? 'T' : 'F';
        item.showDepartment = item.showDepartment == true ? 'T' : 'F';
        item.showRevision = item.showRevision == true ? 'T' : 'F';
        item.showDateReleased = item.showDateReleased == true ? 'T' : 'F';
        item.addPageHeader = item.addPageHeader == true ? 'T' : 'F';
        item.addPageFooter = item.addPageFooter == true ? 'T' : 'F';
        item.showApprovals = item.showApprovals == true ? 'T' : 'F';
        item.showChkoutinDetails = item.showChkoutinDetails == true ? 'T' : 'F';
        item.showDmRevision = item.showDmRevision == true ? 'T' : 'F';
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
