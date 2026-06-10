// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable, signal } from '@angular/core';
import lodash from 'lodash';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { GtProcessResponseDTO } from '../../common/dataservice/dto/gtProcessResponseDTO.model';
import { DomainEventTypes} from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import { gtToolCriteriaDTO } from '../../common/dataservice/dto/gtToolCriteriaDTO.model';
import { GtResultToolUsage } from '../../common/dataservice/domain/gtResultToolUsage.model';
import { GtCritRequiredTools } from '../../common/dataservice/domain/gtCritRequiredTools.model';
import { GtProcessItemDTO } from '../../common/dataservice/dto/gtProcessItemDTO.model';
import { QueryBuilderQueryType } from '../tipBasicComponents/query-builder/query-builder.types';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GtStatus } from '../../common/dataservice/domain/gtStatus.model';
import { GOperationStatus } from '../../common/dataservice/domain/gOperationStatus.model';
import { GtCalRecord } from '../../common/dataservice/domain/gtCalRecord.model';
import { NcPwadmin } from '../../common/dataservice/domain/ncPwadmin.model';
import { GtType } from '../../common/dataservice/domain/gtType.model';
import { TipEmailReportComponent } from '../tipBasicComponents/tip-email-report/tip-email-report.component';
import { GtCalResult } from '../../common/dataservice/domain/gtCalResult.model';
import { GtProcCalibResultsResponseDTO } from '../../common/dataservice/dto/gtProcCalibResultsResponseDTO.model';
import { GtUpdateCaliResultsRequestObj } from '../../common/dataservice/dto/gtUpdateCaliResultsRequestObj.model';
import { PaginatedGridDomain } from "../tipBasicComponents/grid/paginatedGrid.domain";

const KEY_NAME = 'compositeKey';

export type GtProcessDomainEventTypes = DomainEventTypes | 'GT_PROCESS_CHANGED' | 'GT_ROW_SELECTED'
| 'RECORD_CHANGED'
| 'SEND_QB_PREP'
| 'PREP_QUERYBUILDER'
| 'CANCEL_DATA'
| 'LANGUAGE_READY'
| 'SAVE_DATA'
| 'RECORD_REFRESHED';

export type GtCalResultExt = GtCalResult & {
    memoText?: string;
};

@Injectable({
  providedIn: 'root',
})
export class GtProcessDomain extends PaginatedGridDomain<GtProcessItemDTO, GtProcessDomainEventTypes>{
    // Signal properties
    viewOnlyUser = signal<boolean>(false);
    recordEdited = signal<boolean>(false);
    gtData = signal<any>({});
    gtSelectRow = signal<any>({});
    gtPreviewCriteria = signal<any>([]);

    // Map and collection properties
    memoMap: Map<any, any>;
    validationMap: Map<any, any>;
    topicSubscribers: any[] = [];
    gtProcessListGridData: GtProcessItemDTO[];
    currentGtGridResults: GtProcessItemDTO[];
    toolCriteria: gtToolCriteriaDTO[];
    toolCriteriaOrg: gtToolCriteriaDTO[];
    gtCritRequiredTools: GtCritRequiredTools[];
    gtToolUsageData: GtResultToolUsage[];
    allSelectedListRows: any[];
    listOfPreventStatusCode: string[];
    statusList: GtStatus[];
    operationStatusList: GOperationStatus[];
    allAttachmentBarSettings: TipAttachmentBarComponent[];
    allAttachmentBar: TipAttachmentBarComponent[];
    gtListForReportDownload: any[];
    processChoices: {id: string, name: string}[];
    calStatusChoices: {id: string, name: string}[];
    pmStatusChoices: {id: string, name: string}[];
    pmTypeChoices: {id: string, name: string}[];
    pmTypes: string[];

    // Object properties
    selectedGtProcessData: GtProcessResponseDTO;
    gtType: GtType;
    gtCalRecord: GtCalRecordExtended;
    gtProcessIdent: GtCalRecordExtended;
    ncPwadmin: NcPwadmin;
    gtMapSource: any;
    gtProcessOrig: any;
    stateToReturn: any;
    gtProcessListGridState: any;
    qfQuery: QueryBuilderQueryType;
    lastQuery: QueryBuilderQueryType;

    // Component references
    tipDownloadFileComponent: TipDownloadFileComponent;
    tipEmailReportComponent: TipEmailReportComponent;
    gtProcessDataGrid: GridComponent;

