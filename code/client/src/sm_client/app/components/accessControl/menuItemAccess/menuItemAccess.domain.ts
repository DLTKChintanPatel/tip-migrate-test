// LINT_TAG F96003D2E154D88946A735C71E73AF792424C600A92FB1C6934B3A7A07198DAD
// TODO: Fix hlog import - import $log from "hlog";

import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { AcSecurityGroupDTO } from 'src/sm_client/app/common/dataservice/dto/acSecurityGroupDTO.model';
import * as lodash from 'lodash';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { MenuItemAccess } from './menuItemAccess.component';
import { MenuGtAccessListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/menuGtAccessListResponseDTO.model';
import { MenuGtAccessDTO } from 'src/sm_client/app/common/dataservice/dto/menuGtAccessDTO.model';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type MenuItemAccessDomainEventTypes = "MODULE_TYPE_CHANGED" 
    | "SEC_GROUP_CHANGED" 
    | "SECURITY_GROUP_RECORD_CHANGED"
    | "DOWNLOAD_REPORT_CLICKED";

@Injectable({
  providedIn: 'root',
})
export class MenuItemAccessDomain extends EventQueueService<MenuItemAccessDomainEventTypes, any> implements DomainInterface {
    buIndependent: boolean;
    currentRecordIndex: number;
    currentSelectedSecurityGroupRecord: AcSecurityGroupDTO;
    originalSecurityGroupRecord: AcSecurityGroupDTO;
    currentSecurityGroupGridResults: AcSecurityGroupDTO[];
    securityGroupGridData: AcSecurityGroupDTO[];
    securityGroupGridDataSource: TipGridDataSource<AcSecurityGroupDTO>; 
    gridSettings: any;
    saveDataDisable: boolean;
    isDataModified: boolean;
    deleteDisable: boolean;
    createNewDisable: boolean;
    isCopyHeaderDisable: boolean;
    reactivateDisable: boolean;
    auditTrailDisable: boolean;
    isCreatingNewSpecificInstruction: boolean;
    moduleList: string[];
    currentSelectedModule: string;
    accessTypeChanged: boolean;
    businessUnit: string;
    securityGroupListGenericName: boolean;
    isCreatingNewSecurityGroup: boolean;
    dataGrid: GridComponent;
    viewOnlyUser: boolean;
    firstLoad: boolean;
    
    gtTool: MenuItemAccessGtToolType;
    
    constructor () {
        super();
        this.buIndependent = false;
        this.initializeDomain();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    initializeDomain() {
        this.securityGroupGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedSecurityGroupRecord = {};
        this.currentSecurityGroupGridResults = null;
        this.saveDataDisable = true;
        this.isDataModified = false;
        this.deleteDisable = true;
        this.createNewDisable = true;
        this.isCopyHeaderDisable = true;
        this.reactivateDisable = true;
        this.auditTrailDisable = true;
        this.isCreatingNewSpecificInstruction = false;
        this.moduleList = [];
        this.currentSelectedModule = "";
        this.accessTypeChanged = false;
        this.firstLoad = true;
    }

    clear() {
        this.initializeDomain();
    }

    populateGtToolSetup () {
        this.gtTool = {
            hideTool: true,
            disabledbtn: {},
            menuGtAccessRecord: { 
                                gtype: '',
                                gtypeDesc: '',
                                stockRoom: '',
                                stockRoomDesc: '',
                                acGtsn: -1
                            },
            menuGtAccessList: [],
            currentRecordIndex: 0,
            init: this.initGtTool.bind(this),
            updateGTModuleState: this.updateGTModuleState.bind(this),
            reset: this.resetGtTool.bind(this)
        }
    }

    initGtTool(data: MenuGtAccessListResponseDTO, componentRef: MenuItemAccess) {
        this.gtTool.currentRecordIndex = 0;
        if (data.menuGtAccessList && data.menuGtAccessList.length > 0) {
            this.gtTool.menuGtAccessList = data.menuGtAccessList;
            this.gtTool.menuGtAccessRecord = this.gtTool.menuGtAccessList[0];
        } else {
            this.gtTool.menuGtAccessList = [];
            this.gtTool.menuGtAccessRecord = {};
        }
        this.gtTool.hideTool = false;
        this.updateGTModuleState(componentRef);

    }

    updateGTModuleState(componentRef: MenuItemAccess) {
        let totalRecord = this.gtTool.menuGtAccessList.length;
        this.gtTool.disabledbtn = {
            firstBtn: !(totalRecord > 0 && this.gtTool.currentRecordIndex > 0),
            prevBtn: !(totalRecord > 0 && this.gtTool.currentRecordIndex > 0),
            nextBtn: !(totalRecord > 0 && this.gtTool.currentRecordIndex < totalRecord - 1),
            lastBtn: !(totalRecord > 0 && this.gtTool.currentRecordIndex < totalRecord - 1)
        }
        if(!isNullOrEmpty(this.gtTool.menuGtAccessList) && !isNullOrUndefined(this.gtTool.menuGtAccessList)){
            this.gtTool.menuGtAccessRecord = this.gtTool.menuGtAccessList[this.gtTool.currentRecordIndex];
        }else{
            this.gtTool.menuGtAccessRecord = {
                gtype: '',
                gtypeDesc: '',
                stockRoom: '',
                stockRoomDesc: '',
                acGtsn: -1
            };
        }
        componentRef.broadCastModuleType();
    }

    resetGtTool() {
        this.gtTool.currentRecordIndex = -1;
        this.gtTool.menuGtAccessList = [];
        this.gtTool.menuGtAccessRecord = {
            gtype: '',
            gtypeDesc: '',
            stockRoom: '',
            stockRoomDesc: '',
            acGtsn: -1
        };
        this.gtTool.hideTool = true;
        this.gtTool.disabledbtn = {
            firstBtn: true,
            prevBtn: true,
            nextBtn: true,
            lastBtn: true
        };
    }

    refreshMapSource() {
        this.securityGroupGridDataSource.refreshMapSource();
    }

    getOriginalGridData() {
        return this.securityGroupGridData;
    }

    getCurrentGridResults() {
        return this.currentSecurityGroupGridResults;
    }

    getSelectedListRow() {
        return this.currentSelectedSecurityGroupRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: AcSecurityGroupDTO[]) {
        this.securityGroupGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: AcSecurityGroupDTO[]) {
        this.currentSecurityGroupGridResults = currentGridResults;
    }

    setSelectedListRow(currentSelectedRecord: AcSecurityGroupDTO) {
        this.originalSecurityGroupRecord = lodash.cloneDeep(currentSelectedRecord);
        this.currentSelectedSecurityGroupRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting: any) {
        this.gridSettings = gridSetting;
    }

}

export type MenuItemAccessGtToolType = {
    hideTool: boolean,
    disabledbtn: NavigationBtnType,
    menuGtAccessRecord: MenuGtAccessDTO,
    menuGtAccessList: MenuGtAccessDTO[],
    currentRecordIndex: number
    init: Function,
    updateGTModuleState: Function, 
    reset: Function
}

export type NavigationBtnType = {
    firstBtn?: boolean,
    prevBtn?: boolean,
    nextBtn?: boolean,
    lastBtn?: boolean
}
