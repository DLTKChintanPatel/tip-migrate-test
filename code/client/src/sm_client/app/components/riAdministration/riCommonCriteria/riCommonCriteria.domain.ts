import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Injectable, signal, computed } from "@angular/core";
import * as lodash from 'lodash';
import { RiCommCrit } from 'src/sm_client/app/common/dataservice/domain/riCommCrit.model';
import { RiCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/riCritRequiredTools.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { RiCommonCritQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCommonCritQueryRequestDTO.model';
import { DomainInterface } from "../../../interfaces/domain.interface";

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

// MIGRATION COMPLETE: EventQueueService removed, using Angular Signals pattern
// Child components will be migrated to use signals + effect() instead of EventQueueService subscriptions
export class RiCommonCriteriaDomain implements DomainInterface {
    // Complex objects - keep as regular properties (not used in templates)
    modifiedCritRecord: any;
    riSetup: RiSetup;
    queryObject: RiCommonCritQueryRequestDTO;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    allAttachmentBarSettings: TipAttachmentSettings[];
    segmentRecord: CustomElementDTOExt;
    gridSettings: any;
    requiredToolsList: RiCritRequiredTools[];
    accessType: string;
    businessUnit: string;
    instructionAttachmentBar: TipAttachmentBarComponent;
    dmTemplateAttachmentBar: TipAttachmentBarComponent;
    visibleAttachmentBar: TipAttachmentBarComponent;

    // UI State Flags - converted to signals (used in templates)
    recordModified = signal<boolean>(false);
    newQueryExecuted = signal<boolean>(false);
    createNewDisable = signal<boolean>(false);
    deleteDisable = signal<boolean>(false);
    saveDataDisable = signal<boolean>(false);
    recordCreationInProcess = signal<boolean>(false);
    customDataEdited = signal<boolean>(false);
    recordModfied = signal<boolean>(false); // Note: typo in original, keeping for compatibility
    headerDisable = signal<boolean>(false);
    includeChildBu = signal<boolean>(false);
    isReactivatingRecord = signal<boolean>(false);
    isCanceling = signal<boolean>(false);

    // Grid Data - converted to signals (bound to templates)
    criteriaGridData = signal<ExtendedRiCommCrit[]>([]);
    selectedListRow = signal<ExtendedRiCommCrit | null>(null);
    originalRecord = signal<ExtendedRiCommCrit | null>(null);
    currentGridResults = signal<ExtendedRiCommCrit[]>([]);

    // Indexes - converted to signals
    currentCritRecordIndex = signal<number>(0);
    currentRecordIndex = signal<number>(0);

    // Computed Signals - derived reactive values
    hasSelectedRow = computed(() => this.selectedListRow() !== null);
    canSaveData = computed(() => this.recordModified() && !this.saveDataDisable());
    canCreateNew = computed(() => !this.createNewDisable());
    canDelete = computed(() => !this.deleteDisable());
    hasGridData = computed(() => this.criteriaGridData().length > 0);

    constructor () {
        this.initDomainData();
    }

    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit;
    }
    
    shouldClear(userData: any): boolean {
        return this.businessUnit != userData.businessUnit;
    }

    initDomainData() {
        // Initialize signals
        this.newQueryExecuted.set(false);
        this.createNewDisable.set(false);
        this.deleteDisable.set(false);
        this.saveDataDisable.set(false);
        this.recordCreationInProcess.set(false);
        this.recordModified.set(false);
        this.criteriaGridData.set([]);
        this.selectedListRow.set(null);
        this.originalRecord.set(null);
        this.currentCritRecordIndex.set(0);
        this.currentRecordIndex.set(0);
        this.currentGridResults.set([]);
        this.customDataEdited.set(false);
        this.isReactivatingRecord.set(false);
        this.isCanceling.set(false);

        // Initialize regular properties
        this.modifiedCritRecord = {};
        this.riSetup = {};
        this.queryObject = {};
        this.segmentRecord = {};
        this.gridSettings = {};
        this.allAttachmentBarComponents = [];
        this.allAttachmentBarSettings = [];
        this.requiredToolsList = [];
    }

    clear(): void {
        // Clear signals
        this.criteriaGridData.set([]);
        this.selectedListRow.set(null);
        this.originalRecord.set(null);
        this.currentCritRecordIndex.set(0);
        this.currentRecordIndex.set(0);
        this.currentGridResults.set([]);
        this.customDataEdited.set(false);

        // Clear regular properties
        this.segmentRecord = {};
        this.gridSettings = {};
    }

    getSelectedListRow(): ExtendedRiCommCrit | null {
        return this.selectedListRow();
    }

    setSelectedListRow(selectedListRow: ExtendedRiCommCrit): void {
        this.originalRecord.set(lodash.cloneDeep(selectedListRow));
        this.selectedListRow.set(lodash.cloneDeep(selectedListRow));
    }

    getCurrentGridResults(): ExtendedRiCommCrit[] {
        return this.currentGridResults();
    }

    setCurrentGridResults(data: ExtendedRiCommCrit[]): void {
        this.currentGridResults.set(data);
    }

    setCurrentRecordIndex(index: number): void {
        this.currentCritRecordIndex.set(index);
    }

    getCurrentRecordIndex(): number {
        return this.currentCritRecordIndex();
    }

    getOriginalGridData(): ExtendedRiCommCrit[] {
        return this.criteriaGridData();
    }
}