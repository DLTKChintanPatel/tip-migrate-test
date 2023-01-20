// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { ProcedureToCommonRelationFormViewService } from './procedureToCommonRelationFormView.service';
import { ProcedureToCommonRelationDomain } from '../procedureToCommonRelation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX, GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import { GtCommToCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/GtCommToCritRequestDTO.model';
import { ProcedureToCommonRelationCommonController } from '../procedureToCommonRelationCommon.controller';
import { ProcedureToCommonRelationService } from '../procedureToCommonRelation.service';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GtCommToCritResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommToCritResponseDTO.model';
import lodash from 'lodash';
import { ValueChangedEvent } from 'devextreme/ui/filter_builder';
import { CommonCriteriaFindFormComponent } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { GtCommCrit } from 'src/sm_client/app/common/dataservice/domain/gtCommCrit.model';

@Component({
    selector: 'procedure-to-common-relation-form-view',
    templateUrl: './procedureToCommonRelationFormView.html'
})
export class ProcedureToCommonRelationFormView extends ProcedureToCommonRelationCommonController implements OnInit, OnDestroy {
    procedureToCommonRelationFormViewService: ProcedureToCommonRelationFormViewService;
    dataService: DataService;
    domain: ProcedureToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newProcedureToCommonRelationRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    procedureToCommonCodeRelGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    procedureToCommonCodeRelGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    procedureToCommCodeRelGridConfig: TipGridConfig<GtCommToCritResponseDTO>;
    procedureToCommCodeRelGridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    selectedRelationIndex: number;
    oldRecord: GtCommToCritResponseDTO;
    selectedRelation: GtCommToCritResponseDTO;
    selectedRelationCopy: GtCommToCritResponseDTO;
    procedureToCommonRelationGridData: GtCommToCritResponseDTO[];
    gridDataCopyBeforeInserting: GtCommToCritResponseDTO[];
    originalProcedureToCommonRelationGridData: GtCommToCritResponseDTO[];
    relationDataEdited: boolean;
    newRec: number;
    multiSelectCommonCritFindForm: boolean;
    commonCodeGridKey: GtCommToCritResponseDTO;
    


    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(CommonCriteriaFindFormComponent) commonCriteriaFindFormComponent : CommonCriteriaFindFormComponent;
    
    constructor(procedureToCommonRelationFormViewService: ProcedureToCommonRelationFormViewService, dataService: DataService,
        procedureToCommonRelationDomain: ProcedureToCommonRelationDomain,
        uiRouter: UIRouter, tipSharedService: TipSharedService, procedureToCommonRelationService: ProcedureToCommonRelationService) {
        //super("procedureToCommonRelationFormView", dataService, uiRouter, procedureToCommonRelationDomain, tipSharedService);
        super("procedureToCommonRelationFormView", procedureToCommonRelationService, dataService, uiRouter, procedureToCommonRelationDomain, tipSharedService);

        this.procedureToCommonRelationFormViewService = procedureToCommonRelationFormViewService;
        this.domain = procedureToCommonRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "FACTORY_CHANGED", () => {
            this.refreshProcedureToCommRelationGrid(); 
        });
        this.procedureToCommonCodeRelGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROCEDURE_TO_COMMON_REL_COMMON_RELATION_GRID_CONTAINER;
        this.procedureToCommonCodeRelGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROCEDURE_TO_COMMON_REL_COMMON_RELATION_GRID_GENERIC_NAME;        
        
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.procedureToCommCodeRelGridHelper = new GridHelper(this.dataService, this.procedureToCommonCodeRelGridContainer, 
                this.procedureToCommonCodeRelGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    refreshProcedureToCommRelationGrid() {
        if (this.domain.currentProcedureData && this.domain.currentProcedureData.length > 0) {
            this.selectedRelationIndex = 0;
            this.selectedRelation = this.domain.currentProcedureData[this.selectedRelationIndex];
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.selectRows([this.selectedRelation], false);
        }
        this.relationDataEdited = false;
    }

    loadGridConfigAndData () {
        this.procedureToCommCodeRelGridConfig = this.getListGridConfigs();
        this.getCommonRelationList();
    }


   getCommonRelationList() {
        let param = {
            "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        return this.dataService.getCommonRelationList(param).then(data => {
            $log.info("getCommonCriteria:", data);
            if (data.data.message) {
                let warningMessage = this.getVariMessage(data.data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
            //this.procedureToCommonRelationGridData = angular.copy(this.domain.selectedProgram);
                this.procedureToCommonRelationGridData = data.data.gtCommToCritList;
                this.selectedRelation = this.procedureToCommonRelationGridData[0] ? this.procedureToCommonRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            //this.domain.programCodeList[this.selectedProgramIndex].gDepartmentToAprovalsList = this.procedureToCommonRelationGridData;
            }
        });

        // this.procedureToCommonRelationGridData = angular.copy(this.domain.selectedProgram);
        // this.domain.selectedProgram.commRefNum = this.domain.selectedProgram.commRefNum;
        // this.domain.selectedProgram.commDesc = this.domain.selectedProgram.commDesc;
        // this.domain.selectedProgram.businessUnit = this.domain.selectedProgram.businessUnit;
    }

    loadProcedureToCommonRelationData() {
        this.fetchProcedureToCommonRelationListFromDb(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.procedureToCommonRelationGridData = this.domain.currentProcedureData;
                this.selectedRelation = this.procedureToCommonRelationGridData[0] ? this.procedureToCommonRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }


    addCriteriaRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "critCode":      "",
            "critCodeOrder": 0,
            "isNew":         true,
            "commRefNum":    this.domain.currentSelectedRecord.commRefNum
        };
        this.procedureToCommonRelationGridData.push(params);
        this.selectedRelationIndex = this.procedureToCommonRelationGridData.length - 1;
        this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        this.dataGrid.getGridInstance().refresh();
    }

