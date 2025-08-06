// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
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
    memoMap: Map<any, any>;
    isStateFromGtUIConfig: boolean;
    gtSelectRow: any;
    gtProcessListGridData: GtProcessItemDTO[];
    flagChange: boolean;
    gtMapSource: any;
    recordEdited: boolean;
    newRecord: boolean;
    selectedGtProcessData: GtProcessResponseDTO;
    toolCriteria: gtToolCriteriaDTO[];
    lockedSn: number;
    gtCritRequiredTools: GtCritRequiredTools[];
    gtToolUsageData: GtResultToolUsage[];
    allSelectedListRows: any[];
    listOfPreventStatusCode: string[];
    statusList:  GtStatus[];
    currentGtGridResults: GtProcessItemDTO[];
    allAttachmentBarSettings: TipAttachmentBarComponent[];
    validationMap: Map<any, any>;
    commentUpdated: boolean;
    attachmentUpdated: boolean;
    toolCriteriaOrg: gtToolCriteriaDTO[];
    operationStatusList: GOperationStatus[];
    stateToReturn: any;
    viewOnlyUser: boolean;
    gtType: GtType;
    criteriaTabName: string;
    resultTabName: string;
    processChoice: string;
    gtCalRecord: GtCalRecordExtended;
    gtProcessIdent: GtCalRecordExtended;
    currentGtRecordIndex: number;
    recordLockStatusMessage: string;
    lockedByOther: boolean;
    currentProcessChoice: string;
    ncPwadmin: NcPwadmin;
    tipDownloadFileComponent: TipDownloadFileComponent; 
    locus: string;
    gtPreviewCriteria: any;
    gtProcessOrig: any;
    tipEmailReportComponent: TipEmailReportComponent;
    ipInspectMessage: string;
    processChoices: {id: string, name: string}[];
    calStatusChoices: {id: string, name: string}[];
    calStatus: string;
    pmStatusChoices: {id: string, name: string}[];
    pmStatus: string;
    pmTypeChoices: {id: string, name: string}[];
    pmTypes: string[];
    gtProcessDataGrid: GridComponent;
    gtProcessListGridState: any;
    qfQuery: QueryBuilderQueryType;
    lastQuery: QueryBuilderQueryType;
    gtListForReportDownload: any[];
    allAttachmentBar: TipAttachmentBarComponent[];
    gtData: any;
    topicSubscribers: any[] = [];
    accessType: string;
    isRecordRefreshing?: boolean = false;
    wasRecordLockbyOther?: boolean = false;
    previousQueryScheduleAssetOnly: boolean = true;
    isPivotGridUpdated: boolean = false;
    listGridLoadModule: string;

    constructor () {
        super();
        this.clear();
    }


    clear () {
        this.gtData = {};
        this.memoMap = new Map();
        this.isStateFromGtUIConfig = false;
        this.gtSelectRow = { };
        this.gtProcessListGridData = [];
        this.flagChange = false;
        this.gtMapSource = null;
        // this.gtSelectRow = [];
        this.recordEdited = false;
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
        this.initGridStateInfo();
    }

    initGridStateInfo(keyOverride?: string | string[]) {
        const key = keyOverride || "toolNum"; // Default to toolNum for backward compatibility
        
        if (keyOverride) {
            // Use new composite-aware method when dynamic key is provided
            this.resetGridStateInfoForCompositeKey(key);
        } else {
            // Use parent method for backward compatibility
            this.resetGridStateInfo("toolNum");
        }
    }

    /**
     * GT Process specific method to handle composite keys properly
     * Does not call parent method to avoid breaking framework functionality
     * @param rowKeyProperty Single string or composite key array
     */
    resetGridStateInfoForCompositeKey(rowKeyProperty: string | string[]): void {
        const listQueryInitiated = this.gridStateInfo?.listQueryInitiated ?? false;

        this.gridStateInfo = {};
        this.gridStateInfo.loadOptions = {};
        this.gridStateInfo.selectedRowIndexesInPage = new Map<number, number[]>();
        this.gridStateInfo.pageData = new Map<number, any[]>();
        this.gridStateInfo.allSelectedRows = [];		
        this.isGridUninitializedAfterRecordCreation = false;

        this.gridStateInfo.isGridRowDeletionPerformed = false;
        this.gridStateInfo.deletedRowMetaData = {};

        this.gridStateInfo.listQueryInitiated = listQueryInitiated;
        
        // Store full composite key information for GT Process
        this.gridStateInfo.compositeKeyProperty = rowKeyProperty;
        
        // Store primary key in standard rowKeyProperty for framework compatibility
        this.gridStateInfo.rowKeyProperty = Array.isArray(rowKeyProperty) ? rowKeyProperty[0] : rowKeyProperty;
        
        console.log('GT PROCESS DOMAIN: Reset grid state with composite key:', rowKeyProperty);
        console.log('GT PROCESS DOMAIN: rowKeyProperty for framework:', this.gridStateInfo.rowKeyProperty);
        console.log('GT PROCESS DOMAIN: compositeKeyProperty for GT Process:', this.gridStateInfo.compositeKeyProperty);
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
    }

    saveCancel() {
        this.recordEdited = false;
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
        this.operationStatusList = lodash.cloneDeep(data);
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
        return this.gtSelectRow;
    }

    setGtSelectRow(selectRow: any): void {
        this.gtSelectRow = selectRow;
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
