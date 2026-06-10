// LINT_TAG 468FB11A0A5E6EF1F0A769D6FFDEA13C6387F7DA7DE1E0D27A1E89023F36A40

import $log from 'hlog';
import { Injectable, signal } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {GOperation} from "src/sm_client/app/common/dataservice/domain/gOperation.model";
import { sfePwAdminResponseDTO } from 'src/sm_client/app/common/dataservice/dto/sfePwAdminResponseDTO.model';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { SfePwadmin } from 'src/sm_client/app/common/dataservice/domain/sfePwadmin.model';
import { RecordLock } from 'src/sm_client/app/interfaces/RecordLock.interface';
import { MODULE_NAME } from '../../common/enums-angular';
import { ManufacturingPlanDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturingPlanDTO.model';
import { DomainInterface } from "../../../interfaces/domain.interface";
import { GUiAssetSpecData } from 'src/sm_client/app/common/dataservice/domain/gUiAssetSpecData.model';

export type OperationCodeDomainEventTypes = 'OPERATION_RECORD_CHANGED' |
    'APQ_VOID_CHANGED' |
    'CANCEL_DATA' |
    'SAVE_DATA' |
    'DELETE_DATA' |
    'CREATE_OPERATION_CODE'|
    'PLAN_ADDED_TO_OPERATION_CODE' |
    'REFRESH_OPERATION_CODE_LIST' |
    'CHANGE_CURRENT_PLAN' |
    'APPROVAL_PARENT_RECORD_CHANGED' |
    'UPDATE_LANG'|
    'LANGUAGE_READY' |
    'SET_SCREEN_VIEW_ONLY' |
    'REFRESH_RECORD' |
    'RECORD_REFRESHED' |
    'SUBSCRIBE_PLAN_UPDATE';

const OC = new WeakMap();

@Injectable({
    providedIn: 'root',
})
export class OperationCodeDomain extends EventQueueService<OperationCodeDomainEventTypes, any> implements DomainInterface, RecordLock{
    operationCodeGridData : GOperation[];
    currentSelectedOperationRecord: GOperation;
    currentRecordIndex: number;
    currentOperationCodeGridResults: GOperation[];
    firstLoad: boolean;
    deleteDisable = signal<boolean>(false);
    saveDataDisable = signal<boolean>(true);
    // ✅ NEW: DevExtreme refresh trigger (Guide Step 7 - required for OnPush)
    refreshGridData = signal<number>(0);
    readonly refreshDataSource = signal<number>(0);
    accessType: string;
    isNewOperationCodeMode: boolean;
    showCurrentOperationSelected: boolean;
    alwEditRouteInspStepOnly: boolean;
    allowedOperationMethods: string[];
    sfeSetup: SfePwadmin;
    commonOperationCheckbox : boolean;
    createNewDisable = signal<boolean>(false);
    gridSettings: any;
    recordAssetGroupsGridData: GUiAssetSpecData[];
    riskAssessmentLevelList: any
    dmTemplateAttachmentBarComponent: TipAttachmentBarComponent;
    lockedSn: number;
    recordLockStatusMessage: string;
    lockedByOther: boolean;
    topicSubscribers: any[] = [];
    readonly: boolean = false;
    readonly recordLockModuleCode: string = MODULE_NAME.OP;
    usingChildren: boolean;
    copiedRecord: GOperation | null = null;

    constructor() {
        super();
        OC.set(this, {});
        this.operationCodeGridData = [];
        this.currentSelectedOperationRecord = {} as GOperation;
        this.currentRecordIndex = 0;
        this.currentOperationCodeGridResults = [];
        this.firstLoad = true;
        this.deleteDisable.set(false);
        // saveDataDisable already initialized as signal in property declaration
        this.accessType = "";
        this.isNewOperationCodeMode = false;
        this.showCurrentOperationSelected = true;
        this.alwEditRouteInspStepOnly = false;
        this.allowedOperationMethods = [ "I", "S" ];
        this.sfeSetup = {};
        this.lockedSn = 0;
        this.usingChildren = false;
    }

    clearDomain() {
        this.operationCodeGridData = [];
        this.currentSelectedOperationRecord = {} as GOperation;
        this.currentRecordIndex = 0;
        this.currentOperationCodeGridResults = [];
        this.firstLoad = true;
        this.copiedRecord = null;
        this.deleteDisable.set(!this.isRecordEditableBasedOnOpMethod());
        this.saveDataDisable.set(true);
        this.isNewOperationCodeMode = false;
        this.showCurrentOperationSelected = true;
    }

    isRecordEditableBasedOnOpMethod() {
        return !this.alwEditRouteInspStepOnly
            || (this.currentSelectedOperationRecord
                && this.allowedOperationMethods.includes(this.currentSelectedOperationRecord.launchExternalType));
    }

    dumpToLog() {
        $log.info('operationCodeDomain', OC.get(this));
    }

    onBusinessUnitUpdated(userData: any) {

    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear(){

    }

    setScreenReadOnly(): void {
        this.dispatchEvent('SET_SCREEN_VIEW_ONLY');
    }

    resetEditFlags(): void {
        this.createNewDisable.set(false);
        this.deleteDisable.set(false);
        this.saveDataDisable.set(true);
    }

    refreshSelectedRecord(): void {
        this.dispatchEvent('REFRESH_RECORD');
    }

    // ✅ NEW: Trigger DevExtreme grid refresh (Guide Step 7)
    triggerGridRefresh(): void {
        this.refreshGridData.update(v => v + 1);
    }

}
