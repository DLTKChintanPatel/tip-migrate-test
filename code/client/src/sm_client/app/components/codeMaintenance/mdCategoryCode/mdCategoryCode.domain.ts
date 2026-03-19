'use strict';
import { Injectable, signal } from '@angular/core';
import { GCategory } from 'src/sm_client/app/common/dataservice/domain/gCategory.model';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "../../../interfaces/domain.interface";
export type MDCategoryCodeDomainEventTypes = 'CREATE_RECORD' |
    'RECORD_CHANGED' |
    'CANCEL_DATA' |
    'SAVE_DATA';

@Injectable({
    providedIn: 'root',
})
export class MDCategoryCodeDomain extends EventQueueService<MDCategoryCodeDomainEventTypes, any> implements DomainInterface{
    // Signals for reactive properties
    readonly activeSignal = signal<boolean>(true);
    readonly queryDataSignal = signal<Query>({} as Query);
    readonly originalGridDataSignal = signal<GCategory[]>([]);
    readonly currentMDCategoryCodeGridResultsSignal = signal<GCategory[]>([]);
    readonly currentSelectedRecordSignal = signal<GCategory>(null);
    readonly currentRecordIndexSignal = signal<number>(0);
    readonly isNewSignal = signal<boolean>(false);
    readonly screenIsViewOnlySignal = signal<boolean>(false);
    readonly saveDataDisableSignal = signal<boolean>(true);
    readonly createNewDisableSignal = signal<boolean>(false);
    readonly deleteDisableSignal = signal<boolean>(true);

    // Regular properties (not signal-based)
    memoMap: Map<any,any>;
    booleanFields: (string)[];
    module: any;
    businessUnit: string;
    firstLoad: boolean;
    dataGrid: GridComponent;
    gridSettings: any;

    // Backward compatibility getters/setters
    get active() {
        return this.activeSignal();
    }
    set active(value: boolean) {
        this.activeSignal.set(value);
    }

    get queryData() {
        return this.queryDataSignal();
    }
    set queryData(value: Query) {
        this.queryDataSignal.set(value);
    }

    get originalGridData() {
        return this.originalGridDataSignal();
    }
    set originalGridData(value: GCategory[]) {
        this.originalGridDataSignal.set(value);
    }

    get currentMDCategoryCodeGridResults() {
        return this.currentMDCategoryCodeGridResultsSignal();
    }
    set currentMDCategoryCodeGridResults(value: GCategory[]) {
        this.currentMDCategoryCodeGridResultsSignal.set(value);
    }

    get currentSelectedRecord() {
        return this.currentSelectedRecordSignal();
    }
    set currentSelectedRecord(value: GCategory) {
        this.currentSelectedRecordSignal.set(value);
    }

    get currentRecordIndex() {
        return this.currentRecordIndexSignal();
    }
    set currentRecordIndex(value: number) {
        this.currentRecordIndexSignal.set(value);
    }

    get isNew() {
        return this.isNewSignal();
    }
    set isNew(value: boolean) {
        this.isNewSignal.set(value);
    }

    get screenIsViewOnly() {
        return this.screenIsViewOnlySignal();
    }
    set screenIsViewOnly(value: boolean) {
        this.screenIsViewOnlySignal.set(value);
    }

    get saveDataDisable() {
        return this.saveDataDisableSignal();
    }
    set saveDataDisable(value: boolean) {
        this.saveDataDisableSignal.set(value);
    }

    get createNewDisable() {
        return this.createNewDisableSignal();
    }
    set createNewDisable(value: boolean) {
        this.createNewDisableSignal.set(value);
    }

    get deleteDisable() {
        return this.deleteDisableSignal();
    }
    set deleteDisable(value: boolean) {
        this.deleteDisableSignal.set(value);
    }

    constructor() {
        super();
        this.clear();
    }
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }
    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }
    getOriginalGridData() {
        return this.originalGridData;
    }
    getCurrentMDCategoryCodeGridResults() {
        return this.currentMDCategoryCodeGridResults;
    }
    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: GCategory[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentMDCategoryCodeGridResults(currentMDCategoryCodeGridResults: GCategory[]) {
        this.currentMDCategoryCodeGridResults = currentMDCategoryCodeGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GCategory) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    clearQueryData() {
        this.queryDataSignal.set({
            active: true,
            countryName: null,
            mdCategoryCode: null,
            usingChildren: false,
            category: null,
            categoryDesc: null,
            appliesToCa: undefined,
            appliesToApq: undefined,
            appliesToFme: undefined,
            appliesToRsk: undefined,
            appliesToCm: undefined,
            appliesToSfe: undefined
        });
    }

    clear() {
        this.memoMap = new Map();
        this.activeSignal.set(true);
        this.clearQueryData();
        this.originalGridDataSignal.set([]);
        this.currentMDCategoryCodeGridResultsSignal.set([]);
        this.currentSelectedRecordSignal.set(null);
        this.currentRecordIndexSignal.set(0);
        this.isNewSignal.set(false);
        this.screenIsViewOnlySignal.set(false);
        this.saveDataDisableSignal.set(true);
        this.createNewDisableSignal.set(false);
        this.deleteDisableSignal.set(true);
        this.booleanFields = this.getBooleanFields();
    }

    getBooleanFields() {
        return [
            "appliesToCa",
            "appliesToApq",
            "appliesToFme",
            "appliesToRsk",
            "appliesToCm",
            "appliesToSfe"];
    }
}
interface Query {
    active?: boolean, 
    countryName?: string, 
    mdCategoryCode?: string, 
    usingChildren?: boolean, 
    category?: string, 
    categoryDesc?: string,
    appliesToCa?: any,
    appliesToApq?: any,
    appliesToFme?: any,
    appliesToRsk?: any,
    appliesToCm?: any,
    appliesToSfe?: any
}
