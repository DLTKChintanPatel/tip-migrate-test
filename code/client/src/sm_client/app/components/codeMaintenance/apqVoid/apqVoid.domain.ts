import { Injectable, signal } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
import { ApqVoidDTO } from 'src/sm_client/app/common/dataservice/dto/apqVoidDTO.model';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "../../../interfaces/domain.interface";
import { UserData } from 'src/sm_client/app/common/user/user';

export type ApqVoidDomainEventTypes = 'CREATE_DATA' |
    'APQ_VOID_CHANGED' |
    'CANCEL_DATA' |
    'SAVE_DATA' | 
    'DELETE_DATA';

@Injectable({
    providedIn: 'root',
})
export class ApqVoidDomain extends EventQueueService<ApqVoidDomainEventTypes, any> implements DomainInterface{
    // Signal-based properties
    readonly originalGridData = signal<ApqVoidDTO[]>([]);
    readonly currentGridResults = signal<ApqVoidDTO[]>([]);
    readonly currentSelectedRecord = signal<ApqVoidDTO | null>(null);
    readonly currentRecordIndex = signal<number>(-1);
    readonly saveDataDisable = signal<boolean>(true);
    readonly deleteDisable = signal<boolean>(true);
    readonly createNewDisable = signal<boolean>(true);
    readonly readOnly = signal<boolean>(false);
    readonly active = signal<boolean>(true);
    readonly recordEdited = signal<boolean>(false);
    readonly newRecord = signal<boolean>(false);

    // Non-signal properties (not frequently changed or accessed)
    booleanFields: string[];
    businessUnit: string;
    firstLoad: boolean;
    dataGrid: GridComponent;
    gridSettings: any;
    mapSource?: DataSource;
    usingChildren: boolean;

    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: UserData) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: UserData): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }

    getOriginalGridData() {
        return this.originalGridData();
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

    setOriginalGridData(originalGridData: ApqVoidDTO[]) {
        this.originalGridData.set(originalGridData);
    }

    setCurrentGridResults(currentGridResults: ApqVoidDTO[]) {
        this.currentGridResults.set(currentGridResults);
    }

    setCurrentSelectedRecord(currentSelectedRecord: ApqVoidDTO) {
        this.currentSelectedRecord.set(currentSelectedRecord);
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex.set(currentRecordIndex);
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    createRecord() {
        this.recordEdited.set(true);
        this.newRecord.set(true);
        this.saveDataDisable.set(false);
    }

    recordIsEdited() {
        this.recordEdited.set(true);
        this.saveDataDisable.set(false);
    }

    saveCancel() {
        this.recordEdited.set(false);
        this.newRecord.set(false);
        this.saveDataDisable.set(true);
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.originalGridData().slice(),
            "paginate": false
        });
    }

    clear() {
        this.originalGridData.set([]);
        this.currentGridResults.set([]);
        this.currentSelectedRecord.set(null);
        this.currentRecordIndex.set(-1);
    }
}
