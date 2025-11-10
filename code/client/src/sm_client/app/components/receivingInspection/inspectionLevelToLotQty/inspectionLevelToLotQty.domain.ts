import { Injectable } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GSampleLevelsDTO } from "src/sm_client/app/common/dataservice/domain/gSampleLevelsDTO.model";
import { GSampleLettersDTO } from "src/sm_client/app/common/dataservice/dto/gSampleLettersDTO.model";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { DomainInterface } from "../../../interfaces/domain.interface";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
export type InspectionLevelToLotQtyDomainEventTypes = 'INSPECTION_LEVEL_RECORD_CHANGED' | 'UPDATED_INSPECTION_LEVEL_LIST';

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class InspectionLevelToLotQtyDomain extends EventQueueService<InspectionLevelToLotQtyDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    tabInfoList: TabInfo[];
    recordEdited: boolean;
    currentRecordIndex: number;
    inspectionLevelGridResults: any;
    saveDataDisable: boolean;
    currentSelectedRecord: GSampleLevelsDTO;
    inspectionLevelGridData: GSampleLevelsDTO[];
    accessType: string;
    isScreenReadOnly: boolean;
    mapSource: any;
    currentSelectedRecordOriginalData: GSampleLevelsDTO;
    firstLoad: boolean;
    inspectionLevelLotQtyRelGridData: GSampleLettersDTO[];
    relationDataEdited: boolean;
    currentLotQtyRelIndex: number;
    newRecord: boolean;
    inspectionLevelGridOriginalData: any;
    
    constructor() {
        super();
        this.clear();
        this.initializeData();
        this.tabInfoList = this.getTabSettings();
        this.currentSelectedRecord = {};
    }

    getTabSettings(): CustomTabInfoListSettings {
        return [
            {
                title: 'INSPECTION_LEVEL_LIST',
                url: '/app/riinspectionleveltolotqty/inspectionlevellist',
                name: 'inspectionLevelList'
            },
            {
                title: 'LOT_QUANTITY_RELATION',
                url: '/app/riinspectionleveltolotqty/inspectionlevellotqtyrel',
                name: 'inspectionLevelLotQtyRel'
            }]
    }

    firstRecord() { 
        this.currentRecordIndex = 0;
        this.setRecord(this.inspectionLevelGridResults[this.currentRecordIndex]);
    }

    prevRecord() {
        this.currentRecordIndex--;
        this.setRecord(this.inspectionLevelGridResults[this.currentRecordIndex]);
    }

    nextRecord() {
        this.currentRecordIndex++;
        this.setRecord(this.inspectionLevelGridResults[this.currentRecordIndex]);
    }

    lastRecord() {
        this.currentRecordIndex = this.inspectionLevelGridResults.length - 1;
        this.setRecord(this.inspectionLevelGridResults[this.currentRecordIndex]);
    }

    allowNext() {
        return ( this.inspectionLevelGridResults && this.inspectionLevelGridResults.length > 1 && this.saveDataDisable && this.currentRecordIndex < ( this.inspectionLevelGridResults.length - 1 ) ) ? true : false;
    }

    allowPrev() {
        return ( this.inspectionLevelGridResults && this.inspectionLevelGridResults.length > 1 && this.saveDataDisable && this.currentRecordIndex > 0 ) ? true : false;
    }

    setRecord(record: GSampleLevelsDTO) {
        this.currentSelectedRecord = record || {};
        this.dispatchEvent('INSPECTION_LEVEL_RECORD_CHANGED');
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear() {
        
    }

    initializeData() {
        AP.set(this, {});
        this.currentSelectedRecord = {};
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        // this.savedIsScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.inspectionLevelGridOriginalData = [];
        this.inspectionLevelGridData = [];
        // this.inspectionLevelGridResults = [];
        // this.inspectionLevelFilterValue = "";
        // this.savedCurrentRecordIndex = 0;
        // this.savedCurrentSelectedRecord = {};
        // this.savedinspectionLevelGridOriginalData = [];
        // this.savedinspectionLevelGridData = [];
        // this.savedinspectionLevelGridResults = [];
        // this.savedinspectionLevelFilterValue = "";
        // this.showHistory = false;
        // this.memoTextEdited = false;
        this.mapSource = {};
    }

    //Unused method from the JS code.
    updateInspectionLevelGridData() { 
        if(this.currentSelectedRecordOriginalData.typeRev > 1) {
            if(this.inspectionLevelGridOriginalData && this.inspectionLevelGridOriginalData.length > 0) {
                let rowIndex = this.inspectionLevelGridOriginalData.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if(rowIndex != -1) {
                    this.inspectionLevelGridOriginalData[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
            if(this.inspectionLevelGridData && this.inspectionLevelGridData.length > 0) {
                let rowIndex = this.inspectionLevelGridData.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if(rowIndex != -1) {
                    this.inspectionLevelGridData[rowIndex] = this.currentSelectedRecordOriginalData;
                    this.createMapSource();
                }
            }
            if(this.inspectionLevelGridResults && this.inspectionLevelGridResults.length > 0) {
                let rowIndex = this.inspectionLevelGridResults.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if(rowIndex != -1) {
                    this.inspectionLevelGridResults[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.inspectionLevelGridOriginalData.push(this.currentSelectedRecordOriginalData);
            this.inspectionLevelGridData.push(this.currentSelectedRecordOriginalData);
            this.inspectionLevelGridResults.push(this.currentSelectedRecordOriginalData);
            this.createMapSource();
        }
    }

    createMapSource() {
        this.mapSource = new DataSource({
            store: this.inspectionLevelGridData.slice(),
            paginate: false
        });
    }
}