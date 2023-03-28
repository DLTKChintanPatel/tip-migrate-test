// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import lodash from 'lodash';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { GtProcessResponseDTO } from '../../common/dataservice/dto/gtProcessResponseDTO.model';
import { DomainEventTypes} from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';



export type GtProcessDomainEventTypes = DomainEventTypes | 'GT_PROCESS_CHANGED'
| 'RECORD_CHANGED';

@Injectable({
  providedIn: 'root',
})
export class GtProcessDomain extends EventQueueService<GtProcessDomainEventTypes, any>{
    memoMap: Map<any, any>;
    isStateFromGtUIConfig: boolean;
    gtSelectRow: any;
    gtProcessListGridData: any[];
    flagChange: boolean;
    gtMapSource: any;
    recordEdited: boolean;
    newRecord: boolean;
    selectedGtProcessData: GtProcessResponseDTO;
    toolCriteria: any[];
    lockedSn: number;
    gtCritRequiredTools: any[];
    gtToolUsageData: any[];
    allSelectedListRows: any[];
    listOfPreventStatusCode: any[];
    statusList: any[];
    currentGtGridResults: any[];
    allAttachmentBarSettings: any[];
    validationMap: Map<any, any>;
    commentUpdated: boolean;
    attachmentUpdated: boolean;
    toolCriteriaOrg: any;
    operationStatusList: any;
    stateToReturn: any;
    viewOnlyUser: boolean;
    gtType: import("c:/TipGit/iframe/src/sm_client/app/common/dataservice/domain/gtType.model").GtType;
    criteriaTabName: any;
    resultTabName: any;
    processChoice: string;
    gtCalRecord: import("c:/TipGit/iframe/src/sm_client/app/common/dataservice/domain/gtCalRecord.model").GtCalRecord;
    gtProcessIdent: any;
    currentGtRecordIndex: number;
    recordLockStatusMessage: any;
    lockedByOther: boolean;
    currentProcessChoice: string;
    ncPwadmin: any;
    tipDownloadFileComponent: TipDownloadFileComponent; 
    locus: any;
gtPreviewCriteria: any;
    gtProcessOrig: any;
    tipEmailReportComponent: import("c:/TipGit/iframe/src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.component").TipEmailReportComponent;
    ipInspectMessage: any;

    constructor () {
        super();
        this.clear();
    }


    clear () {
        this.memoMap = new Map();
        this.isStateFromGtUIConfig = false;
        this.gtSelectRow = { };
        this.gtProcessListGridData = [];
        this.flagChange = false;
        this.gtMapSource = null;
        this.gtSelectRow = [];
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

    setToolCriteria(data) {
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

}
