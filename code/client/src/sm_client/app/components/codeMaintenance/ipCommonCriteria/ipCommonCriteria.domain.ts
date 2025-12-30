import { Injectable } from "@angular/core";
import { IpCommCrit } from "src/sm_client/app/common/dataservice/domain/ipCommCrit.model";
import { IpCritRequiredTools } from "src/sm_client/app/common/dataservice/domain/ipCritRequiredTools.model";
import { IpSetup } from "src/sm_client/app/common/dataservice/domain/ipSetup.model";
import { CustomElementDTO } from "src/sm_client/app/common/dataservice/dto/customElementDTO.model";
import { IpCommCritWithText } from "src/sm_client/app/common/dataservice/dto/ipCommCritWithText.model";
import { EventQueueService } from "../../../appEvent/event.queue.service";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type IpCommonCriteriaDomainEventType = "CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED" 
                                              | "UPDATE_DOMAIN_OBJ"
                                              | "CREATE_NEW_CRIT" ;

type modifiedType = "critDate" | "dateApproved" | "dateCompleted"
export interface IpCommCritMod extends Omit<IpCommCrit, modifiedType>, Omit<IpCommCritWithText, modifiedType> {

    critDate?: string | Date;
    dateApproved?: string | Date;
    dateCompleted?: string | Date;
    isInstTextRevised?: string;
    isReviewTextRevised?: string;
}

export interface CustomElementDTOExt extends CustomElementDTO {
    moduleName?: string,
    loginId?: string,
    isVisible?: boolean,
    canDelete?: boolean
}
@Injectable({
    providedIn: 'root'
})                                            
export class IpCommonCriteriaDomain extends EventQueueService<IpCommonCriteriaDomainEventType, any> implements DomainInterface {

    newQueryExecuted: boolean;
    createNewDisable : boolean;
    deleteDisable : boolean;
    saveDataDisable : boolean;
    recordCreationInProcess: boolean;
    doCreateNew: boolean;
    mapSource: any[];
    criteriaGridData: IpCommCritMod[];
    selectedListRow: IpCommCritMod;
    currentCritRecordIndex: number;
    currentRecordIndex: number;
    currentGridResults: IpCommCritMod[];
    headerData: headerType;
    modifiedCritRecord: IpCommCritWithText;
    ipSetup: IpSetup;
    query: queryType;
    locus: string;
    segmentRecord: CustomElementDTOExt;
    customDataEdited: boolean;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    allAttachmentBarSettings: TipAttachmentSettings[];
    instructionAttachmentBar: TipAttachmentBarComponent;
    dmTemplateAttachmentBar: TipAttachmentBarComponent;
    usingChildren: boolean;
    requiredToolChanged: boolean;
    userAcceptedWarnings: string[];
    requiredToolsList: IpCritRequiredTools[];
    savedDataWarningMsgs: any;
    focusId:string;
    businessUnit: string;
    buIndependent: boolean;
    accessType: string;
    test: string;
    gridSettings: any;
    isReactivating: boolean;

    constructor() {
        super();
        this.activate();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    activate() {
        this.newQueryExecuted = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;

        this.doCreateNew = false;

        this.mapSource = [];
        this.criteriaGridData = [];
        this.selectedListRow = {};
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.headerData = {};
        this.userAcceptedWarnings = [];

        this.modifiedCritRecord = {};

        this.ipSetup = {};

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
        this.segmentRecord = {};
        this.customDataEdited = false;
        this.allAttachmentBarComponents = [];
        this.allAttachmentBarSettings = [];
        this.usingChildren = false;
        this.isReactivating = false;
    }

    clear () {}

    clearList() {
        this.mapSource = [];
        this.criteriaGridData = [];
        this.selectedListRow = {};
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.headerData = {};
        this.segmentRecord = {};
        this.customDataEdited = false;
        this.allAttachmentBarComponents = [];
        this.allAttachmentBarSettings = [];
        this.usingChildren = false;
    }
    
    getOriginalGridResults () {
        return this.criteriaGridData;
    }
    
    getCurrentGridResults () {
        return this.currentGridResults;
    }

    getSelectedListRow () {
        return this.selectedListRow;
    }

    getSelectedRowIndex() {
        return this.currentCritRecordIndex;
    }
    
    setCurrentGridResults ( data: IpCommCritMod[] ) {
        this.currentGridResults = data;
    }

    setSelectedListRow ( selectedListRow: IpCommCritMod ) {
        this.selectedListRow = selectedListRow ? selectedListRow : {};
    }

    setSelectedRowIndex( index: number) {
        this.currentCritRecordIndex = index;
    }

    setGridSetting(gridSettings) {
        this.gridSettings = gridSettings;
    }

    getGridSetting() { 
        return this.gridSettings;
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