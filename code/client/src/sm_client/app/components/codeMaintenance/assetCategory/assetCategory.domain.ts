import { Injectable, signal } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { GtCategoryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCategoryResponseDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type AssetCategoryDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class AssetCategoryDomain extends EventQueueService<AssetCategoryDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GtCategoryResponseDTO, AssetCategoryDomainEventTypes> {
    queryData: AssetCategoryQueryData = {} as any;
    readonly originalGridDataSignal = signal<GtCategoryResponseDTO[]>([]);
    readonly currentSelectedRecord = signal<GtCategoryResponseDTO>(null);
    readonly currentRecordIndex = signal<number>(0);
    readonly currentGridResults = signal<GtCategoryResponseDTO[]>([]);
    readonly recordEdited = signal<boolean>(false);
    readonly viewOnly = signal<boolean>(false);
    readonly newRecord = signal<boolean>(false);
    readonly dataGrid = signal<GridComponent>(null);

    businessUnit: string;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];

    get originalGridData() {
        return this.originalGridDataSignal();
    }
    set originalGridData(value: GtCategoryResponseDTO[]) {
        this.originalGridDataSignal.set(value);
    }

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'GTfrmGtCategoryCodes262';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("/app/codemaintenance/assetcategory", "ASSET_CATEGORY");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear() {
        this.queryData = {
            active: true
        };
        this.setOriginalGridData([]);
        this.setCurrentSelectedRecord(null);
        this.setCurrentRecordIndex(0);
        this.setCurrentGridResults([]);
        this.setRecordEdited(false);
        this.setViewOnly(false);
        this.setNewRecord(false);
        this.setDataGrid(null);
    }

    getOriginalGridData() {
        return this.originalGridDataSignal();
    }

    getCurrentGridResults() {
        return this.currentGridResults();
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord();
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex();
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: GtCategoryResponseDTO[]) {
        this.originalGridDataSignal.set(originalGridData);
    }

    setCurrentGridResults(currentGridResults: GtCategoryResponseDTO[]) {
        this.currentGridResults.set(currentGridResults);
    }

    setCurrentSelectedRecord(currentSelectedRecord: GtCategoryResponseDTO) {
        this.currentSelectedRecord.set(currentSelectedRecord);
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex.set(currentRecordIndex);
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    clearFlags() {
        this.recordEdited.set(false);
        this.newRecord.set(false);
    }

    getNewRecord(userData: any) {
        return {
            "businessUnit":         userData.businessUnit,
        };
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid.set(dataGrid);
    }

    getDataGrid() {
        return this.dataGrid();
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly.set(viewOnly);
    }

    isViewOnly() {
        return this.viewOnly();
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited.set(recordEdited);
    }

    isRecordEdited() {
        return this.recordEdited();
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord.set(newRecord);
    }

    isNewRecord() {
        return this.newRecord();
    }

    clearQueryData() {
        this.queryData = {
            active: true
        };
    }

}

interface AssetCategoryQueryData {
    active?: boolean;
    usingChildren?: boolean;
    category?: string;
    categoryDesc?: string;
}
