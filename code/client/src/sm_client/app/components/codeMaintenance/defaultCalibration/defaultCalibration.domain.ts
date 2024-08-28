import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import DataSource from 'devextreme/data/data_source';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { IpSetup } from 'src/sm_client/app/common/dataservice/domain/ipSetup.model';
import { GtCalCriteria } from 'src/sm_client/app/common/dataservice/domain/gtCalCriteria.model';

export type DefaultCalibrationDomainEventTypes = "CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED" | "UPDATE_DOMAIN_OBJ" | "CREATE_NEW_CRIT";

export interface GtCalCriteriaExtendedType extends GtCalCriteria {
    isInstTextRevised?: string;
    isReviewTextRevised?: string;
}

@Injectable({
    providedIn: 'root',
  })
export class DefaultCalibrationDomain extends EventQueueService<DefaultCalibrationDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    userData: any;
    newQueryExecuted: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    saveDataDisable: boolean;
    recordCreationInProcess: boolean;
    doCreateNew: boolean;
    ipSetup: IpSetup;
    locus: string;
    currentCritRecordIndex: number;
    mapSource: DataSource;
    currentGridResults: GtCalCriteria[];
    selectedListRow: GtCalCriteriaExtendedType;
    headerData: headerType;
    currentRecordIndex: number;
    criteriaGridData: GtCalCriteria[];
    modifiedCritRecord: any;            
    allAttachmentBarSettings: TipAttachmentBarComponent[];
    query: queryType;
    userAcceptedWarnings: string[];
    focusId: string;
    savedDataWarningMsgs: string[][];
    accessType: string;
    dmTemplateAttachmentBar: TipAttachmentBarComponent;

    constructor() {
        super();
        this.newQueryExecuted = false;

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;

        this.doCreateNew = false;

        this.mapSource = null;
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.headerData = {};

        this.modifiedCritRecord = null;

        this.query = {
            "critCode":          null,
            "skillLevel":        null,
            "defectLocation":    null,
            "referenceLocation": null,
            "critDate":          null,
            "whoModified":       null,
            "critStatus":        null,
            "revisionRequired":  undefined,
            "active":            false
        };

        this.locus = 'IP';

        this.allAttachmentBarSettings = [];
    }
    
    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (userData && this.businessUnit !== userData.businessUnit)
    }

    clear(): void {
        this.mapSource = null;
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.headerData = {};
    }
}

type headerType = {
    critCode?: string,
    critStatus?: string,
    businessUnit?: string
}

type queryType = {
    critCode?:              string,
    skillLevel?:            string,
    defectLocation?:        string,
    referenceLocation?:     string,
    critDate?:              Date,
    whoModified?:           string,
    critStatus?:            string,
    critDesc?:              string,
    classification?:        string,
    prvntIfPriorCritIncmp?: boolean,
    approved?:              boolean,
    completed?:             boolean,
    revisionRequired?:      boolean,
    dateApproved?:          string,
    approvedBy?:            string,
    dateCompleted?:         string,
    completedBy?:           string,
    accountabilityType?:    string,
    deviceId?:              string,
    active?:                boolean
}