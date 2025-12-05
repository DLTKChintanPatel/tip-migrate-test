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
    readonly queryDataSignal = signal<{ active: boolean; usingChildren: boolean; potentialAreasOfImpact: string;}>({} as any);
    readonly originalGridDataSignal = signal<RskPotAreaOfImpact[]>([]);
    readonly currentSelectedRecordSignal = signal<RskPotAreaOfImpact>(null);
    readonly currentRecordIndexSignal = signal<number>(0);
    readonly currentGridResultsSignal = signal<RskPotAreaOfImpact[]>([]);
    readonly recordEditedSignal = signal<boolean>(false);
    readonly viewOnlySignal = signal<boolean>(false);
    readonly newRecordSignal = signal<boolean>(false);

    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];

    get queryData() {
        return this.queryDataSignal();
    }
    set queryData(value: { active: boolean; usingChildren: boolean; potentialAreasOfImpact: string;}) {
        this.queryDataSignal.set(value);
    }

    get originalGridData() {
        return this.originalGridDataSignal();
    }
    set originalGridData(value: RskPotAreaOfImpact[]) {
        this.originalGridDataSignal.set(value);
    }

    get currentSelectedRecord() {
        return this.currentSelectedRecordSignal();
    }
    set currentSelectedRecord(value: RskPotAreaOfImpact) {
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
    set currentGridResults(value: RskPotAreaOfImpact[]) {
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

    clear () {
        this.queryDataSignal.set({
            active: true,
            usingChildren: false,
            potentialAreasOfImpact: ""
        });
        this.recordEditedSignal.set(false);
        this.newRecordSignal.set(false);
        this.originalGridDataSignal.set([]);
        this.currentGridResultsSignal.set([]);
        this.currentSelectedRecordSignal.set(null);
        this.currentRecordIndexSignal.set(0);
        this.viewOnlySignal.set(false);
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

    setOriginalGridData(originalGridData: RskPotAreaOfImpact[]) {
        this.originalGridDataSignal.set(originalGridData);
    }

    setCurrentGridResults(currentGridResults: RskPotAreaOfImpact[]) {
        this.currentGridResultsSignal.set(currentGridResults);
    }

    setCurrentSelectedRecord(currentSelectedRecord: RskPotAreaOfImpact) {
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

    getNewRecord(queryData: any) {
        return {
            "revisedBy":        queryData.loginId,
            "businessUnit":     queryData.businessUnit,
            "RStatus":          "A"
        };
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid = dataGrid;
    }

    getDataGrid() {
        return this.dataGrid;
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

    clearQueryData(){
        this.queryDataSignal.set({
            active: true,
            usingChildren : false,
            potentialAreasOfImpact: ""
        });
    }

}
