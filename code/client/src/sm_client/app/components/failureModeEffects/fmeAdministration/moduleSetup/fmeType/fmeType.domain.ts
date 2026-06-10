import { FmeTypeExtendedType } from './fmeTypeCommon.controller';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import DataSource from 'devextreme/data/data_source';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { DomainInterface } from "../../../../../interfaces/domain.interface";

export type FmeTypeDomainEventType = "FME_TYPE_RECORD_CHANGED" | "CANCEL_FME_TYPE_CHANGES" | "FME_SHOW_HISTORY_CHANGED" | "UI_CONFIG_LANGUAGE_CHANGED";

@Injectable({
    providedIn: 'root'
})
export class FmeTypeDomain extends EventQueueService<FmeTypeDomainEventType, any> implements DomainInterface {
    userData: any;
    recordEdited: boolean;
    newRecord: boolean;
    relationDataEdited: boolean;
    saveDataDisable: boolean;
    isScreenReadOnly: boolean;
    isCommentsUpdated: boolean;
    showHistory: boolean;
    saveDataWarningModalActive: boolean;
    comments: string;
    currentRecordIndex: number;
    fmeTypeGridOriginalData: FmeTypeExtendedType[];    
    fmeTypeGridData: FmeTypeExtendedType[];    
    fmeTypeGridResults: FmeTypeExtendedType[];    
    savedFmeTypeGridOriginalData: FmeTypeExtendedType[]; 
    savedFmeTypeGridResults: FmeTypeExtendedType[];   
    savedFmeTypeGridData: FmeTypeExtendedType[];   
    currentSelectedRecord: FmeTypeExtendedType;
    savedCurrentSelectedRecord: FmeTypeExtendedType;    
    currentSelectedRecordOriginalData: FmeTypeExtendedType;     
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    attachmentSettings: TipAttachmentSettings;
    mapSource: DataSource;
    localizationService: LocalizationService;
    firstLoad: boolean;
    savedCurrentRecordIndex: number;
    dataToConvert: string[];

    constructor () {
        super();
        this.clear();

        this.dataToConvert = [
            "alwVdFromNew",
            "alwVdFromWp",
            "alwVdFromWa",
            "alwVdFromWcl",
            "alwVdFromCls",
            "autoAssignAuthorWa",
            "autoAssignAuthorWcl",
            "restrictTaskCompletion",
            "editTaskPlanDateComplete",
            "activateParallelEmails",
            "restrictCls",
            "alwRvrsFromCls",
            "rvrsCmntPrmpt",
            "forceReverseComment",
            "reasCmntPrmpt",
            "forceReassignComment",
            "resetEscIfReassign",
            "limitReassignToAuthor",
            "sendEmailReassigned",
            "forceFmeSummary",
            "lockSupplierFld",
            "lockPnFld",
            "lockContractFld",
            "lockProjectFld",
            "lockPoFld",
            "lockPlannerFld",
            "lockProgramFld",
            "lockCustomerNumber",
            "lockPoLineFld",
            "lockSiteCode",
            "lockBuyerFld",
            "lockCustomerName"
        ];
        this.saveDataWarningModalActive = false;
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData);   
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear() {
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.isCommentsUpdated = false;
        this.comments = "";
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.fmeTypeGridOriginalData = [];
        this.fmeTypeGridData = [];
        this.fmeTypeGridResults = [];
        this.currentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedFmeTypeGridOriginalData = [];
        this.savedFmeTypeGridData = [];
        this.savedFmeTypeGridResults = [];
        this.showHistory = false;
        this.mapSource = null;
        this.allAttachmentBarComponents = [];
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.isCommentsUpdated = false;
        this.comments = "";
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.fmeTypeGridData.slice(),
            "paginate": false
        });
    }
}