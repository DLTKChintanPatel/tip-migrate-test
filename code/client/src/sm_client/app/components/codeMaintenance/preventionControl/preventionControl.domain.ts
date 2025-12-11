'use strict';

import { Injectable, signal } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { FmePreventionControl } from 'src/sm_client/app/common/dataservice/domain/fmePreventionControl.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type PreventionControlDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class PreventionControlDomain extends EventQueueService<PreventionControlDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<FmePreventionControl, PreventionControlDomainEventTypes> {
    readonly queryDataSignal = signal<{ active: boolean; usingChildren: boolean; preventionControl: string;}>({} as any);
    readonly originalGridDataSignal = signal<FmePreventionControl[]>([]);
    readonly currentSelectedRecordSignal = signal<FmePreventionControl>(null);
    readonly currentRecordIndexSignal = signal<number>(0);
    readonly currentGridResultsSignal = signal<FmePreventionControl[]>([]);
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
    set queryData(value: { active: boolean; usingChildren: boolean; preventionControl: string;}) {
        this.queryDataSignal.set(value);
    }

    get originalGridData() {
        return this.originalGridDataSignal();
    }
    set originalGridData(value: FmePreventionControl[]) {
        this.originalGridDataSignal.set(value);
    }

    get currentSelectedRecord() {
        return this.currentSelectedRecordSignal();
    }
    set currentSelectedRecord(value: FmePreventionControl) {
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
    set currentGridResults(value: FmePreventionControl[]) {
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


    set newRecord(value: boolean) {
        this.newRecordSignal.set(value);
    }

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'FMEfrmFmePreventionControl1103';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("/app/codemaintenance/preventioncontrol", "PREVENTION_CONTROL");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.queryDataSignal.set({
            active: true,
            usingChildren: false,
            preventionControl: ""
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

    setOriginalGridData(originalGridData: FmePreventionControl[]) {
        this.originalGridDataSignal.set(originalGridData);
    }

    setCurrentGridResults(currentGridResults: FmePreventionControl[]) {
        this.currentGridResultsSignal.set(currentGridResults);
    }

    setCurrentSelectedRecord(currentSelectedRecord: FmePreventionControl) {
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
            "businessUnit":         userData.businessUnit,
            "RStatus":              'A',
            "whoModified": userData.loginId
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
            preventionControl: ""
        });
    }

}
