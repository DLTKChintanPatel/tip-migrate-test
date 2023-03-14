'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { SrCategoryDTO } from '../../common/dataservice/dto/srCategoryDTO.model';
import { SrCategoryListResponseDTO } from '../../common/dataservice/dto/srCategoryListResponseDTO.model';
import { SrCategoryResponseDTO } from '../../common/dataservice/dto/srCategoryResponseDTO.model';
import { LocalizationService } from '../../common/localizationServiceAngular/localizationService';
import { DOMAIN_EVENT_TYPES } from '../common/enums-angular';
import { TipAttachmentBarComponent } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

export type SupplierCategoryDomainEventTypes = 'UI_CONFIG_LANGUAGE_CHANGED_BROADCAST' | 'CANCEL_SR_CATEGORY_UI_CONFIG_CHANGES' | 'SR_CATEGORY_UI_CONFIG_LOADED';

@Injectable({
    providedIn: 'root',
})
export class SupplierCategoryDomain extends EventQueueService<SupplierCategoryDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    gridSettings: any;
    categoryListGridData: SrCategoryDTO[];
    originalCategoryListGridData: SrCategoryDTO[];
    currentSelectedCategoryRecord: SrCategoryDTO;
    currentRecordIndex: number;
    lastCheckedSupplierCategory: string;
    srCategorySpecificData: SrCategoryResponseDTO;
    originalSrCategorySpecificData: SrCategoryResponseDTO;
    isSrSetupReadOnly: boolean;
    isCategoryCreating: boolean;
    saveDataDisable: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    dataEdited: boolean;
    shouldUpdateCategoryList: boolean;
    allAttachmentBars: TipAttachmentBarComponent[];
    localizationService: LocalizationService;
    isHeaderDisabled: boolean;
    
    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear(): void {
        this.gridSettings = {};
        this.srCategorySpecificData = null;
        this.originalSrCategorySpecificData = {};
        this.categoryListGridData = [];
        this.originalCategoryListGridData = [];
        this.currentSelectedCategoryRecord = null;
        this.currentRecordIndex = -1;
        this.lastCheckedSupplierCategory = '';
        this.isSrSetupReadOnly = false;
        this.isCategoryCreating = false;
        this.allAttachmentBars = [];
        this.localizationService = null;
        this.resetDataModifiedFlags();
    }

    getOriginalGridData(): SrCategoryDTO[] {
        return this.originalCategoryListGridData;
    }

    setOriginalGridData(originalCategoryListGridData: SrCategoryDTO[]): void {
        this.originalCategoryListGridData = originalCategoryListGridData;
    }

    getCurrentGridResults(): SrCategoryDTO[] {
        return this.categoryListGridData;
    }

    setCurrentGridResults(categoryListGridData: SrCategoryDTO[]): void {
        this.categoryListGridData = categoryListGridData;
    }

    getCurrentSelectedRecord(): SrCategoryDTO {
        return this.currentSelectedCategoryRecord;
    }

    setCurrentSelectedRecord(currentSelectedCategoryRecord: SrCategoryDTO) {
        this.currentSelectedCategoryRecord = currentSelectedCategoryRecord ?? {};
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
    }

    getGridSetting(): any {
        return this.gridSettings;
    }

    setGridSetting(gridSetting: any): void {
        this.gridSettings = gridSetting;
    }

    dataModified(): void {
        this.saveDataDisable = false;
        this.createNewDisable = true;
        this.deleteDisable = true;
        this.dataEdited = true;
        this.lastCheckedSupplierCategory = '';
    }

    resetDataModifiedFlags(): void {
        this.saveDataDisable = true;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.dataEdited = false;
        this.shouldUpdateCategoryList = false;
        this.lastCheckedSupplierCategory = '';
    }

    setOriginalSrCategorySpecificData(record: SrCategoryListResponseDTO): void {
        this.originalSrCategorySpecificData = record;
    }

    clearOriginalSrCategorySpecificData(): void {
        this.originalSrCategorySpecificData = {};
    }
}
