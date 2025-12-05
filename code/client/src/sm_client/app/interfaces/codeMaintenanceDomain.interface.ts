
import { GridComponent } from '../components/tipBasicComponents/grid/grid.component';
import { TabInfo } from '../components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { Observable } from 'rxjs';
import { AppEvent } from '../appEvent/event.class';
import { WritableSignal } from '@angular/core';

export interface CodeMaintenanceDomainInterface<T, R> {
    originalGridData: T[];
    queryData: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    originalGridDataSignal?: WritableSignal<T[]>;
    queryDataSignal?: WritableSignal<any>;
    currentSelectedRecordSignal?: WritableSignal<T>;
    currentRecordIndexSignal?: WritableSignal<number>;
    currentGridResultsSignal?: WritableSignal<T[]>;
    recordEditedSignal?: WritableSignal<boolean>;
    viewOnlySignal?: WritableSignal<boolean>;
    newRecordSignal?: WritableSignal<boolean>;
    getOriginalGridData(): T[];
    getCurrentGridResults(): T[];
    getCurrentSelectedRecord(): T;
    getCurrentRecordIndex(): number;
    getGridSetting(): any;
    setOriginalGridData(originalGridData: T[]): void;
    setCurrentGridResults(currentGridResults: T[]): void;
    setCurrentSelectedRecord(currentSelectedRecord: T): void;
    setCurrentRecordIndex(currentRecordIndex: number): void;
    setGridSetting(gridSettings: any): void;
    isBuIndependent(): boolean;
    getMenuAccessKey(): string;
    getTabInfoList(): TabInfo[];
    clearFlags(): void;
    getNewRecord(userData: any): Object;
    clearQueryData(): void;
    setDataGrid(dataGrid: GridComponent): void;
    getDataGrid(): GridComponent;
    setViewOnly(viewOnly: boolean): void;
    isViewOnly(): boolean;
    setRecordEdited(recordEdited: boolean): void;
    isRecordEdited(): boolean;
    setNewRecord(newRecord: boolean): void;
    isNewRecord(): boolean;
    dispatchEvent(eventType: R, payload?: any): void;
    on(eventType: R): Observable<AppEvent<R,any>>;
}