
import { GridComponent } from '../components/tipBasicComponents/grid/grid.component';
import { TabInfo } from '../components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { Observable } from 'rxjs';
import { AppEvent } from '../appEvent/event.class';
import { WritableSignal } from '@angular/core';

export interface CodeMaintenanceDomainInterface<T, R> {
    originalGridData: T[]; // Remove once signal migration is completed across all Code Maintenance screens.
    originalGridDataSignal?: WritableSignal<T[]>; // Recommended: rename to originalGridData once migration is complete
    queryData: any; // Remove once signal migration is completed across all Code Maintenance screens.
    queryDataSignal?: WritableSignal<any>; // Recommended: rename to queryData once migration is complete
    // TODO: Uncomment once signal migration is completed across all Code Maintenance screens.
    // currentSelectedRecord: WritableSignal<T>;
    // currentRecordIndex: WritableSignal<number>;
    // currentGridResults: WritableSignal<T[]>;
    // recordEdited: WritableSignal<boolean>;
    // viewOnly: WritableSignal<boolean>;
    // newRecord: WritableSignal<boolean>;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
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