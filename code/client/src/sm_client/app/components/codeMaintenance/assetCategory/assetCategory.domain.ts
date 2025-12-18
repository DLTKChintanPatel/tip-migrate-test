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
    readonly queryDataSignal = signal<AssetCategoryQueryData>({} as any);
    readonly originalGridDataSignal = signal<GtCategoryResponseDTO[]>([]);
    readonly currentSelectedRecordSignal = signal<GtCategoryResponseDTO>(null);
    readonly currentRecordIndexSignal = signal<number>(0);
    readonly currentGridResultsSignal = signal<GtCategoryResponseDTO[]>([]);
    readonly recordEditedSignal = signal<boolean>(false);
    readonly viewOnlySignal = signal<boolean>(false);
    readonly newRecordSignal = signal<boolean>(false);
    readonly dataGridSignal = signal<GridComponent>(null);

    businessUnit: string;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];

    get queryData() {
        return this.queryDataSignal();
    }
    set queryData(value: AssetCategoryQueryData) {
        this.queryDataSignal.set(value);
    }

    get originalGridData() {
        return this.originalGridDataSignal();
    }
    set originalGridData(value: GtCategoryResponseDTO[]) {
        this.originalGridDataSignal.set(value);
    }

    get currentSelectedRecord() {
        return this.currentSelectedRecordSignal();
    }
    set currentSelectedRecord(value: GtCategoryResponseDTO) {
        this.currentSelectedRecordSignal.set(value);
    }

    get currentRecordIndex() {
        return this.currentRecordIndexSignal();
    }
    set currentRecordIndex(value: number) {
        this.currentRecordIndexSignal.set(value);
    }

    get currentGridResults() {
        return this.currentGridResultsSignal();
    }
    set currentGridResults(value: GtCategoryResponseDTO[]) {
        this.currentGridResultsSignal.set(value);
    }

    get recordEdited() {
        return this.recordEditedSignal();
    }
    set recordEdited(value: boolean) {
        this.recordEditedSignal.set(value);
    }

    get viewOnly() {
        return this.viewOnlySignal();
    }
    set viewOnly(value: boolean) {
        this.viewOnlySignal.set(value);
    }

    get newRecord() {
        return this.newRecordSignal();
    }
    set newRecord(value: boolean) {
        this.newRecordSignal.set(value);
    }

    get dataGrid() {
        return this.dataGridSignal();
    }
    set dataGrid(value: GridComponent) {
        this.dataGridSignal.set(value);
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
        this.queryDataSignal.set({
            active: true
        });
        this.originalGridDataSignal.set([]);
        this.currentSelectedRecordSignal.set(null);
        this.currentRecordIndexSignal.set(0);
        this.currentGridResultsSignal.set([]);
        this.recordEditedSignal.set(false);
        this.viewOnlySignal.set(false);
        this.newRecordSignal.set(false);
        this.dataGridSignal.set(null);
    }

    getOriginalGridData() {
        return this.originalGridDataSignal();
    }

    getCurrentGridResults() {
        return this.currentGridResultsSignal();
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecordSignal();
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndexSignal();
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: GtCategoryResponseDTO[]) {
        this.originalGridDataSignal.set(originalGridData);
    }

    setCurrentGridResults(currentGridResults: GtCategoryResponseDTO[]) {
        this.currentGridResultsSignal.set(currentGridResults);
    }

    setCurrentSelectedRecord(currentSelectedRecord: GtCategoryResponseDTO) {
        this.currentSelectedRecordSignal.set(currentSelectedRecord);
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndexSignal.set(currentRecordIndex);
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
        this.recordEditedSignal.set(false);
        this.newRecordSignal.set(false);
    }

    getNewRecord(userData: any) {
        return {
            "businessUnit": userData.businessUnit,
        };
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGridSignal.set(dataGrid);
    }

    getDataGrid() {
        return this.dataGridSignal();
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnlySignal.set(viewOnly);
    }

    isViewOnly() {
        return this.viewOnlySignal();
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEditedSignal.set(recordEdited);
    }

    isRecordEdited() {
        return this.recordEditedSignal();
    }

    setNewRecord(newRecord: boolean) {
        this.newRecordSignal.set(newRecord);
    }

    isNewRecord() {
        return this.newRecordSignal();
    }

    clearQueryData() {
        this.queryDataSignal.set({
            active: true
        });
    }

}

interface AssetCategoryQueryData {
    active?: boolean;
    usingChildren?: boolean;
    category?: string;
    categoryDesc?: string;
}
