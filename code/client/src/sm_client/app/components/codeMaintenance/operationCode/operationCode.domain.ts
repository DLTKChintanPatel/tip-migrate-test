// LINT_TAG 468FB11A0A5E6EF1F0A769D6FFDEA13C6387F7DA7DE1E0D27A1E89023F36A40

import $log from 'hlog';
import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import {GOperation} from "../../../common/dataservice/domain/gOperation.model";
import { sfePwAdminResponseDTO } from '../../../common/dataservice/dto/SfePwAdminResponseDTO.model';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { SfePwadmin } from 'src/sm_client/app/common/dataservice/domain/sfePwadmin.model';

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
    'LANGUAGE_READY';

const OC = new WeakMap();

@Injectable({
    providedIn: 'root',
})
export class OperationCodeDomain extends EventQueueService<OperationCodeDomainEventTypes, any> implements DomainInterface{
    operationCodeGridData : GOperation[];
    currentSelectedOperationRecord: GOperation;
    currentRecordIndex: number;
    currentOperationCodeGridResults: GOperation[];
    firstLoad: boolean;
    deleteDisable: boolean;
    saveDataDisable: boolean;
    accessType: string;
    isNewOperationCodeMode: boolean;
    showCurrentOperationSelected: boolean;
    alwEditRouteInspStepOnly: boolean;
    allowedOperationMethods: string[];
    sfeSetup: SfePwadmin;
    commonOperationCheckbox : boolean;
    createNewDisable: boolean;
    gridSettings: any;
    recordAssetGroupsGridData: any;
    riskAssessmentLevelList: any
    dmTemplateAttachmentBarComponent: TipAttachmentBarComponent;

    constructor() {
        super();
        OC.set(this, {});
        this.operationCodeGridData = [];
        this.currentSelectedOperationRecord = {};
        this.currentRecordIndex = 0;
        this.currentOperationCodeGridResults = [];
        this.firstLoad = true;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.accessType = "";
        this.isNewOperationCodeMode = false;
        this.showCurrentOperationSelected = true;
        this.alwEditRouteInspStepOnly = false;
        this.allowedOperationMethods = [ "I", "S" ];
        this.sfeSetup = {};
        
    }

    clearDomain() {
        this.operationCodeGridData = [];
        this.currentSelectedOperationRecord = {};
        this.currentRecordIndex = 0;
        this.currentOperationCodeGridResults = [];
        this.firstLoad = true;
        this.deleteDisable = !this.isRecordEditableBasedOnOpMethod();
        this.saveDataDisable = true;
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


    
}