    deleteCriteriaRelation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }


    deleteRelation() {
        let selected :GtCommToCritRequestDTO[] = [];
        let deletingRecord: GtCommToCritRequestDTO = this.selectedRelation;
        deletingRecord.isDeleting = true;
        selected.push(deletingRecord);
        let params = {
            "commRefNum":          this.domain.currentSelectedRecord.commRefNum,
            "gtCommtoCritRequest": lodash.cloneDeep(selected)
        };
        this.dataService.saveOrUpdateProceduretoCommonRel(params).then(data => {
            if (data.data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.procedureToCommonRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.procedureToCommonRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
                    }
                    this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                }
                // this.domain.programCodeList
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    saveProcedureToCommonRelationClick() {
        let selectedRows = this.dataGrid.getGridInstance().getSelectedRowsData();
        let saverows = [];
        saverows.push(selectedRows[0]);
        this.saveProcedureToCommonRelation(saverows);
    }

    saveProcedureToCommonRelation(resp : GtCommToCritRequestDTO[]) {
        this.newRec = this.selectedRelationIndex;
        let gtCommToCritRequestListDTO = {
            "commRefNum":          this.domain.currentSelectedRecord.commRefNum,
            "gtCommtoCritRequest": lodash.cloneDeep(resp)
        };
        return this.procedureToCommonRelationFormViewService.saveProcedureToCommCode(gtCommToCritRequestListDTO).subscribe(data => {
            $log.info("saveCommonCriteria:", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.relationDataEdited = false;
                this.relationNewRecord = false;
                this.loadProcedureToCommonRelationData();
            }
        });
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.procedureToCommonRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.procedureToCommonRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        } else {
            this.procedureToCommonRelationGridData[this.selectedRelationIndex] = lodash.cloneDeep(this.selectedRelationCopy);
            this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.procedureToCommonCodeRelGridContainer);
        gridConfig.columns = self.procedureToCommonRelationFormViewService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.viewOnly,
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes([0]);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.procedureToCommonRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.procedureToCommonRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.procedureToCommonRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit) {
                self.disableDeleteButton = true;
                e.component.columnOption("critCode", "allowEditing", false);
                e.component.columnOption("critCodeOrder", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("critCode", "allowEditing", true);
                e.component.columnOption("critCodeOrder", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.procedureToCommonRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            }
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.procedureToCommonRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.gridDataCopyBeforeInserting = lodash.cloneDeep(self.procedureToCommonRelationGridData);
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            // if (e.dataField == "critCode") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.critCode = args.value.toUpperCase();
            //         self.relationDataEdited = true;
            //     };
            // }
            if (e.dataField == "critCodeOrder") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.critCodeOrder = args.value;
                    self.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    onCommCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.commRefNum = lodash.toUpper(e.value);
        this.relationDataEdited = true;
	}

    openCommonCriteriaFindForm(index?: number) {
        this.multiSelectCommonCritFindForm = true;
        if (index != undefined) {
            this.commonCodeGridKey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
            if (this.commonCodeGridKey != this.selectedRelation) {
                return;
            }
            this.originalProcedureToCommonRelationGridData = lodash.cloneDeep(this.procedureToCommonRelationGridData);
            this.oldRecord = this.commonCodeGridKey;
            this.multiSelectCommonCritFindForm = false;
        }

        this.commonCriteriaFindFormComponent.showFindForm("GT", this.multiSelectCommonCritFindForm);
    }

    commonCriteriaFindFormGridClickOK(rows: GtCommCrit[]) {
        if (this.multiSelectCommonCritFindForm) {
            this.saveProcedureToCommonRelationProcessing(rows);
        } else {
            this.commonCodeGridKey.critCode = rows[0].critCode;
            this.commonCodeGridKey.critCodeDesc = rows[0].critDesc;
            this.commonCodeGridKey.businessUnit = this.userData.businessUnit;
            this.relationDataEdited = true;
        }
    }

    saveProcedureToCommonRelationProcessing(data) {
        if (this.multiSelectCommonCritFindForm) {
            this.saveCommonCriteria(data);
        } else {
            let exist = false;
            for (let j = 0;j < this.procedureToCommonRelationGridData.length;j++) {
                if (data[0].critCode === this.procedureToCommonRelationGridData[j].critCode) {
                    exist = true;
                    break;
                } else {
                    exist = false;
                }
            }
            if (!exist) {
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].critCode = data[0].critCode;
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].critCodeDesc = data[0].critDesc;
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].businessUnit = this.userData.businessUnit;
                this.relationDataEdited = true;
                this.relationNewRecord = true;
            } else {
                let warningMessage = this.vari[0].DUPLICATE_PROCEDURE_CODE_EXIST;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                        
            }
        }
    }
    
    saveCommonCriteria(data) {
        let dataToSave = [];
        let exist = false;
        for (let i = 0; i < data.length; i++) {
            for (let j = 0; j < this.procedureToCommonRelationGridData.length; j++) {
                if (data[i].critCode === this.procedureToCommonRelationGridData[j].critCode) {
                    exist = true;
                    break;
                } else {
                    exist = false;
                    // param.gDepartmentToAprovalsList = this.procedureToCommonRelationGridData;
                }
            }
            if (exist) {
                let warningMessage = this.vari[0].DUPLICATE_PROCEDURE_CODE_EXIST;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            }

            if (!exist) {
                this.relationDataEdited = false;
                this.relationNewRecord = false;
                this.newRec = this.selectedRelationIndex;
                // let param  = angular.copy(this.domain.currentSelectedRecord);
                let param = {
                    //commRefNum:this.procedureToCommonRelationGridData.commRefNum,
                    // gtCommtoCritRequest: {
                    "critCode":      data[i].critCode,
                    "critCodeOrder": '0',
                    "businessUnit":  this.userData.businessUnit,
                    "isNew":         true
                    //},
                    // approvals: "T",
                    // asmntOrder: 0,
                    // businessUnit: this.userData.businessUnit,
                    // deptNumber: this.domain.currentSelectedRecord.deptNumber,
                    // notification: "T",
                };
                dataToSave.push(param);
                //this.procedureToCommonRelationGridData.push(param);
            }
        }
        if (dataToSave.length > 0) {
            this.saveProcedureToCommonRelation(dataToSave);
        }
    }

