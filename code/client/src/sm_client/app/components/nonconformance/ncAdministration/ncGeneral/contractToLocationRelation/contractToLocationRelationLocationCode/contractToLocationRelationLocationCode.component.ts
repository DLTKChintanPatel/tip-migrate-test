// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ContractToLocationRelationLocationCodeService } from './contractToLocationRelationLocationCode.service';
import { ContractToLocationRelationDomain } from '../contractToLocationRelation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { ContractToLocationRelationCommonController } from '../contractToLocationRelationCommon.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { MESSAGE_DIALOG_BOX, GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import * as lodash from 'lodash';
import { dateToFrmtDate } from '../../../../../../utils/dateUtils'; 
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ContractLocationRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/contractLocationRelSaveRequestDTO.model';
import { ContractLocationRelDTO } from 'src/sm_client/app/common/dataservice/dto/contractLocationRelDTO.model';
import { ContractLocationRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/contractLocationRelDeleteRequestDTO.model';
import { GLocationCodes } from 'src/sm_client/app/common/dataservice/domain/gLocationCodes.model';
import { ContractToLocationRelationService } from '../contractToLocationRelation.service';

interface LocationCodeToSave extends GLocationCodes {
    gcontractLocationRelPk?: number
};

@Component({
    selector: 'contract-to-location-relation-location-code',
    templateUrl: './contractToLocationRelationLocationCode.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        LocationFindFormComponent
    ]  
})
export class ContractToLocationRelationLocationCode extends ContractToLocationRelationCommonController implements OnInit, OnDestroy {
    contractToLocationRelationLocationCodeService: ContractToLocationRelationLocationCodeService;
    angularDataService: AngularDataService;
    domain: ContractToLocationRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    multiSelectLocationFindForm: boolean;
    relationDataEdited: boolean;
    contractToLocCodeRelGridContainer: string;
    contractToLocCodeRelGridGenericName: string;
    contractToLocCodeRelGridConfig: TipGridConfig<ContractLocationRelDTO>;
    contractToLocCodeRelGridHelper: GridHelper;
    selectedRelation: ContractLocationRelDTO;
    selectedRelationCopy: ContractLocationRelDTO;
    contractToLocationRelationGridData: ContractLocationRelDTO[];
    originalContractToLocRelGridData: ContractLocationRelDTO[];
    oldRecord: ContractLocationRelDTO;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    selectedRelationIndex: number;
    locationGridkey: ContractLocationRelDTO;

    @ViewChild(LocationFindFormComponent) locationFindFormComponent : LocationFindFormComponent;
    @ViewChild("contractToLocCodeGrid") dataGrid: GridComponent;
    selectedRelationOriginalData: ContractLocationRelDTO;

    constructor(contractToLocationRelationLocationCodeService: ContractToLocationRelationLocationCodeService, angularDataService: AngularDataService,
        contractToLocationRelationDomain: ContractToLocationRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, contractToLocationRelationService: ContractToLocationRelationService) {
        super("contractToLocationRelationLocationCode", contractToLocationRelationService, angularDataService, messageDialogBoxService, 
            navigationService, contractToLocationRelationDomain, tipSharedService);

        this.contractToLocationRelationLocationCodeService = contractToLocationRelationLocationCodeService;
        this.domain = contractToLocationRelationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.multiSelectLocationFindForm = false;
        this.relationDataEdited = false;
        this.contractToLocationRelationGridData = [];
        this.originalContractToLocRelGridData = [];
        this.oldRecord = {};
        
        this.contractToLocCodeRelGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CONTRACT_TO_LOCATION_CODE_RELATION_GRID_CONTAINER;
        this.contractToLocCodeRelGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CONTRACT_TO_LOCATION_CODE_RELATION_GRID_GENERIC_NAME;        
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.selectedRelation = null;
        this.locationGridkey = null;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "CONTRACT_CHANGED", () => {
            this.refreshContractToLocationRelGrid();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.contractToLocCodeRelGridHelper = new GridHelper(this.angularDataService, this.contractToLocCodeRelGridContainer, 
                this.contractToLocCodeRelGridGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    loadGridConfigAndData () {
        this.contractToLocCodeRelGridConfig = this.getListGridConfigs();
        this.loadContractToLocationData();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.contractToLocCodeRelGridContainer);
        gridConfig.columns = this.contractToLocationRelationLocationCodeService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.contractToLocationRelationGridData || this.contractToLocationRelationGridData.length == 0) {
                this.selectedRelation = null;
                this.disableDeleteButton = true;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelation = dataGrid.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                dataGrid.selectRows([this.selectedRelation], false);
            }
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (lodash.size(e.selectedRowsData)) {
                if (!this.relationDataEdited) {
                    this.selectedRelationIndex = this.contractToLocationRelationGridData.indexOf(e.selectedRowsData[0]);
                    this.selectedRelation = this.contractToLocationRelationGridData[this.selectedRelationIndex];
                    this.selectedRelationCopy = lodash.cloneDeep(this.selectedRelation);
                } else {
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                if (this.domain.isViewOnly() || (e.selectedRowsData[0].businessUnit != this.userData.businessUnit)) {
                    this.disableDeleteButton = true;
                    e.component.columnOption("locateCode", "allowEditing", false);
                } else {
                    this.disableDeleteButton = false;
                    e.component.columnOption("locateCode", "allowEditing", true);
                    e.component.columnOption("locateCode", "cssClass", '');
                }
            } else {
                this.disableDeleteButton = true;
                e.component.columnOption("locateCode", "allowEditing", false);
            }
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.relationDataEdited == false) {
                    this.selectedRelation = e.data;
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly()) {
                    this.disableDeleteButton = true;
                    e.component.columnOption("locateCode", "allowEditing", false);
                } else {
                    this.disableDeleteButton = false;
                    e.component.columnOption("locateCode", "allowEditing", true);
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if (this.relationDataEdited == false) {
                this.selectedRelation = e.data;
                this.selectedRelationCopy = lodash.cloneDeep(e.data);
            }
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly()) {
                this.disableDeleteButton = true;
                e.component.columnOption("locateCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("locateCode", "allowEditing", true);
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.relationDataEdited == true && e.data != this.selectedRelation) {
                e.cancel = true;
            } else {
                this.selectedRelation = e.data;
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                this.oldRecord.gcontractLocationRelPk = e.data.gcontractLocationRelPk;
                this.originalContractToLocRelGridData = lodash.cloneDeep(this.contractToLocationRelationGridData);
            }
        };
        
        gridConfig.stateStoring = this.contractToLocCodeRelGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.contractToLocCodeRelGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    addLocationCodeRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit":       this.userData.businessUnit,
            "businessUnit":           this.userData.businessUnit,
            "gcontractLocationRelPk": 0
        };
        this.contractToLocationRelationGridData.push(params);
        this.selectedRelation = params;
        this.selectedRelationIndex = this.contractToLocationRelationGridData.length - 1;
        this.dataGrid.getGridInstance().selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteLocationCodeRelation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let params: ContractLocationRelDeleteRequestDTO = {
            "gcontractLocationRelPk": this.selectedRelation.gcontractLocationRelPk,
            "contract":               this.domain.currentSelectedRecord.contract,
            "businessUnit":           this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":               this.domain.userData.usingChildren
        };
        this.contractToLocationRelationLocationCodeService.deleteContractToLocationCode(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.contractToLocationRelationGridData = lodash.get(data, 'contractLocationData', []);
                this.domain.contractLocationData = lodash.get(data, 'contractLocationData', []);
                this.selectedRelation = this.contractToLocationRelationGridData[0] ? this.contractToLocationRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    saveLocationDataRelation() {
        let data: LocationCodeToSave[] = [];
        let param: LocationCodeToSave = {
            "gcontractLocationRelPk": this.selectedRelation.gcontractLocationRelPk,
            "locateCode":             this.selectedRelation.locateCode ? lodash.toUpper(this.selectedRelation.locateCode) : null,
            "businessUnit":           this.selectedRelation.origBusinessUnit
        };
        data.push(param);
        if (!this.multiSelectLocationFindForm) {
            this.saveContractToLocationRel(data);
        }
    }

    rowCancelChanges() {
        this.selectedRelationIndex = this.contractToLocationRelationGridData.indexOf(this.selectedRelation);
        if (this.relationNewRecord == true) {
            this.contractToLocationRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.contractToLocationRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.contractToLocationRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.selectedRelation = this.contractToLocationRelationGridData[this.selectedRelationIndex];
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = lodash.cloneDeep(this.selectedRelationCopy);
            this.contractToLocationRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    openGridLocationFindForm(index) {
        this.locationGridkey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
        if (this.relationDataEdited && this.locationGridkey != this.selectedRelation) {
            return;
        }
        this.originalContractToLocRelGridData = lodash.cloneDeep(this.contractToLocationRelationGridData);
        this.oldRecord = this.locationGridkey;
        let findFormParams = {
            "moduleType": "NC"
        };

        this.multiSelectLocationFindForm = false;
        this.locationFindFormComponent.showFindForm(findFormParams, false);
    }

    isNewLocationCodeAlreadyExists(newLocateCode: string) {
        let exists = false;
        for (let j = 0; j < this.contractToLocationRelationGridData.length; j++) {
            exists = this.multiSelectLocationFindForm ? this.contractToLocationRelationGridData[j].locateCode == newLocateCode 
                : this.originalContractToLocRelGridData[j].locateCode == newLocateCode;
            if (exists) {
                break;
            }
        }
        return exists;
    }

    prepareSaveRequestParams(recordsToSave: LocationCodeToSave[]) {
        let params: ContractLocationRelSaveRequestDTO = {
            "gContractLocationRel": [],
            "contract": undefined,
            "oldRecordKey": undefined,
            "businessUnit": undefined,
            "queryLbu": false
        };

        let exists = false;
        for (let i = 0; i < recordsToSave.length; i++) {
            if (recordsToSave[i].locateCode) {
                exists = this.isNewLocationCodeAlreadyExists(recordsToSave[i].locateCode);
                if (!exists) {
                    let contractLocationRel = {
                        "gcontractLocationRelPk": recordsToSave[i].gcontractLocationRelPk ? recordsToSave[i].gcontractLocationRelPk : 0,
                        "contract":               this.domain.currentSelectedRecord.contract,
                        "locateCode":             recordsToSave[i].locateCode,
                        "whoModified":            this.userData.loginId,
                        "dateModified":           this.getCurrentDate(),
                        "businessUnit":           this.userData.businessUnit,
                        "origBusinessUnit":       recordsToSave[i].businessUnit,
                    };
                    params.gContractLocationRel.push(contractLocationRel);
                    params.oldRecordKey = this.oldRecord.gcontractLocationRelPk ? this.oldRecord.gcontractLocationRelPk : 0;
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_CONTRACT_TO_LOCATION_REL_EXIST"), MESSAGE_DIALOG_BOX.OK);
                    this.multiSelectLocationFindForm = false;
                    break;
                }
                params.contract = lodash.get(this.domain, 'currentSelectedRecord.contract');
            } else {
                this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_LOCATION_CODE, MESSAGE_DIALOG_BOX.OK);
                exists = true;
            }
        }
        return {
            "exists": exists,
            "params": params
        }
    }

    saveContractToLocationRel(recordsToSave: LocationCodeToSave[]) {
        let requestParams = this.prepareSaveRequestParams(recordsToSave);
        let params: ContractLocationRelSaveRequestDTO = requestParams.params;
        let exists = requestParams.exists;

        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.userData.usingChildren;
            this.contractToLocationRelationLocationCodeService.saveContractToLocationCode(params).subscribe(data => {
                if (data.message) {
                    if (data.message == "ENTER_VALID_LOCATION_CODE") {
                        this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_LOCATION_CODE, MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gcontractLocationRelPk != 0) {
                            this.loadContractToLocationData();
                            this.clearFlags();
                        }
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.clearFlags();
                    this.contractToLocationRelationGridData = lodash.get(data, 'contractLocationData', []);
                    this.selectedRelation = this.contractToLocationRelationGridData[0] ? this.contractToLocationRelationGridData[0] : {};
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    clearFlags() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.multiSelectLocationFindForm = false;
    }

    getCurrentDate() {
        return dateToFrmtDate(new Date());
    }

    onLocationCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.locateCode = lodash.toUpper(e.value);
        this.relationDataEdited = true;
	}

    disabledCreateRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited || this.domain.isViewOnly()
            || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit && this.userData.businessUnit == this.userData.masterBusinessUnit);
    }

    disabledDeleteRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited  || this.domain.isViewOnly() 
            || this.disableDeleteButton || (this.selectedRelation && this.userData.businessUnit != this.selectedRelation.businessUnit);
    }

    disableSaveRelation() {
        return !this.relationDataEdited || this.domain.isViewOnly();
    }

    openLocationFindForm() {
        let findFormParams = {
            moduleType: "NC"
        };
        this.multiSelectLocationFindForm = true;
        this.locationFindFormComponent.showFindForm(findFormParams, true);
    }

    locationFindFormGridClickOK(data: LocationFindFormEvent) {
        if (this.multiSelectLocationFindForm) {
            this.saveContractToLocationRel(data);
        } else {
            this.locationGridkey.locateCode = data[0].locateCode;
            this.locationGridkey.locateCodeDesc = data[0].locateCodeDesc;
            this.locationGridkey.whoModified = this.userData.loginId;
            this.locationGridkey.dateModified = this.getCurrentDate();
            this.locationGridkey.businessUnit = this.userData.businessUnit;
            this.locationGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
        }
    }

    loadContractToLocationData() {
        this.fetchContractToLocationRelDataFromDb(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.contractToLocationRelationGridData = this.domain.contractLocationData;
                this.selectedRelation = this.contractToLocationRelationGridData[0] ? this.contractToLocationRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    refreshContractToLocationRelGrid() {
        this.contractToLocationRelationGridData = this.domain.contractLocationData;
        if (this.contractToLocationRelationGridData && this.contractToLocationRelationGridData.length > 0) {
            this.selectedRelation = this.contractToLocationRelationGridData[0];
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
        this.relationDataEdited = false;
    }
    
    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
