'use strict';

import { Injectable, signal } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { RskPotAreaOfImpact } from 'src/sm_client/app/common/dataservice/domain/rskPotAreaOfImpact.model';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type PotentialAreasOfImpactDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class PotentialAreasOfImpactDomain extends EventQueueService<PotentialAreasOfImpactDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<RskPotAreaOfImpact, PotentialAreasOfImpactDomainEventTypes> {
    // ⚠️ TEMPORARY: *Signal suffix ONLY for backward compatibility with generic components
    // These have getters/setters below. Will be renamed to queryData/originalGridData once all Code Maintenance screens are migrated.
    readonly queryDataSignal = signal<PotentialAreasOfImpactQueryData>({} as any);
    readonly originalGridDataSignal = signal<RskPotAreaOfImpact[]>([]);

    readonly currentSelectedRecord = signal<RskPotAreaOfImpact>(null);
    readonly currentRecordIndex = signal<number>(0);
    readonly currentGridResults = signal<RskPotAreaOfImpact[]>([]);
    readonly recordEdited = signal<boolean>(false);
    readonly viewOnly = signal<boolean>(false);
    readonly newRecord = signal<boolean>(false);
    readonly dataGrid = signal<GridComponent>(null);

    businessUnit: string;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];

    // TODO: Remove these getters/setters once signal migration is completed across all Code Maintenance screens.
    get queryData() {
        return this.queryDataSignal();
    }
    set queryData(value: PotentialAreasOfImpactQueryData) {
        this.queryDataSignal.set(value);
    }

    get originalGridData() {
        return this.originalGridDataSignal();
    }
    set originalGridData(value: RskPotAreaOfImpact[]) {
        this.originalGridDataSignal.set(value);
    }

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'RSKfrmRskPotentialAreasOfImpact1119';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("/app/codemaintenance/potentialareasofimpact", "POTENTIAL_AREAS_OF_IMPACT");
        this.clear();
    }

    onBusinessUnitUpdated(queryData: any) {
        this.businessUnit = queryData.businessUnit
    }

    shouldClear(queryData: any): boolean {
        return !this.isBuIndependent() && (!queryData || !this.businessUnit || this.businessUnit !== queryData.businessUnit);
    }

    clear(): void {
        this.clearQueryData();
        this.setRecordEdited(false);
        this.setNewRecord(false);
        this.setOriginalGridData([]);
        this.setCurrentGridResults([]);
        this.setCurrentSelectedRecord(null);
        this.setCurrentRecordIndex(0);
        this.setViewOnly(false);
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

    setOriginalGridData(originalGridData: RskPotAreaOfImpact[]) {
        this.originalGridDataSignal.set(originalGridData);
    }

    setCurrentGridResults(currentGridResults: RskPotAreaOfImpact[]) {
        this.currentGridResults.set(currentGridResults);
    }

    setCurrentSelectedRecord(currentSelectedRecord: RskPotAreaOfImpact) {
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
        this.setRecordEdited(false);
        this.setNewRecord(false);
    }

    getNewRecord(userData: any) {
        return {
            "revisedBy":        userData.loginId,
            "businessUnit":     userData.businessUnit,
            "RStatus":          "A"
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
        this.queryDataSignal.set({
            active: true,
            usingChildren : false,
            potentialAreasOfImpact: ""
        });
    }

}

type PotentialAreasOfImpactQueryData = {
    active: boolean;
    usingChildren: boolean;
    potentialAreasOfImpact: string;
}
