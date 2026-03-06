// // LINT_TAG 939C8D449A25FE1F566D81905F0D8FC2EFC765DE1ECF06B4D65C9F19DAA7D8BA
import { Injectable, signal } from '@angular/core';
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
    specificInstructionGridData = signal<any[]>([]);
    firstLoad = signal<boolean>(true);
    currentRecordIndex = signal<number>(0);
    currentSelectedSpecificInstructionRecord = signal<any>({});
    currentSpecificInstructionGridResults = signal<any[]>([]);
    saveDataDisable = signal<boolean>(true);
    isDataModified = signal<boolean>(false);
    deleteDisable = signal<boolean>(true);
    createNewDisable = signal<boolean>(true);
    isCopyHeaderDisable = signal<boolean>(true);
    reactivateDisable = signal<boolean>(true);
    auditTrailDisable = signal<boolean>(true);
    isCreatingNewSpecificInstruction = signal<boolean>(false);
    specificInstructionQuery = signal<any>({});
    snSetupObj = signal<any>({});
    selectedStep = signal<any>({});
    showCurrentOperationSelected = signal<boolean>(true);
    reloadOpSteps = signal<boolean>(true);
    syncOperationStepSelection = signal<boolean>(false);
    goToFormViewWithSingleInst = signal<boolean>(true);
    activeRecords = signal<boolean>(true);
    syncSpecificInstructionSelection = signal<boolean>(false);
    isListCreatedOutsideOfPlan = signal<boolean>(false);
    operationStepsLoaded = signal<boolean>(false);
    allAttachmentBarSettings = signal<TipAttachmentSettings[]>([]);
    alwEditRouteInspStepOnly = signal<boolean>(false);
    allowedOpMethods = signal<string[]>([ "I", "S" ]);
    usingChildren = signal<boolean>(false);
    accessType = signal<string>('');
    isNew = signal<boolean>(false);
    hideField = signal<any>({});
    sfeSetup = signal<SfePwadmin>(null);
    isSpecficInstructionAddToPlan = signal<boolean>(false);
    operationStepsGridData = signal<any>(null);
    userData = signal<any>(null);
    screenIsViewOnly = signal<boolean>(false);
    operationCodeToUse = signal<any>(null);
    createNewRecord = signal<boolean>(false);
    specificInstructionListRefresh = signal<boolean>(false);
    recreateDisable = signal<any>(null);
    recordAssetGroupsGridData = signal<any>(null);
    originalSpecificInstructionData = signal<any>(null);
    allAttachmentBarComponents = signal<TipAttachmentBarComponent[]>([]);
    operationStepsGridComponent = signal<GridComponent>(null);
    lockedSn: number = 0;
    recordLockStatusMessage: string = '';
    lockedByOther: boolean = false;
    topicSubscribers: any[] = [];
    readonly = signal<boolean>(false);
    readonly recordLockModuleCode: string = MODULE_NAME.SN;
    lastCheckedLockSn: number;

    constructor() {
        super();
        OC.set(this, {});
        this.initializeDomain();
    }

    initializeDomain() {
        this.specificInstructionGridData.set([]);
        this.firstLoad.set(true);
        this.currentRecordIndex.set(0);
        this.currentSelectedSpecificInstructionRecord.set({});
        this.currentSpecificInstructionGridResults.set([]);
        this.saveDataDisable.set(true);
        this.isDataModified.set(false);
        this.deleteDisable.set(true);
        this.createNewDisable.set(true);
        this.isCopyHeaderDisable.set(true);
        this.reactivateDisable.set(true);
        this.auditTrailDisable.set(true);
        this.isCreatingNewSpecificInstruction.set(false);
        this.snSetupObj.set({});
        this.selectedStep.set({});
        this.showCurrentOperationSelected.set(true);
        this.reloadOpSteps.set(true);
        this.goToFormViewWithSingleInst.set(true);
        this.activeRecords.set(true);
        this.syncSpecificInstructionSelection.set(false);
        this.syncOperationStepSelection.set(false);
        this.operationStepsLoaded.set(false);
        this.isListCreatedOutsideOfPlan.set(false);
        this.allAttachmentBarSettings.set([]);
        this.alwEditRouteInspStepOnly.set(false);
        this.allowedOpMethods.set([ "I", "S" ]);
        this.usingChildren.set(false);
        this.specificInstructionQuery.set({});
        this.lockedSn = 0;
    }

    clearDomain() {
        this.initializeDomain();
    }

    dumpToLog() {
        $log.info('specificInstruction', OC.get(this));
    }

    cancelDataModified(self) {
        this.isDataModified.set(false);
        this.createNewDisable.set(!self.canCreateSpecificInstruction());
        this.deleteDisable.set(!self.canEditSpecInst());
        this.saveDataDisable.set(true);
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData)
    }

    setUserData(userData: any) {
        this.userData.set(userData);
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData() && this.userData().businessUnit !== userData.businessUnit)
    }

    clear(){
        this.clearDomain()
    }

    setScreenReadOnly(): void {
        this.dispatchEvent('SET_SCREEN_VIEW_ONLY');
    }

    resetEditFlags(): void {
        this.isDataModified.set(false);
        this.createNewDisable.set(false);
        this.deleteDisable.set(false);
        this.saveDataDisable.set(true);
    }

    refreshSelectedRecord(): void {
        this.dispatchEvent('REFRESH_RECORD');
    }

}