    // Boolean flags
    isStateFromGtUIConfig: boolean;
    flagChange: boolean;
    newRecord: boolean;
    commentUpdated: boolean;
    attachmentUpdated: boolean;
    lockedByOther = signal<boolean>(false);
    isRecordRefreshing?: boolean = false;
    wasRecordLockbyOther?: boolean = false;
    previousQueryScheduleAssetOnly: boolean = true;
    isPivotGridUpdated: boolean = false;

    // String properties
    processChoice: string;
    criteriaTabName: string;
    resultTabName: string;
    currentProcessChoice: string;
    locus: string;
    ipInspectMessage: string;
    calStatus: string;
    pmStatus: string;
    recordLockStatusMessage: string;
    accessType: string;
    listGridLoadModule: string;

    // Number properties
    lockedSn: number;
    currentGtRecordIndex: number;

    constructor () {
        super();
        this.clear();
    }

    clear () {
        this.gtData.set({});
        this.memoMap = new Map();
        this.isStateFromGtUIConfig = false;
        this.gtSelectRow.set({});
        this.gtProcessListGridData = [];
        this.flagChange = false;
        this.gtMapSource = null;
        // this.gtSelectRow = [];
        this.recordEdited.set(false);
        this.newRecord = false;
        this.selectedGtProcessData = {};
        this.toolCriteria = [];
        this.lockedSn = 0;
        this.gtCritRequiredTools = [];
        this.gtToolUsageData = [];
        this.allSelectedListRows = [];
        this.listOfPreventStatusCode = [];
        this.statusList = [];
        this.currentGtGridResults = [];
        this.allAttachmentBarSettings = [];
        this.validationMap = new Map();
        this.accessType = null;
        this.gtListForReportDownload = [];
        this.operationStatusList = [];
        this.initGridStateInfo();
    }

    initGridStateInfo() {
       this.resetGridStateInfo(KEY_NAME);
    }

    createRecord() {
        this.recordEdited.set(true);
        this.newRecord = true;
    }

    saveCancel() {
        this.recordEdited.set(false);
        this.newRecord = false;
        this.commentUpdated = false;
        this.attachmentUpdated = false;
    }

    setToolCriteria(data: gtToolCriteriaDTO[]) {
        this.toolCriteria = lodash.cloneDeep(data);
        this.toolCriteriaOrg = lodash.cloneDeep(data);
    }

    getOperationStatusList() {
        return this.operationStatusList;
    }

    setOperationStatusList(data) {
        data = data ? data : [];
        data.push({
            "statusCode": ''
        });
        const cloned = lodash.cloneDeep(data);
        this.operationStatusList.length = 0;
        cloned.forEach((item: GOperationStatus) => this.operationStatusList.push(item));
    }

    resetToolCriteria() {
        this.toolCriteria = lodash.cloneDeep(this.toolCriteriaOrg);
    }

    getGtProcessListGridData(): any[] {
        return this.gtProcessListGridData;
    }

    getCurrentGtGridResults(): any[] {
        return this.currentGtGridResults;
    }

    setCurrentGtGridResults(gridResults: any[]): void {
        this.currentGtGridResults = gridResults;
    }

    getGtSelectRow(): any {
        return this.gtSelectRow();
    }

    setGtSelectRow(selectRow: any): void {
        this.gtSelectRow.set(selectRow);
        this.setSelectedHeaderRowIndex(this.currentGtRecordIndex);
    }

    getCurrentGtIndex(): number {
        return this.currentGtRecordIndex;
    }

    setCurrentGtIndex(index: number): void {
        this.currentGtRecordIndex = index;
    }

    getGtProcessListGridState(): any {
        return this.gtProcessListGridState;
    }

    setGtProcessListGridState(state: any): void {
        this.gtProcessListGridState = state;
    }

     getKeyName(): string {
        return KEY_NAME;
    }

}

export interface GtCalRecordExtended extends GtCalRecord {
    priority?: string;
    toolCriticalityCode?: string;
    gtStatusCode?: string;
    owningDepartment?: string;
    modelNum?: string;
    toolFamily?: string;
    custodian?: string;
    calStatus?: string;
    locationCode?: string;
    category?: string;
    location?: string;
    toolNumDesc?: string;
    gtMasterMtsnLoaded?: any;
    commentText?: any;
}
