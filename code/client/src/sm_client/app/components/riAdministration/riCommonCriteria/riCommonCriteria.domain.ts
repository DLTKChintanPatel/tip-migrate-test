import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Injectable } from "@angular/core";
import * as lodash from 'lodash';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { RiCommCrit } from 'src/sm_client/app/common/dataservice/domain/riCommCrit.model';
import { RiCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/riCritRequiredTools.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { RiCommonCritQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCommonCritQueryRequestDTO.model';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type RiCommonCriteriaDomainEvents = "CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED" | "DATA_DELETED";

export interface ExtendedRiCommCrit extends RiCommCrit {
    operationCode?: any;
    partRevision?: any;
    partNumber?: any;
    rework?: string;
    forceCompReplacementCount?: number;
    requireRevision?: string;
    prvntIfPriorCritIncmp?: string;
    periodType?: string;
    dateExpires?: string | Date;
    isVisibleAttachmentRevised?: string;
    isDmAttachmentRevised?: string;
    isInstAttachmentRevised?: string;
    isActiveRecord?: boolean;
}

export interface CustomElementDTOExt extends CustomElementDTO {
    moduleName?: string,
    loginId?: string,
    isVisible?: boolean,
    canDelete?: boolean
}

@Injectable({
    providedIn: "root"
})

export class RiCommonCriteriaDomain extends EventQueueService<RiCommonCriteriaDomainEvents, any>  implements DomainInterface {
    modifiedCritRecord: any;
    riSetup: RiSetup;
    queryObject: RiCommonCritQueryRequestDTO;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    allAttachmentBarSettings: TipAttachmentSettings[];
    recordModified: boolean;
    newQueryExecuted: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    saveDataDisable: boolean;
    recordCreationInProcess: boolean;
    criteriaGridData: ExtendedRiCommCrit[];
    selectedListRow: ExtendedRiCommCrit;
    originalRecord: ExtendedRiCommCrit;
    currentCritRecordIndex: number;
    currentRecordIndex: number;
    currentGridResults: ExtendedRiCommCrit[];
    segmentRecord: CustomElementDTOExt;
    customDataEdited: boolean;
    gridSettings: any;
	requiredToolsList: RiCritRequiredTools[];
	recordModfied: boolean;
	accessType: string;
	headerDisable: boolean;
	includeChildBu: boolean;
    businessUnit: string;
    instructionAttachmentBar: TipAttachmentBarComponent;
    dmTemplateAttachmentBar: TipAttachmentBarComponent;
    visibleAttachmentBar: TipAttachmentBarComponent;
    isReactivatingRecord: boolean;

    constructor () {
        super();
        this.initDomainData();
    }

    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit;
    }
    
    shouldClear(userData: any): boolean {
        return this.businessUnit != userData.businessUnit;
    }

    initDomainData() {
        this.newQueryExecuted = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;
        this.recordModified = false;
        this.criteriaGridData = [];
        this.selectedListRow = {};
        this.originalRecord = {};
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.modifiedCritRecord = {};
        this.riSetup = {};
        this.queryObject = {};
        this.segmentRecord = {};
        this.customDataEdited = false;
        this.gridSettings = {};
        this.isReactivatingRecord = false;
    }

    clear(): void {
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

    getSelectedListRow(): ExtendedRiCommCrit {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow: ExtendedRiCommCrit): void {
        this.originalRecord = lodash.cloneDeep(selectedListRow);
        this.selectedListRow = lodash.cloneDeep(selectedListRow);
    }

    getCurrentGridResults(): ExtendedRiCommCrit[] {
        return this.currentGridResults;
    }

    setCurrentGridResults(data: ExtendedRiCommCrit[]): void {
        this.currentGridResults = data;
    }

    setCurrentRecordIndex(index: number): void {
        this.currentCritRecordIndex = index;
    }

    getCurrentRecordIndex(): number {
        return this.currentCritRecordIndex;
    }

    getOriginalGridData(): ExtendedRiCommCrit[] {
        return this.criteriaGridData;
    }
}