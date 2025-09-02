'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { SrCategoryDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryDTO.model';
import { SrCategoryListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryListResponseDTO.model';
import { SrCategoryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryResponseDTO.model';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { DomainInterface } from "../../interfaces/domain.interface";
export type SupplierCategoryDomainEventTypes = 'UI_CONFIG_LANGUAGE_CHANGED_BROADCAST' | 'CANCEL_SR_CATEGORY_UI_CONFIG_CHANGES' | 'SR_CATEGORY_UI_CONFIG_LOADED';

@Injectable({
    providedIn: 'root',
})
export class SupplierCategoryDomain extends EventQueueService<SupplierCategoryDomainEventTypes, any> implements DomainInterface {
    businessUnit: string,
    gridSettings: any,
    categoryListGridData: SrCategoryDTO[],
    originalCategoryListGridData: SrCategoryDTO[],
    currentSelectedCategoryRecord: SrCategoryDTO,
    currentRecordIndex: number,
    lastCheckedSupplierCategory: string,
    srCategorySpecificData: SrCategoryResponseDTO,
    originalSrCategorySpecificData: SrCategoryResponseDTO,
    isSrSetupReadOnly: boolean,
    isCategoryCreating: boolean,
    saveDataDisable: boolean,
    createNewDisable: boolean,
    deleteDisable: boolean,
    isHeaderDisabled: boolean,
    dataEdited: boolean,
    shouldUpdateCategoryList: boolean,
    localizationService: LocalizationService,
    generalUILayout: any,
    generalUILayoutChanged: boolean,
    isFromSuppplierUiConfig: boolean;
    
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
        this.srCategorySpecificData = {};
        this.originalSrCategorySpecificData = {};
        this.categoryListGridData = [];
        this.originalCategoryListGridData = [];
        this.currentSelectedCategoryRecord = {};
        this.currentRecordIndex = -1;
        this.lastCheckedSupplierCategory = '';
        this.isSrSetupReadOnly = false;
        this.isCategoryCreating = false;
        this.resetDataModifiedFlags();
        this.isFromSuppplierUiConfig = false;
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
        this.generalUILayoutChanged = false;
    }

    setOriginalSrCategorySpecificData(record: SrCategoryListResponseDTO): void {
        this.originalSrCategorySpecificData = record;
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
}
