import { TCMWORelationDTO } from './src/sm_client/app/common/dataservice/dto/tCMWORelationDTO.model';
import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type TcmWorkOrderRelationDomainEventType = "TCM_WORK_ORDER_RECORD_CHANGED" | "NEW_QUERY";

@Injectable({
    providedIn: 'root'
})
export class TcmWorkOrderRelationDomain extends EventQueueService<TcmWorkOrderRelationDomainEventType, any> implements DomainInterface {
    userData: any;
    currentInputField: TCMWORelationDTO; 
    originalGridData: TCMWORelationDTO[]; 
    firstLoad: boolean;
    currentRecordIndex: number;
    currentSelectedRecord: TCMWORelationDTO; 
    currentTcmWorkOrderGridResults: TCMWORelationDTO[]; 
    saveDataDisable: boolean;
    isDataModified: boolean;
    deleteDisable: boolean;
    createNewDisable: boolean;
    isCopyHeaderDisable: boolean;
    reactivateDisable: boolean;
    auditTrailDisable: boolean;
    isCreatingNewSpecificInstruction: boolean;
    currentSelectedModule: string;
    accessTypeChanged: boolean;
    canSubmit: boolean;
    currentBuffer: any[]; 
    buttonDisableState: { first: boolean; prev: boolean; next: boolean; last: boolean; new: boolean; delete: boolean; accept: boolean; cancel: boolean; }; 
    mode: string;

    constructor () {
        super();
        this.clear();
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
        this.initializeDomain();
        this.setBrowseModeButtonState();
    }

    initializeDomain() {
        this.currentInputField = {
            "parentWorkOrder": "",
            "childWorkOrder":  ""
        };
        this.originalGridData = [];
        this.firstLoad = true;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.currentTcmWorkOrderGridResults = [];
        this.saveDataDisable = true;
        this.isDataModified = false;
        this.deleteDisable = true;
        this.createNewDisable = true;
        this.isCopyHeaderDisable = true;
        this.reactivateDisable = true;
        this.auditTrailDisable = true;
        this.isCreatingNewSpecificInstruction = false;
        this.currentSelectedModule = "";
        this.accessTypeChanged = false;
        this.canSubmit = false;
        this.currentBuffer = [];
    }

    clearParentWorkOrder() {
        this.currentInputField.parentWorkOrder = "";
    }

    clearChildWorkOrder() {
        this.currentInputField.childWorkOrder = "";
    }

    setBrowseModeButtonState() {
        let index = this.currentRecordIndex;
        if (this.originalGridData.length > 1) {
            // when grid has data at least 2 rows
            this.buttonDisableState = {
                "first":  index == 0,
                "prev":   index == 0,
                "next":   index == (this.originalGridData.length - 1),
                "last":   index == (this.originalGridData.length - 1),
                "new":    false,
                "delete": (this.originalGridData.length == 0) ||
                        (this.currentRecordIndex == -1),
                "accept": true,
                "cancel": true
            };
        } else {
            // when grid has only 1 row or no rows
            this.buttonDisableState = {
                "first":  true,
                "prev":   true,
                "next":   true,
                "last":   true,
                "new":    false,
                "delete": (this.originalGridData.length == 0) ||
                        (this.currentRecordIndex == -1),
                "accept": true,
                "cancel": true
            };
        }
    }
    
    setNewModeButtonState() {
        this.buttonDisableState = {
            "first":  true,
            "prev":   true,
            "next":   true,
            "last":   true,
            "new":    true,
            "delete": true,
            "accept": false,
            "cancel": false
        };
    }

    setEditModeButtonState() {
        this.buttonDisableState = {
            "first":  true,
            "prev":   true,
            "next":   true,
            "last":   true,
            "new":    true,
            "delete": true,
            "accept": false,
            "cancel": false
        };
    }
}