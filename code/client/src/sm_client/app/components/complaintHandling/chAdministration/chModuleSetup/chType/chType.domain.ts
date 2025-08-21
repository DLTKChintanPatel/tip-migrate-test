// LINT_TAG 96B57E8C9C7730CC1E98CC49266B319BF10BA37D7F29EA428EC293B6885D755A
'use strict';
import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
// TODO: Fix hlog import - import $log from "hlog";
import { ChType } from "src/sm_client/app/common/dataservice/domain/ChType.model";
import { LocalizationService } from "src/sm_client/app/common/localizationService/localizationService";
import { TipGridDataSource } from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import * as lodash from 'lodash';
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { ChCustomerType } from "src/sm_client/app/common/dataservice/domain/chCustomerType.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ChTypeDomainEventTypes =
    'UPDATE_LANG' |
    'CH_TYPE_RECORD_CHANGED' |
    'CH_TYPE_RECORD_CHANGED_CHILD' |
    'UI_CONFIG_LANGUAGE_CHANGED_BROADCAST' |
    'CANCEL_CH_TYPE_CHANGES' |
    'CH_SHOW_HISTORY_CHANGED' |
    'SAVE_CONFIGURATION';

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})
export class ChTypeDomain extends EventQueueService<ChTypeDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    recordEdited: boolean;
    newRecord: boolean;
    relationDataEdited: boolean;
    isScreenReadOnly: boolean;
    savedIsScreenReadOnly: boolean;
    currentRecordIndex: number;
    currentSelectedRecord: ChType;
    currentSelectedRecordOriginalData: ChType;
    chTypeGridOriginalData: ChType[];
    chTypeGridData: ChType[];
    chTypeGridResults: ChType[];
    chTypeFilterValue: string;
    savedCurrentRecordIndex: number;
    savedCurrentSelectedRecord: ChType;
    savedChTypeGridOriginalData: ChType[];
    savedChTypeGridData: ChType[];
    savedChTypeGridResults: ChType[];
    savedChTypeFilterValue: string;
    showHistory: boolean;
    memoTextEdited: boolean;
    sourceCodes: string[];
    customerTypesDetails: string[];
    eventLocations: string[];
    ncTypes: string[];
    customerTypesMap: ChCustomerType;
    customerTypesMapByType: any;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    saveDataWarningModalActive: boolean;
    localizationService: LocalizationService;
    chTypeListGridDataSource: TipGridDataSource<ChType>
    firstLoad: boolean;
    chTypeListGridState: any;
    
    constructor() {
        super();
        this.clear();
    }
    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit;
    }
    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }

    clear(): void {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecordOriginalData = {};
        this.chTypeGridOriginalData = [];
        this.chTypeGridData = [];
        this.chTypeGridResults = [];
        this.chTypeFilterValue = "";
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedChTypeGridOriginalData = [];
        this.savedChTypeGridData = [];
        this.savedChTypeGridResults = [];
        this.savedChTypeFilterValue = "";
        this.showHistory = false;
        this.memoTextEdited = false;
        this.sourceCodes = [];
        this.customerTypesDetails = [];
        this.eventLocations = [];
        this.ncTypes = [];
        this.customerTypesMap = null;
        this.customerTypesMapByType = null;
        this.allAttachmentBarComponents = [];
        this.firstLoad = true;
        this.saveDataWarningModalActive = false;
        this.currentSelectedRecord = {
            "chTypeExt": {
                "useEmailForCh": 'T',
                "notiTempltWarnUser": 'Default CH Escalation Template',
                "notiTempltEscalation": 'Default CH Escalation Template',
                "notiTempltReassigned": 'Default CH Notification Template',
            }
        };
    }

    getChTypeGridOriginalData(): ChType[] {
        return this.chTypeGridOriginalData;
    }

    setChTypeGridOriginalData(chTypeGridOriginalData: ChType[]): void {
        this.chTypeGridOriginalData = chTypeGridOriginalData;
    }

    getChTypeGridData(): ChType[] {
        return this.chTypeGridData;
    }

    setChTypeGridData(chTypeGridData: ChType[]): void {
        this.chTypeGridData = chTypeGridData;
    }

    getCurrentSelectedRecord(): ChType {
        return this.currentSelectedRecord;
    }

    setCurrentSelectedRecord(currentSelectedRecord: ChType): void {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
    }

    getChTypeListGridState(): any {
        return this.chTypeListGridState;
    }

    setChTypeListGridState(chTypeListGridState: any): void {
        this.chTypeListGridState = chTypeListGridState;
    }

    updateChTypeGridData(): void {
        if (this.currentSelectedRecordOriginalData.typeRev > 1) {
            if (this.chTypeGridOriginalData && this.chTypeGridOriginalData.length > 0) {
                let rowIndex: number = this.chTypeGridOriginalData.findIndex(item => item.chType == this.currentSelectedRecordOriginalData.chType);
                if (rowIndex != -1) {
                    this.chTypeGridOriginalData[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
            if (this.chTypeGridData && this.chTypeGridData.length > 0) {
                let rowIndex: number = this.chTypeGridData.findIndex(item => item.chType == this.currentSelectedRecordOriginalData.chType);
                if (rowIndex != -1) {
                    this.chTypeGridData[rowIndex] = this.currentSelectedRecordOriginalData;
                    this.refreshMapSource();
                }
            }
            if (lodash.size(this.chTypeGridData)) {
                let rowIndex: number = this.chTypeGridData.findIndex(item => item.chType == this.currentSelectedRecordOriginalData.chType);
                if (rowIndex != -1) {
                    this.chTypeGridData[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.chTypeGridOriginalData.push(this.currentSelectedRecordOriginalData);
            this.chTypeGridData.push(this.currentSelectedRecordOriginalData);
            // this.chTypeGridResults.push(this.currentSelectedRecordOriginalData);
            this.refreshMapSource();
        }
    }

    refreshMapSource(): void {
        this.chTypeListGridDataSource.refreshMapSource();
    }

    clearFlags(): void {
        this.recordEdited = false;
        this.newRecord = false;
        this.memoTextEdited = false;
    }

    setCustomerTypeDetails(): void {
        if (this.customerTypesMapByType && this.customerTypesMapByType[this.currentSelectedRecord.dfltCustomerType]) {
            this.currentSelectedRecord.dfltCustomerTypeDesc = this.customerTypesMapByType[this.currentSelectedRecord.dfltCustomerType].customerTypeDesc;
        }
    }

    convertDataForUi(item: ChType): void {
        item.dateRevisedValue = dateToFrmtDateDetailed(item.dateRevised);

        // Activation tab
        //Not present in Wireframe
        // item.activateWcValue = item.activateWc == 'T' ? true : false;
        // item.combineWpWcTabsValue = item.combineWpWcTabs == 'T' ? true : false;
        item.activateWeValue = item.activateWe == 'T' ? true : false;
        item.activateWcaValue = item.activateWca == 'T' ? true : false;
        item.activateWaValue = item.activateWa == 'T' ? true : false;
        item.activateWclValue = item.activateWcl == 'T' ? true : false;
        //Not present in Wireframe
        //item.autoAssignAuthorWcValue = item.autoAssignAuthorWc == 'T' ? true : false;
        item.autoAssignAuthorWeValue = item.autoAssignAuthorWe == 'T' ? true : false;
        item.autoAssignAuthorWcaValue = item.autoAssignAuthorWca == 'T' ? true : false;
        item.autoAssignAuthorWaValue = item.autoAssignAuthorWa == 'T' ? true : false;
        item.autoAssignAuthorWclValue = item.autoAssignAuthorWcl == 'T' ? true : false;
        item.activateParallelEmailsValue = item.activateParallelEmails == 'T' ? true : false;

        //Integration Tab
        item.allowPortalViewWoCauseValue = item.allowPortalViewWoCause == 'T' ? true : false;
        item.usingCaTraceValue = item.usingCaTrace == 'T' ? true : false;
        item.pventClsWOpnCaValue = item.pventClsWOpnCa == 'T' ? true : false;
        item.useTypeToCaTypeRelValue = item.useTypeToCaTypeRel == 'T' ? true : false;
        item.usingNcTraceValue = item.usingNcTrace == 'T' ? true : false;
        item.pventClsWOpnNcValue = item.pventClsWOpnNc == 'T' ? true : false;
        item.reqNcIfValidValue = item.reqNcIfValid == 'T' ? true : false;

        if(item.chTypeExt) {
            item.chTypeExt.allowAssociationExistingCaValue = item.chTypeExt.allowAssociationExistingCa == 'T' ? true : false;
        }
        //General Code Usage tab
        item.useCustomerToPartRelValue = item.useCustomerToPartRel == 'T' ? true : false;
        item.chShowCcDescValue = item.chShowCcDesc == 'T' ? true : false;
        item.chShowCaDescValue = item.chShowCaDesc == 'T' ? true : false;
        item.useCauseToTypeRelValue = item.useCauseToTypeRel == 'T' ? true : false;
        item.useComplaintToTypeRelValue = item.useComplaintToTypeRel == 'T' ? true : false;
        item.useSourceToTypeRelValue = item.useSourceToTypeRel == 'T' ? true : false;
        item.useTypeToProdGrpRelValue = item.useTypeToProdGrpRel == 'T' ? true : false;
        item.useTypeToProdSubgrpRelValue = item.useTypeToProdSubgrpRel == 'T' ? true : false;
        item.useTypeToProgramRelValue = item.useTypeToProgramRel == 'T' ? true : false;

        // Force Code Usage tab
        item.fillCcWcaValue = item.fillCcWca == 'T' ? true : false;
        item.fillCaWcaValue = item.fillCaWca == 'T' ? true : false;

        //Void / Revision / Reassignment tab
        item.alwVdFromNewValue = item.alwVdFromNew == 'T' ? true : false;
        item.alwVdFromWcValue = item.alwVdFromWc == 'T' ? true : false;
        item.alwVdFromWeValue = item.alwVdFromWe == 'T' ? true : false;
        item.alwVdFromWcaValue = item.alwVdFromWca == 'T' ? true : false;
        item.alwVdFromWaValue = item.alwVdFromWa == 'T' ? true : false;
        item.alwVdFromWclValue = item.alwVdFromWcl == 'T' ? true : false;
        item.alwVdFromClsValue = item.alwVdFromCls == 'T' ? true : false;
        item.restrictClsValue = item.restrictCls == 'T' ? true : false;
        item.rvrsCmntPrmptValue = item.rvrsCmntPrmpt == 'T' ? true : false;
        item.forceReverseCommentValue = item.forceReverseComment == 'T' ? true : false;
        item.alwRvrsFromClsValue = item.alwRvrsFromCls == 'T' ? true : false;
        item.reasCmntPrmptValue = item.reasCmntPrmpt == 'T' ? true : false;
        item.forceReassignCommentValue = item.forceReassignComment == 'T' ? true : false;
        item.resetEscIfReassignValue = item.resetEscIfReassign == 'T' ? true : false;
        item.alwEditWoRevPopupValue = item.alwEditWoRevPopup == 'T' ? true : false;
        if(item.chTypeExt) {
            item.chTypeExt.allowAssociationExistingCa = item.chTypeExt.allowAssociationExistingCa/*  == 'T' ? 'T' : 'F' */;
        }
    }

    convertDataForServer(item: ChType): void {
        // Activation tab
        //Not present in Wireframe
        // item.activateWc = item.activateWcValue == true ? 'T' : 'F';
        // item.combineWpWcTabs = item.combineWpWcTabsValue == true ? 'T' : 'F';
        item.activateWe = item.activateWeValue == true ? 'T' : 'F';
        item.activateWca = item.activateWcaValue == true ? 'T' : 'F';
        item.activateWa = item.activateWaValue == true ? 'T' : 'F';
        item.activateWcl = item.activateWclValue == true ? 'T' : 'F';
        //Not present in Wireframe
        //item.autoAssignAuthorWc = item.autoAssignAuthorWcValue == true ? 'T' : 'F';
        item.autoAssignAuthorWe = item.autoAssignAuthorWeValue == true ? 'T' : 'F';
        item.autoAssignAuthorWca = item.autoAssignAuthorWcaValue == true ? 'T' : 'F';
        item.autoAssignAuthorWa = item.autoAssignAuthorWaValue == true ? 'T' : 'F';
        item.autoAssignAuthorWcl = item.autoAssignAuthorWclValue == true ? 'T' : 'F';
        item.activateParallelEmails = item.activateParallelEmailsValue == true ? 'T' : 'F';

        //Integration tab
        item.allowPortalViewWoCause =  item.allowPortalViewWoCauseValue == true ? 'T' : 'F';
        item.usingCaTrace =  item.usingCaTraceValue == true ? 'T' : 'F';
        item.pventClsWOpnCa =  item.pventClsWOpnCaValue == true ? 'T' : 'F';
        item.useTypeToCaTypeRel =  item.useTypeToCaTypeRelValue == true ? 'T' : 'F';
        item.usingNcTrace =  item.usingNcTraceValue == true ? 'T' : 'F';
        item.pventClsWOpnNc =  item.pventClsWOpnNcValue == true ? 'T' : 'F';
        item.reqNcIfValid =  item.reqNcIfValidValue == true ? 'T' : 'F';
        item.chTypeExt.allowAssociationExistingCa = item.chTypeExt.allowAssociationExistingCaValue == true ? 'T' : 'F';

        //General Code Usage tab
        item.useCustomerToPartRel = item.useCustomerToPartRelValue == true ? 'T' : 'F';
        item.chShowCcDesc = item.chShowCcDescValue == true ? 'T' : 'F';
        item.chShowCaDesc = item.chShowCaDescValue == true ? 'T' : 'F';
        item.useCauseToTypeRel = item.useCauseToTypeRelValue == true ? 'T' : 'F';
        item.useComplaintToTypeRel = item.useComplaintToTypeRelValue == true ? 'T' : 'F';
        item.useSourceToTypeRel = item.useSourceToTypeRelValue == true ? 'T' : 'F';
        item.useTypeToProdGrpRel = item.useTypeToProdGrpRelValue == true ? 'T' : 'F';
        item.useTypeToProdSubgrpRel = item.useTypeToProdSubgrpRelValue == true ? 'T' : 'F';
        item.useTypeToProgramRel = item.useTypeToProgramRelValue == true ? 'T' : 'F';

        //Force Code Usage tab
        item.fillCcWca = item.fillCcWcaValue == true ? 'T' : 'F';
        item.fillCaWca = item.fillCaWcaValue == true ? 'T' : 'F';

        //Void / Revision / Reassignment tab
        item.alwVdFromNew = item.alwVdFromNewValue == true ? 'T' : 'F';
        item.alwVdFromWc = item.alwVdFromWcValue == true ? 'T' : 'F';
        item.alwVdFromWe = item.alwVdFromWeValue == true ? 'T' : 'F';
        item.alwVdFromWca = item.alwVdFromWcaValue == true ? 'T' : 'F';
        item.alwVdFromWa = item.alwVdFromWaValue == true ? 'T' : 'F';
        item.alwVdFromWcl = item.alwVdFromWclValue == true ? 'T' : 'F';
        item.alwVdFromCls = item.alwVdFromClsValue == true ? 'T' : 'F';
        item.restrictCls = item.restrictClsValue == true ? 'T' : 'F';
        item.rvrsCmntPrmpt = item.rvrsCmntPrmptValue == true ? 'T' : 'F';
        item.forceReverseComment = item.forceReverseCommentValue == true ? 'T' : 'F';
        item.alwRvrsFromCls = item.alwRvrsFromClsValue == true ? 'T' : 'F';
        item.reasCmntPrmpt = item.reasCmntPrmptValue == true ? 'T' : 'F';
        item.forceReassignComment = item.forceReassignCommentValue == true ? 'T' : 'F';
        item.resetEscIfReassign = item.resetEscIfReassignValue == true ? 'T' : 'F';
        item.alwEditWoRevPopup = item.alwEditWoRevPopupValue == true ? 'T' : 'F';
        item.chTypeExt.allowAssociationExistingCa = item.chTypeExt.allowAssociationExistingCa/*  == true ? 'T' : 'F' */;
    }

    dumpToLog(): void {
        // TODO: Fix hlog usage - $log.info( 'chTypeDomain ', AP.get( this ) );
    }
}