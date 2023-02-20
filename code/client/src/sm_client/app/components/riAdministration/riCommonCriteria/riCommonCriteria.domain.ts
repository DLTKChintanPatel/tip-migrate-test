import { TipAttachmentBarComponent } from './../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Injectable } from "@angular/core";
import lodash from "lodash";
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { RiCommCrit } from 'src/sm_client/app/common/dataservice/domain/riCommCrit.model';
import { RiCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/riCritRequiredTools.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { RiCommonCritQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCommonCritQueryRequestDTO.model';

export type RiCommonCriteriaDomainEvents = "CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED" | "DATA_DELETED" | "CREATE_NEW_CRIT";

export type RiCommCritMultiTypeKeys = "target" | "specMin" | "specMax" | "positiveTolerance" | "negativeTolerance" | "bilateralTolerance"

export interface ExtendedRiCommCrit extends Omit<RiCommCrit, RiCommCritMultiTypeKeys> {
    target?: number | string;
    specMin?: number | string;
    specMax?: number | string;
    positiveTolerance?: number | string;
    negativeTolerance?: number | string;
    bilateralTolerance?: number | string;
}

@Injectable({
    providedIn: "root"
})

export class RiCommonCriteriaDomain extends EventQueueService<RiCommonCriteriaDomainEvents, any>  implements DomainInterface {
    modifiedCritRecord: any;
    riSetup: RiSetup;
    headerData: {};
    queryObject: RiCommonCritQueryRequestDTO;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    recordModified: boolean;
    newQueryExecuted: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    saveDataDisable: boolean;
    recordCreationInProcess: boolean;
    criteriaGridData: RiCommCrit[];
    selectedListRow: RiCommCrit;
    originalRecord: RiCommCrit;
    currentCritRecordIndex: number;
    currentRecordIndex: number;
    currentGridResults: RiCommCrit[];
    segmentRecord: {};
    customDataEdited: boolean;
    gridSettings: any;
	requiredToolsList: RiCritRequiredTools[];
	allAttachmentBarSettings: any[];
	recordModfied: boolean;
	accessType: string;
	headerDisable: boolean;
	includeChildBu: boolean;
	mapSource: any;

    constructor () {
        super();
    }

    onBusinessUnitUpdated(userData: any) {
    }
    
    shouldClear(userData: any): boolean {
        return false;
    }

    clear(): void {
        this.modifiedCritRecord = null;
        this.riSetup = {};
        this.headerData = {};
        this.queryObject = {};
        this.allAttachmentBarComponents = [];
        this.recordModified = false;
        this.newQueryExecuted = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;
        this.criteriaGridData = [];
        this.selectedListRow = {};
        this.originalRecord = {};
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.segmentRecord = {};
        this.customDataEdited = false;
        this.gridSettings = {};
    }

    getSelectedListRow(): RiCommCrit {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow: RiCommCrit): void {
        this.originalRecord = lodash.cloneDeep(selectedListRow);
        this.selectedListRow = selectedListRow;
    }

    getCurrentGridResults(): RiCommCrit[] {
        return this.currentGridResults;
    }

    setCurrentGridResults(data: RiCommCrit[]): void {
        this.currentGridResults = data;
    }

    setCurrentRecordIndex(index: number): void {
        this.currentCritRecordIndex = index;
    }

    getCurrentRecordIndex(): number {
        return this.currentCritRecordIndex;
    }

    getOriginalGridData(): RiCommCrit[] {
        return this.criteriaGridData;
    }
}