// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TempEmptyModel } from '../../../common/dataservice/domain/tempEmptyModel.model';
import { DomainEventTypes } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { SfeSpcDataEntryUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sfeSpcDataEntryUpdateRequestDTO.model';
import { PaginatedGridDomain } from "../../tipBasicComponents/grid/paginatedGrid.domain";
import CustomStore from 'devextreme/data/custom_store';
import { DomainInterface } from 'src/sm_client/app/interfaces/domain.interface';

export type DataSegmentDomainEventTypes = DomainEventTypes
        | 'CANCEL_DATA'
        | 'CREATE_SEGMENT'
        | 'DELETE_OR_REACTIVATE_SEGMENT'
        | 'LANGUAGE_READY'
        | 'SAVE_DATA'
        | 'SEGMENT_RECORD_CHANGED'
        | 'UPDATE_LANG';
type modifiedType = "appliesToAM" | "appliesToAPQ" | "appliesToCA"
        | "appliesToCH" | "appliesToCM" | "appliesToDM" | "appliesToFME"
        | "appliesToFleetManagement"
        | "appliesToGT" | "appliesToIP" | "appliesToNC" | "appliesToOperation"
        | "appliesToRI" | "appliesToRSK" | "appliesToSN" | "appliesToSR";
export interface CustomElementDTOExtendedType extends Omit<CustomElementDTO, modifiedType>{
    //* modified properties
    appliesToAM?: string | boolean;
    appliesToAPQ?: string | boolean;
    appliesToCA?: string | boolean;
    appliesToCH?: string | boolean;
    appliesToCM?: string | boolean;
    appliesToDM?: string | boolean;
    appliesToFleetManagement?: string | boolean;
    appliesToFME?: string | boolean;
    appliesToGT?: string | boolean;
    appliesToIP?: string | boolean;
    appliesToNC?: string | boolean;
    appliesToOperation?: string | boolean;
    appliesToRI?: string | boolean;
    appliesToRSK?: string | boolean;
    appliesToSN?: string | boolean;
    appliesToSR?: string | boolean;
}
export interface SfeSpcDataEntryUpdateRequestDTOExtendedType extends Omit<SfeSpcDataEntryUpdateRequestDTO, modifiedType>{
    //* modified properties
    appliesToAM?: string | boolean;
    appliesToAPQ?: string | boolean;
    appliesToCA?: string | boolean;
    appliesToCH?: string | boolean;
    appliesToCM?: string | boolean;
    appliesToDM?: string | boolean;
    appliesToFleetManagement?: string | boolean;
    appliesToFME?: string | boolean;
    appliesToGT?: string | boolean;
    appliesToIP?: string | boolean;
    appliesToNC?: string | boolean;
    appliesToOperation?: string | boolean;
    appliesToRI?: string | boolean;
    appliesToRSK?: string | boolean;
    appliesToSN?: string | boolean;
    appliesToSR?: string | boolean;
    //* added properties
    assetInputType?: string;
    defaultSelectedOption?: any; //string
    dropDownOptions?: string;
    dropdownselection?: string;
    duration?: number;
    maxLimitTc?: number;
    maxlength?: number;
    minLimitTc?: number;
    numMaxValue?: any;
    numMinValue?: any;
    ovenAutoclaveNeeded?: any;
    radioGroupOptions?: string;
    receiverInterfaceField?: any;
    requireInventoryItems?: any;
    spcCritSn?: any;
}

@Injectable({
  providedIn: 'root',
})
export class DataSegmentDomain extends PaginatedGridDomain<CustomElementDTOExtendedType, DataSegmentDomainEventTypes> implements DomainInterface {
    accessType                  : string;
    active                      : boolean;
    businessUnit                : string;
    createNewDisable            : boolean;
    currentRecordIndex          : number;
    currentSelectedDataSegment  : CustomElementDTOExtendedType;
    currentSelectedRecord       : TempEmptyModel;
    customDataCalcGridData      : any[];
    dataSegmentGridData         : CustomElementDTOExtendedType[];
    dataGrid                    : GridComponent;
    dsListGridCustomStore       : CustomStore;
    deleteDisable               : boolean;
    disableNavigation           : boolean;
    disableReactivate           : boolean;
    elementType                 : string;
    gridSettings                : any;
    label                       : string;
    mapSource                   : any;
    memoMap                     : any;
    menuAccessKey               : string;
    newRecord                   : boolean;
    originalGridData            : CustomElementDTOExtendedType[]; //TempEmptyModel[];
    queryParams                 : any[];
    recordAssetGroupsGridData   : any[];
    recordEdited                : boolean;
    retrievalMethods            : any;
    saveDataDisable             : boolean;
    usingChildren               : boolean;
    viewOnly                    : boolean;
    private readonly ROW_KEY = 'guiElementsPk';

    constructor () {
        super();
        this.menuAccessKey = 'ACfrmAcTempEmpty330'; //* generated code
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.currentSelectedRecord = null;
        this.customDataCalcGridData = [];
        this.dataSegmentGridData = [];
        this.mapSource = [];
        this.memoMap = new Map();
        this.originalGridData = [];
        this.queryParams = [];
        this.retrievalMethods = [
            { "method": "Entry" },
            { "method": "Formula" },
            { "method": "Polling" },
            { "method": "Static" },
            { "method": "Text" }
        ];
        this.clearFlags();
        this.initGridStateInfo();
    }
    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.viewOnly = false;// true;
        this.clearQueryData();
    }
    clearQueryData(){
        this.active= true;
        this.usingChildren = false;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }
    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }
    setCurrentSelectedRecord(currentSelectedRecord: TempEmptyModel) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid = dataGrid;
    }
    getDataGrid() {
        return this.dataGrid;
    }

    getGridSetting() {
        return this.gridSettings;
    }
    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    getNewRecord(userData: any) {
        return {
            "whoModified": userData.loginId
        };
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord = newRecord;
    }
    isNewRecord() {
        return this.newRecord;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }
    setOriginalGridData(originalGridData: CustomElementDTO[]) {
        this.originalGridData = originalGridData;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly = viewOnly;
    }

    isViewOnly() {
        return this.viewOnly;
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited = recordEdited;
    }

    isRecordEdited() {
        return this.recordEdited;
    }

    initGridStateInfo() {
		this.resetGridStateInfo(this.ROW_KEY);
    }
}