/*
    //Find Form Start
    openGridloginIdFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.procedureToCommonRelationGridData);
        this.oldRecord = this.LocationGridkey;

        this.multiSelectLoginIdFindForm = false;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    openGridCommonCriteriaFindForm(index) {
        this.multiSelectCommonCreteriaFindForm = false;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, true, false);
    }

    openCommonCriteriaFindForm() {
        angular.element('#commonCriteriaQuery').modal('show');

        this.multiSelectCommonCreteriaFindForm = true;
        openCommonCriteriaFindForm(this, true, true);
    }
    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');

        this.multiSelectLoginIdFindForm = true;
        openLoginIdFindForm(this, true);
    }
    commonCriteriaFindFormGridClickOK(data) {
        angular.element('#').modal('hide');
        if (this.multiSelectCommonCreteriaFindForm) {
            this.saveCommonCriteria(data);
        } else {
            let exist = false;
            for (let j = 0;j < this.procedureToCommonRelationGridData.length;j++) {
                if (data[0].critCode === this.procedureToCommonRelationGridData[j].critCode) {
                    exist = true;
                    break;
                } else {
                    exist = false;
                }
            }
            if (!exist) {
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].critCode = data[0].critCode;
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].critCodeDesc = data[0].critDesc;
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].critRev = data[0].critRev;
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].businessUnit = this.userData.businessUnit;
                this.relationDataEdited = true;
                this.relationNewRecord = true;
            } else {
                this.warningMessage = this.vari[0].DUPLICATE_PROCEDURE_CODE_EXIST;
                angular.element('#programToNcrApprovalRelWarningModal').modal('show');
            }
        }
    }
    saveCommonCriteria(data) {
        let dataToSave = [];
        let exist = false;
        for (let i = 0; i < data.length; i++) {
            for (let j = 0; j < this.procedureToCommonRelationGridData.length; j++) {
                if (data[i].critCode === this.procedureToCommonRelationGridData[j].critCode) {
                    exist = true;
                    break;
                } else {
                    exist = false;
                    // param.gDepartmentToAprovalsList = this.procedureToCommonRelationGridData;
                }
            }
            if (exist) {
                this.warningMessage = this.vari[0].DUPLICATE_PROCEDURE_CODE_EXIST;
                angular.element('#programToNcrApprovalRelWarningModal').modal('show');
            }

            if (!exist) {
                this.relationDataEdited = false;
                this.relationNewRecord = false;
                this.newRec = this.selectedRelationIndex;
                // let param  = angular.copy(this.domain.currentSelectedRecord);
                let param = {
                    //commRefNum:this.procedureToCommonRelationGridData.commRefNum,
                    // gtCommtoCritRequest: {
                    "critCode":      data[i].critCode,
                    "critCodeOrder": '0',
                    "businessUnit":  this.userData.businessUnit,
                    "isNew":         true
                    //},
                    // approvals: "T",
                    // asmntOrder: 0,
                    // businessUnit: this.userData.businessUnit,
                    // deptNumber: this.domain.currentSelectedRecord.deptNumber,
                    // notification: "T",
                };
                dataToSave.push(param);
                //this.procedureToCommonRelationGridData.push(param);
            }
        }
        if (dataToSave.length > 0) {
            this.saveProgramToNcrApprovalRel(dataToSave);
        }
    }
    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.multiSelectLoginIdFindForm) {
            this.saveProgramToDmApprovalRelMul(data);
        } else {
            let exist = false;
            for (let j = 0; j < this.procedureToCommonRelationGridData.length; j++) {
                if (data[0].loginId === this.procedureToCommonRelationGridData[j].approvalGroup) {
                    exist = true;
                    break;
                } else {
                    exist = false;
                }
            }
            if (!exist) {
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].approvalGroup = data[0].loginId;
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].businessUnit = this.userData.businessUnit;
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].deptNumber = this.domain.currentSelectedRecord.deptNumber;
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].notification = "T";
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].approvals = "T";
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].asmntOrder = 0;
                this.relationDataEdited = true;
                this.relationNewRecord = true;
            } else {
                this.warningMessage = this.vari[0].DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST;
                angular.element('#programToNcrApprovalRelWarningModal').modal('show');
            }
        }
    }
    //Find Form End
    saveProgramToDmApprovalRelMul(data) {
        let dataToSave = [];
        let exist = false;
        for (let i = 0; i < data.length; i++) {
            for (let j = 0; j < this.procedureToCommonRelationGridData.length; j++) {
                if (data[i].loginId === this.procedureToCommonRelationGridData[j].approvalGroup) {
                    exist = true;
                    break;
                } else {
                    exist = false;
                    // param.gDepartmentToAprovalsList = this.procedureToCommonRelationGridData;
                }
            }
            if (exist) {
                this.warningMessage = this.vari[0].DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST;
                angular.element('#programToNcrApprovalRelWarningModal').modal('show');
            }

            if (!exist) {
                this.relationDataEdited = false;
                this.relationNewRecord = false;
                this.newRec = this.selectedRelationIndex;
                // let param  = angular.copy(this.domain.currentSelectedRecord);
                let param = {
                    "approvalGroup": data[i].loginId,
                    "approvals":     "T",
                    "asmntOrder":    0,
                    "businessUnit":  this.userData.businessUnit,
                    "deptNumber":    this.domain.currentSelectedRecord.deptNumber,
                    "notification":  "T",
                };
                dataToSave.push(param);
                this.procedureToCommonRelationGridData.push(param);
            }
        }
        if (dataToSave.length > 0) {
            this.saveProgramToNcrApprovalRel(dataToSave);
        }
    }
    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }
    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    validationCheck() {
        // Add your validations here
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        // Add your save data logic here

        // use following methods to update/push data in grid and change record after saving
        // record is the record which has been just saved
        this.codeMaintenanceFormViewComponent.updateRecordInGrid(record, this.filterBy.bind(this));
        this.codeMaintenanceFormViewComponent.changeRecordTo(record);
        this.domain.clearFlags();
    }

*/
    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        // return item.countryCode == record.countryCode;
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

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
