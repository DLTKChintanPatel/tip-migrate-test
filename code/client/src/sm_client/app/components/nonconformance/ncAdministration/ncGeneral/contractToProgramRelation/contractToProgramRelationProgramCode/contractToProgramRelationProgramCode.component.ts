// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { ContractToProgramRelationProgramCodeService } from './contractToProgramRelationProgramCode.service';
import { ContractToProgramRelationDomain } from '../contractToProgramRelation.domain';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
//import BaseComponentController from "../../../../../baseComponent.controller";
import {GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX} from "../../../../../common/enums-angular";
import DataService from "../../../../../../common/dataservice/dataService";
import { dateToFrmtDate } from '../../../../../../utils/dateUtils'; 
import { ContractProgramRelDTO } from 'src/sm_client/app/common/dataservice/dto/contractProgramRelDTO.model';
import { ContractToProgramRelationCommonController } from '../contractToProgramRelationCommon.controller';
import lodash from 'lodash';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GProgramCode } from 'src/sm_client/app/common/dataservice/domain/gProgramCode.model';
import { ContractProgramRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/contractProgramRelSaveRequestDTO.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { ContractToProgramRelationService } from '../contractToProgramRelation.service';


interface ProgramCodeToSave extends GProgramCode {
    gcontractProgramRelPk?: number
};

@Component({
    selector: 'contract-to-program-relation-program-code',
    templateUrl: './contractToProgramRelationProgramCode.html'
})
export class ContractToProgramRelationProgramCode extends ContractToProgramRelationCommonController implements OnInit, OnDestroy {
    contractToProgramRelationProgramCodeService: ContractToProgramRelationProgramCodeService;
    dataService: DataService;
    domain: ContractToProgramRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newContractToProgramRelationRecord: ContractProgramRelDTO;
    record: ContractProgramRelDTO;
    vari: any[];
    readOnly: boolean;
    relationDataEdited: boolean = false;
    disableDeleteButton: boolean = false;
    selectedRelation: ContractProgramRelDTO = null;
    relationNewRecord: boolean = false;
    contractToProgramRelationGridData: (ContractProgramRelDTO) [] = [];
    multiSelectProgramFindForm: boolean = false;
    contractToProgramRelGridContainer: string;
    contractToProgramRelGridGenericName: string;
    contractToProgramRelGridHelper: GridHelper;
    contractToProgramRelGridConfig: TipGridConfig<ContractProgramRelDTO>;
    selectedRelationCopy: ContractProgramRelDTO;
    originalContractToProgramRelationGridData: (ContractProgramRelDTO) [] = [];
    oldRecord: ContractProgramRelDTO = {};
    selectedRelationIndex: number;
    locationGridkey: ContractProgramRelDTO = null;

    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(ProgramFindFormComponent) programFindFormComponent: ProgramFindFormComponent;
    

    constructor(contractToProgramRelationProgramCodeService: ContractToProgramRelationProgramCodeService, dataService: DataService,
        contractToProgramRelationDomain: ContractToProgramRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService, contractToProgramRelationService: ContractToProgramRelationService) {
        super("contractToProgramRelationProgramCode", contractToProgramRelationService, dataService, messageDialogBoxService, uiRouter, contractToProgramRelationDomain, tipSharedService);

        this.contractToProgramRelationProgramCodeService = contractToProgramRelationProgramCodeService;
        this.domain = contractToProgramRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
        this.contractToProgramRelGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CONTRACT_TO_PROGRAM_RELATION_GRID_CONTAINER;
        this.contractToProgramRelGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CONTRACT_TO_PROGRAM_RELATION_GRID_GENERIC_NAME;        
        
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "CONTRACT_CHANGED", () => {
            this.refreshContractToLocationRelGrid();
        });
    }

    ngAfterViewInit() {
        this.contractToProgramRelGridHelper = new GridHelper(this.dataService, this.contractToProgramRelGridContainer, 
                this.contractToProgramRelGridGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }


    loadGridConfigAndData() {
        this.contractToProgramRelGridConfig = this.getListGridConfigs();
        this.loadContractToLocationData();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.contractToProgramRelGridContainer);
        gridConfig.columns = this.contractToProgramRelationProgramCodeService.getListGridColumns(this.vari[0]);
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
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.contractToProgramRelationGridData || this.contractToProgramRelationGridData.length == 0) {
                this.selectedRelation = null;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelation = dataGrid.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                dataGrid.selectRows([this.selectedRelation], false);
            }
            if ((this.selectedRelation && this.selectedRelation.businessUnit != this.userData.businessUnit) 
                || this.domain.isViewOnly() || !this.selectedRelation) {
                this.disableDeleteButton = true;
                e.component.columnOption("programCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("programCode", "allowEditing", true);
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.relationDataEdited == false) {
                    this.selectedRelation = e.data;
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly()) {
                    this.disableDeleteButton = true;
                    e.component.columnOption("programCode", "allowEditing", false);
                } else {
                    this.disableDeleteButton = false;
                    e.component.columnOption("programCode", "allowEditing", true);
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if (this.relationDataEdited == false) {
                this.selectedRelation = e.data;
            }
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly()) {
                this.disableDeleteButton = true;
                e.component.columnOption("programCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("programCode", "allowEditing", true);
            }

            if (this.relationDataEdited == false) {
                this.selectedRelationCopy = lodash.cloneDeep(e.data);
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (this.relationDataEdited == true && e.data != this.selectedRelation) {
                e.cancel = true;
            } else {
                this.selectedRelation = e.data;
                this.relationDataEdited = true;
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                this.oldRecord.gcontractProgramRelPk = e.data.gcontractProgramRelPk;
                this.originalContractToProgramRelationGridData = lodash.cloneDeep(this.contractToProgramRelationGridData);
            }
        };
        return gridConfig;
    }

    refreshContractToLocationRelGrid() {
        this.contractToProgramRelationGridData = this.domain.contractProgramData;
        if (this.contractToProgramRelationGridData && this.contractToProgramRelationGridData.length > 0) {
            this.selectedRelation = this.contractToProgramRelationGridData[0];
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
        this.relationDataEdited = false;
    }

    loadContractToLocationData() {
        this.fetchContractToProgramDataFromDb(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.contractToProgramRelationGridData = lodash.cloneDeep(this.domain.contractProgramData);
                this.selectedRelation = this.contractToProgramRelationGridData.length > 0 ? this.contractToProgramRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }


    addProgramCodeRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.multiSelectProgramFindForm = false;
        let params = {
            "origBusinessUnit":      this.userData.businessUnit,
            "businessUnit":          this.userData.businessUnit,
            "gcontractProgramRelPk": 0
        };
        this.contractToProgramRelationGridData.push(params);
        this.selectedRelation = params;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
    }

    deleteProgramCodeRelation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let params = {
            "gcontractProgramRelPk": this.selectedRelation.gcontractProgramRelPk,
            "contract":              this.domain.currentSelectedRecord.contract,
            "businessUnit":          this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":              this.domain.queryData.usingChildren,
        };
        this.contractToProgramRelationProgramCodeService.deleteContractToProgramCode(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.contractToProgramRelationGridData = lodash.get(data, 'contractProgramData', []);
                this.domain.contractProgramData = lodash.get(data, 'contractProgramData', []);
                this.selectedRelation = this.contractToProgramRelationGridData[0] ? this.contractToProgramRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    saveProgramDataRelation() {
        let data: ProgramCodeToSave[] = [];
        let param: ProgramCodeToSave = {
            "gcontractProgramRelPk": 0,
            "programCode":           this.selectedRelation.programCode ? this.selectedRelation.programCode.toUpperCase() : null,
            "businessUnit":          this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectProgramFindForm) {
            this.saveContractToProgramRel(data);
        }
    }


    saveContractToProgramRel(recordsToSave: ProgramCodeToSave[]) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        let requestParams = this.prepareSaveRequestParams(recordsToSave);
        let params: ContractProgramRelSaveRequestDTO = requestParams.params;
        let exists = requestParams.exists;

        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.queryData.usingChildren;
            this.contractToProgramRelationProgramCodeService.saveContractToProgramCode(params).subscribe(data => {
                if (data.message) {
                    if (data.message == "ENTER_VALID_PROGRAM_CODE") {
                        this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_LOCATION_CODE, MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gcontractProgramRelPk != 0) {
                            this.loadContractToLocationData();
                        }
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    }
                    if (!this.multiSelectProgramFindForm) {
                        this.setParamOnError();
                    }
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.multiSelectProgramFindForm = false;
                    this.contractToProgramRelationGridData = lodash.get(data, 'contractProgramData', []);
                    this.selectedRelation = this.contractToProgramRelationGridData[0] ? this.contractToProgramRelationGridData[0] : {};
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    
    isNewLocationCodeAlreadyExists(newProgramCode: string) {
        let exists = false;
        for (let j = 0; j < this.contractToProgramRelationGridData.length; j++) {
            exists = this.multiSelectProgramFindForm ? this.contractToProgramRelationGridData[j].programCode == newProgramCode 
                : this.originalContractToProgramRelationGridData[j].programCode == newProgramCode;
            if (exists) {
                break;
            }
        }
        return exists;
    }

    prepareSaveRequestParams(recordsToSave: ProgramCodeToSave[]) {
        let params: ContractProgramRelSaveRequestDTO = {
            "gContractProgramRel": [],
            "contract": undefined,
            "oldRecordKey": undefined,
            "businessUnit": undefined,
            "queryLbu": false
        };

        let exists = false;
        for (let i = 0; i < recordsToSave.length; i++) {
            if (recordsToSave[i].programCode) {
                exists = this.isNewLocationCodeAlreadyExists(recordsToSave[i].programCode);
                if (!exists) {
                    let contractProgramRel = {
                        "gcontractProgramRelPk": 0,
                        "contract":               this.domain.currentSelectedRecord.contract,
                        "programCode":            recordsToSave[i].programCode,
                        "whoModified":            this.userData.loginId,
                        "dateModified":           this.getCurrentDate(),
                        "businessUnit":           this.userData.businessUnit,
                        "origBusinessUnit":       recordsToSave[i].businessUnit,
                    };
                    params.gContractProgramRel.push(contractProgramRel);
                    params.oldRecordKey = this.oldRecord.gcontractProgramRelPk ? this.oldRecord.gcontractProgramRelPk : 0;
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_CONTRACT_TO_PROGRAM_REL_EXIST"), MESSAGE_DIALOG_BOX.OK);
                    if (recordsToSave[i].gcontractProgramRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectProgramFindForm = false;
                    }
                }
                params.contract = lodash.get(this.domain, 'currentSelectedRecord.contract');
            } else {
                this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_PROGRAM_CODE, MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        return {
            "exists": exists,
            "params": params
        }
    }

    rowCancelChanges() {
        this.selectedRelationIndex = this.contractToProgramRelationGridData.indexOf(this.selectedRelation);
        if (this.relationNewRecord == true) {
            this.contractToProgramRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.contractToProgramRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.contractToProgramRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.selectedRelation = this.contractToProgramRelationGridData[this.selectedRelationIndex];
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = lodash.cloneDeep(this.selectedRelationCopy);
            this.contractToProgramRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    openProgramFindForm() {
        let findFormParams = {
            moduleType: "NC"
        };
        this.multiSelectProgramFindForm = true;
        this.programFindFormComponent.showFindForm(findFormParams, true);
    }

    openGridProgramFindForm(index) {
        this.locationGridkey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
        if (this.relationDataEdited && this.locationGridkey != this.selectedRelation) {
            return;
        }
        this.originalContractToProgramRelationGridData = lodash.cloneDeep(this.contractToProgramRelationGridData);
        this.oldRecord = this.locationGridkey;
        let findFormParams = {
            "moduleType": "NC"
        };

        this.multiSelectProgramFindForm = false;
        this.programFindFormComponent.showFindForm(findFormParams, false);
    }


    findFormOkClicked(data: ProgramFindFormEvent) {
        if (this.multiSelectProgramFindForm) {
            this.saveContractToProgramRel(data);
        } else {
            this.locationGridkey.programCode = data[0].programCode;
            this.locationGridkey.programDesc = data[0].programDesc;
            this.locationGridkey.whoModified = this.userData.loginId;
            this.locationGridkey.dateModified = this.getCurrentDate();
            this.locationGridkey.businessUnit = this.userData.businessUnit;
            this.locationGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
        }
    }

    onProgramCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.programCode = lodash.toUpper(e.value);
	}

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    getCurrentDate() {
        return dateToFrmtDate(new Date());
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    isCreateRelationDisabled() {
        return (!this.domain.currentSelectedRecord) || this.relationDataEdited == true || this.domain.isViewOnly() || 
            (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit && this.userData.businessUnit == this.userData.masterBusinessUnit);
    }

    isDeleteRelationDisabled() {
        return ((!this.domain.currentSelectedRecord) || this.relationDataEdited == true  || this.domain.isViewOnly() || this.disableDeleteButton);
    }

    isSaveRelationDisabled() {
        return this.relationDataEdited == false || this.domain.isViewOnly();
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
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
