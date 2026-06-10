// // LINT_TAG 939C8D449A25FE1F566D81905F0D8FC2EFC765DE1ECF06B4D65C9F19DAA7D8BA
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { SfePwadmin } from 'src/sm_client/app/common/dataservice/domain/sfePwadmin.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { LazyLoadedChildHelper } from '../../../sharedTools/LazyLoadedChildHelper';
import { SpecificInstructionComponent } from './specificInstruction.component';
import { MODULE_NAME } from 'src/sm_client/app/components/common/enums-angular';
import { RecordLock } from 'src/sm_client/app/interfaces/RecordLock.interface';
import { ManufacturingPlanDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturingPlanDTO.model';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type SpecificInstructionEventTypes = 'HIDE_HEADER' | 'MANUFACTURING_PLAN_RECORD_CHANGED' | 'SPECIFIC_INSTRUCTION_RECORD_CHANGED' | 'AUDIT_TRAIL' | 'COPY_HEADER' | 'CREATE_SPECIFIC_INSTRUCTION' | 'DELETE_SPECIFIC_INSTRUCTION' | 'REACTIVATE_SPECIFIC_INSTRUCTION' | 'SAVE_DATA' | 'CANCEL_CHANGES' | 'OPERATION_STEP_SELECTION_CHANGED' | 'CURRENT_OPERATION_SWITCH_TOGGLED' | 'SPECIFIC_INSTRUCTION_RECORD_UPDATED' | 'ESCAPE_PRESSED_MODAL_CLOSED' | 'APPROVAL_PARENT_RECORD_CHANGED' | 'SET_SCREEN_VIEW_ONLY' | 'REFRESH_RECORD' | 'RECORD_REFRESHED' | 'SUBSCRIBE_PLAN_UPDATE';;
const OC = new WeakMap();

export type PartitionedHtmlStringsAndSpanIds = {
    instructionStringsPartionedBySpan: string[];
    customElementSpanIds: number[];
}

@Injectable({
    providedIn: 'root',
})
export class SpecificInstructionDomain extends EventQueueService<SpecificInstructionEventTypes, any> implements DomainInterface, RecordLock{
    specificInstructionGridData: any[];
    firstLoad: boolean;
    currentRecordIndex: number;
    currentSelectedSpecificInstructionRecord: any;
    currentSpecificInstructionGridResults: any[];
    saveDataDisable: boolean;
    isDataModified: boolean;
    deleteDisable: boolean;
    createNewDisable: boolean;
    isCopyHeaderDisable: boolean;
    reactivateDisable: boolean;
    auditTrailDisable: boolean;
    isCreatingNewSpecificInstruction: boolean;
    specificInstructionQuery: any;
    snSetupObj: any;
    selectedStep: any;
    showCurrentOperationSelected: boolean;
    reloadOpSteps: boolean;
    syncOperationStepSelection: boolean;
    goToFormViewWithSingleInst: boolean;
    activeRecords: boolean;
    syncSpecificInstructionSelection: boolean;
    isListCreatedOutsideOfPlan: boolean;
    operationStepsLoaded: boolean;
    allAttachmentBarSettings: TipAttachmentSettings[];
    alwEditRouteInspStepOnly: boolean;
    allowedOpMethods: string[];
    usingChildren: boolean;
    accessType: string;
    isNew: boolean;
    hideField: any;
    sfeSetup: SfePwadmin ;
    isSpecficInstructionAddToPlan: boolean;
    operationStepsGridData: any;
    userData: any;
    screenIsViewOnly: boolean;
    operationCodeToUse: any;
    createNewRecord: boolean;
    specificInstructionListRefresh: boolean;
    recreateDisable: any;
    recordAssetGroupsGridData: any;
    originalSpecificInstructionData: any;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    operationStepsGridComponent: GridComponent;
    lockedSn: number;
    recordLockStatusMessage: string;
    lockedByOther: boolean;
    topicSubscribers: any[] = [];
    readonly: boolean = false;
    readonly recordLockModuleCode: string = MODULE_NAME.SN;
    lastCheckedLockSn: number;

    constructor() {
        super();
        OC.set(this, {});
        this.initializeDomain();
    }

    initializeDomain() {
        this.specificInstructionGridData = [];
        this.firstLoad = true;
        this.currentRecordIndex = 0;
        this.currentSelectedSpecificInstructionRecord = {};
        this.currentSpecificInstructionGridResults = [];
        this.saveDataDisable = true;
        this.isDataModified = false;
        this.deleteDisable = true;
        this.createNewDisable = true;
        this.isCopyHeaderDisable = true;
        this.reactivateDisable = true;
        this.auditTrailDisable = true;
        this.isCreatingNewSpecificInstruction = false;
        this.snSetupObj = {};
        this.selectedStep = {};
        this.showCurrentOperationSelected = true;
        this.reloadOpSteps = true;
        this.goToFormViewWithSingleInst = true;
        this.activeRecords = true;
        this.syncSpecificInstructionSelection = false;
        this.syncOperationStepSelection = false;
        this.operationStepsLoaded = false;
        this.isListCreatedOutsideOfPlan = false;
        this.allAttachmentBarSettings = [];
        this.alwEditRouteInspStepOnly = false;
        this.allowedOpMethods = [ "I", "S" ];
        this.usingChildren = false;
        this.specificInstructionQuery = {};
        this.lockedSn = 0;
    }

    clearDomain() {
        this.initializeDomain();
    }

    dumpToLog() {
        $log.info('specificInstruction', OC.get(this));
    }

    cancelDataModified(self) {
        this.isDataModified = false;
        this.createNewDisable = !self.canCreateSpecificInstruction();
        this.deleteDisable = !self.canEditSpecInst();
        this.saveDataDisable = true;
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData)
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear(){
        this.clearDomain()
    }

    setScreenReadOnly(): void {
        this.dispatchEvent('SET_SCREEN_VIEW_ONLY');
    }

    resetEditFlags(): void {
        this.isDataModified = false;
        this.createNewDisable = false;
        this.deleteDisable = false
        this.saveDataDisable = true;
    }

    refreshSelectedRecord(): void {
        this.dispatchEvent('REFRESH_RECORD');
    }

}


