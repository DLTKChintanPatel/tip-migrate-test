import { Injectable, signal, WritableSignal } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { Correct } from 'src/sm_client/app/common/dataservice/domain/correct.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { CaType } from 'src/sm_client/app/common/dataservice/domain/caType.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CaEscalationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class CaEscalationDomain extends EventQueueService<CaEscalationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<Correct, CaEscalationDomainEventTypes> {
    // Signals for reactive properties
    private currentRecordIndexSignal = signal<number>(0);
    private currentGridResultsSignal = signal<Correct[]>([]);
    private recordEditedSignal = signal<boolean>(false);
    private currentSelectedRecordSignal = signal<Correct>({});
    originalGridDataSignal = signal<Correct[]>([]);
    private newRecordSignal = signal<boolean>(false);
    private businessUnitSignal = signal<string>('');
    private dataGridSignal = signal<GridComponent | null>(null);
    private gridSettingsSignal = signal<any>(null);
    private viewOnlySignal = signal<boolean>(false);
    caTypeList = signal<CaType[]>([]);
    allOpenStatusSelected = signal<boolean>(true);

    // Backward compatibility properties (delegates to signals)
    get originalGridData(): Correct[] {
        return this.originalGridDataSignal();
    }
    set originalGridData(value: Correct[]) {
        this.originalGridDataSignal.set(value);
    }

    // Regular property for queryData (no reactivity needed per interface)
    queryData: CaEscalationQueryData = {};

    // Non-signal properties
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    dateFields: string[];

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'CAfrmCaEscalation160';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("/app/caescalation", "RESULT");
        this.dateFields = ['nextEscDate', 'caFlwActionDue', 'caDateReq', 'caExtension', 'customerDueDate'];
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnitSignal.set(userData.businessUnit);
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnitSignal() || this.businessUnitSignal() !== userData.businessUnit);
    }

    clear () {
        this.queryData = {};

        this.recordEditedSignal.set(false);
        this.newRecordSignal.set(false);
        this.originalGridDataSignal.set([]);
        this.currentGridResultsSignal.set([]);
        this.allOpenStatusSelected.set(true);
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
        return this.gridSettingsSignal();
    }

    setOriginalGridData(originalGridData: Correct[]) {
        this.originalGridDataSignal.set(originalGridData);
    }

    setCurrentGridResults(currentGridResults: Correct[]) {
        this.currentGridResultsSignal.set(currentGridResults);
    }

    setCurrentSelectedRecord(currentSelectedRecord: Correct) {
        this.currentSelectedRecordSignal.set(currentSelectedRecord);
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndexSignal.set(currentRecordIndex);
    }

    setGridSetting(gridSetting) {
        this.gridSettingsSignal.set(gridSetting);
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    getNewRecord(userData: any): Object {
        return {
            businessUnit: userData.businessUnit,
        }
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    clearFlags() {
        this.recordEditedSignal.set(false);
        this.newRecordSignal.set(false);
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

    clearQueryData(){
        this.queryData = {};
        this.allOpenStatusSelected.set(false);
    }

}

interface CaEscalationQueryData {
    caType?: string[];
    canumber?: string;
    nextEscDate?: string;
    selectedStatus?: string[];
}
