import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GageRRAnalysisObjDTO } from "src/sm_client/app/common/dataservice/dto/gageRRAnalysisObjDTO.model";
import { GageRRDetailsRequestDTO } from "src/sm_client/app/common/dataservice/dto/gageRRDetailsRequestDTO.model";
import { GageRRDetailsResponseDTO } from "src/sm_client/app/common/dataservice/dto/gageRRDetailsResponseDTO.model";
import { GtRrDetailsResultsDTO } from "src/sm_client/app/common/dataservice/dto/gtRrDetailsResultsDTO.model";
import { DomainEventTypes, TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { CodeMaintenanceDomainInterface } from "src/sm_client/app/interfaces/codeMaintenanceDomain.interface";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";

export type GageRRAngularDomainEventTypes = DomainEventTypes | 'RECORD_CHANGED_OR_SAVED_OR_CANCELED';

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class GageRRAngularDomain extends EventQueueService<GageRRAngularDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GageRRAnalysisObjDTO, GageRRAngularDomainEventTypes>{
    businessUnit: string;
    customTabSettings: CustomTabInfoListSettings;
    tabInfoList: TabInfo[];
    readOnly: boolean;
    recordEdited: boolean;
    dataChanged: boolean;
    originalGridData: GageRRAnalysisObjDTO[];
    queryData: any; //$$ make sure
    buIndependent: boolean;
    menuAccessKey: string;
    currentGridResults: GageRRAnalysisObjDTO[];
    currentSelectedRecord: GageRRAnalysisObjDTO;
    originalRecord: GageRRAnalysisObjDTO; //$$ make sure
    currentRecordIndex: number;
    gridSettings: any;
    newRecord: boolean;
    dataGrid: GridComponent;
    viewOnly: boolean;
    details: GtRrDetailsResultsDTO[]; //$$ make sure
    origDetails: GtRrDetailsResultsDTO[]; //$$ make sure
    recordCreationInProcess: boolean;
    
    constructor() {
        super();
        this.customTabSettings = this.getTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList('app.gagerrangular', this.customTabSettings);
        let additionalTab = {
            "name":   "GageRRAnalysis",
            "url":    "app.gagerrangular.gagerranalysisangular.gagerrappraiserangular",
            "title":  "ANALYSIS"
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
        this.recordEdited = false;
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
            usingChildren : false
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
    setRecordEdited(recordEdited: boolean): void {
        this.recordEdited = recordEdited;
    }
    isRecordEdited(): boolean {
        return this.recordEdited;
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
                title:'QUERY',
                url:'query',
                name:'query',
            },
            {
                title:'LIST',
                url:'list',
                name:'list',
            },
        ]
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
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
    }
}