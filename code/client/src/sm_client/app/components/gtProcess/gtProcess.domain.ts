// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import * as lodash from 'lodash';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { GtProcessResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcessResponseDTO.model';
import { DomainEventTypes} from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { gtToolCriteriaDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolCriteriaDTO.model';
import { GtResultToolUsage } from 'src/sm_client/app/common/dataservice/domain/gtResultToolUsage.model';
import { GtCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/gtCritRequiredTools.model';
import { GtProcessItemDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcessItemDTO.model';
import { QueryBuilderQueryType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GtStatus } from 'src/sm_client/app/common/dataservice/domain/gtStatus.model';
import { GOperationStatus } from 'src/sm_client/app/common/dataservice/domain/gOperationStatus.model';
import { GtCalRecord } from 'src/sm_client/app/common/dataservice/domain/gtCalRecord.model';
import { NcPwadmin } from 'src/sm_client/app/common/dataservice/domain/ncPwadmin.model';
import { GtType } from 'src/sm_client/app/common/dataservice/domain/gtType.model';
import { TipEmailReportComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.component';
import { GtCalResult } from 'src/sm_client/app/common/dataservice/domain/gtCalResult.model';
import { GtProcCalibResultsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcCalibResultsResponseDTO.model';
import { GtUpdateCaliResultsRequestObj } from 'src/sm_client/app/common/dataservice/dto/gtUpdateCaliResultsRequestObj.model';

export type GtProcessDomainEventTypes = DomainEventTypes | 'GT_PROCESS_CHANGED'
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
export class GtProcessDomain extends EventQueueService<GtProcessDomainEventTypes, any>{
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
    allAttachmentBar: TipAttachmentBarComponent[];
    gtData: any;
    topicSubscribers: any[] = [];
    accessType: string;
    isRecordRefreshing?: boolean = false;
    wasRecordLockbyOther?: boolean = false;
    previousQueryScheduleAssetOnly: boolean = true;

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
