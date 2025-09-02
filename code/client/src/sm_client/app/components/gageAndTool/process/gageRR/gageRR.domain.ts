import { Injectable } from "@angular/core";
import * as lodash from 'lodash';
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GageRRAnalysisObjDTO } from "src/sm_client/app/common/dataservice/dto/gageRRAnalysisObjDTO.model";
import { GtRrDetailsResultsDTO } from "src/sm_client/app/common/dataservice/dto/gtRrDetailsResultsDTO.model";
import { DomainEventTypes, TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { CodeMaintenanceDomainInterface } from "src/sm_client/app/interfaces/codeMaintenanceDomain.interface";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type GageRRDomainEventTypes = DomainEventTypes | 'RECORD_CHANGED_OR_SAVED_OR_CANCELED';

const AP = new WeakMap();

@Injectable({
    providedIn: 'root'
})
export class GageRRDomain extends EventQueueService<GageRRDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GageRRAnalysisObjDTO, GageRRDomainEventTypes>{
    businessUnit: string,
    customTabSettings: CustomTabInfoListSettings,
    tabInfoList: TabInfo[],
    dataChanged: boolean,
    originalGridData: GageRRAnalysisObjDTO[],
    queryData: any; //$$ make sure;
    userData: any,
    buIndependent: boolean,
    menuAccessKey: string,
    currentGridResults: GageRRAnalysisObjDTO[],
    currentSelectedRecord: GageRRAnalysisObjDTO,
    originalRecord: GageRRAnalysisObjDTO; //$$ make sure;
    currentRecordIndex: number,
    gridSettings: any,
    newRecord: boolean,
    dataGrid: GridComponent,
    viewOnly: boolean,
    details: GtRrDetailsResultsDTO[]; //$$ make sure;
    origDetails: GtRrDetailsResultsDTO[]; //$$ make sure;
    recordCreationInProcess: boolean;
    
    constructor() {
        super();
        this.customTabSettings = this.getTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList('app.gagerr', this.customTabSettings);
        let additionalTab = {
            "name": "GageRRAnalysis",
            "url": "app.gagerr.gagerranalysis.gagerrappraiser",
            "title": "ANALYSIS"
        };
        this.tabInfoList.push(additionalTab);
        this.details = [];
        this.origDetails = [];
        this.clear();
    }
  
    getOriginalGridData(): GageRRAnalysisObjDTO[] {
        return this.originalGridData;
    }
    getCurrentGridResults(): GageRRAnalysisObjDTO[] {
        return this.currentGridResults;
    }
    getCurrentSelectedRecord(): GageRRAnalysisObjDTO {
        return this.currentSelectedRecord;
    }
    getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }
    getGridSetting() {
        return this.gridSettings;
    }
    setOriginalGridData(originalGridData: GageRRAnalysisObjDTO[]): void {
        this.originalGridData = originalGridData;
    }
    setCurrentGridResults(currentGridResults: GageRRAnalysisObjDTO[]): void {
        this.currentGridResults = currentGridResults;
    }
    setCurrentSelectedRecord(currentSelectedRecord: GageRRAnalysisObjDTO): void {
        this.originalRecord = currentSelectedRecord ? lodash.cloneDeep(currentSelectedRecord) : {};
        this.currentSelectedRecord = currentSelectedRecord;
    }
    setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
    }
    setGridSetting(gridSettings: any): void {
        this.gridSettings = gridSettings;
    }
    isBuIndependent(): boolean {
        return this.buIndependent;
    }
    getMenuAccessKey(): string {
        return this.menuAccessKey;
    }
    clearFlags(): void {
        this.dataChanged = false;
        this.newRecord = false;
    }
    getNewRecord(userData: any): Object {
        return {
            "whoModified": userData.loginId
        };
    }
    clearQueryData(): void {
        this.queryData = {
            active: true,
            usingChildren !: false;
        };
        this.userData = {
            active: true,
            usingChildren !: false;
        };
    }
    setDataGrid(dataGrid: GridComponent): void {
        this.dataGrid = dataGrid;
    }
    getDataGrid(): GridComponent {
        return this.dataGrid;
    }
    setViewOnly(viewOnly: boolean): void {
        this.viewOnly = viewOnly;
    }
    isViewOnly(): boolean {
        return this.viewOnly;
    }
    setRecordEdited(dataChanged: boolean): void {
        this.dataChanged = dataChanged;
    }
    isRecordEdited(): boolean {
        return this.dataChanged;
    }
    setNewRecord(newRecord: boolean): void {
        this.newRecord = newRecord;
    }
    isNewRecord(): boolean {
        return this.newRecord;
    }

    getTabSettings() {
        return [
            {
                title: 'QUERY',
                url: 'query',
                name: 'query'
            },
            {
                title: 'LIST',
                url: 'list',
                name: 'list'
            }]
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear () {  
        this.queryData = {
            active: true,
            usingChildren: false
        };
        this.userData = {
            active: true,
            usingChildren: false
        };
        this.dataChanged = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0
        this.originalRecord = {};
    }

}