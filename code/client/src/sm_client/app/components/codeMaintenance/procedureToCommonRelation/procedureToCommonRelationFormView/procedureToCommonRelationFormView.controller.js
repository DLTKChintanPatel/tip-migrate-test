// LINT_TAG 6C8D7F22F640FBC6B5EBC1355B98A213F888275E9F43DC055AC565256C77FD5A
'use strict';
import $log from 'hlog';
import procedureToCommonRelationController from '../procedureToCommonRelation.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class procedureToCommonRelationFormViewController extends procedureToCommonRelationController {
    constructor(procedureToCommonRelationFormViewService, dataService, $state, proceduretocommonrelationdomain, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService) {
        super('procedureToCommonRelationFormView', dataService, proceduretocommonrelationdomain, procedureToCommonRelationFormViewService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = proceduretocommonrelationdomain;
        this.procedureToCommonRelationFormViewService = procedureToCommonRelationFormViewService;
        this.userData = this.dataService.getUser().getUserData();
        this.procedureToCommonRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();
        this.messageDialogBoxService = messageDialogBoxService;

        if (this.domain.programCodeNcrApprovalData && this.domain.programCodeNcrApprovalData.length > 0) {
            this.procedureToCommonRelationGridData = this.domain.programCodeNcrApprovalData;
        } else if (this.domain.selectedProgram) {
            this.getCommonRelationList();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectCommonCreteriaFindForm = false;
        this.multiSelectLoginIdFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('PROGRAM_CODE_CHANGED', function (event, arg) {
            // self.procedureToCommonRelationGridData = self.domain.programCodeNcrApprovalData;
            // if (self.procedureToCommonRelationGridData && self.procedureToCommonRelationGridData.length > 0) {
            //     self.selectedRelationIndex = 0;
            //     self.selectedRelation = self.procedureToCommonRelationGridData[self.selectedRelationIndex];
            //     let dataGrid = getGridInstance(self.gridListContainer);
            //     dataGrid.selectRows(self.selectedRelation, false);
            // }
            self.getCommonRelationList();
            self.relationDataEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#programToNcrApprovalRelWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("procedureToCommonRelationFormView tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    getCommonRelationList() {
        let param = {
            "commRefNum":   this.domain.selectedProgram.commRefNum,
            "businessUnit": this.domain.selectedProgram.businessUnit
        };
        return this.dataService.getCommonRelationList(param).then(data => {
            $log.info("getCommonCriteria:", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
            //this.procedureToCommonRelationGridData = angular.copy(this.domain.selectedProgram);
                this.procedureToCommonRelationGridData = data.data.gtCommToCritList;
                this.domain.selectedProgram.commRefNum = this.domain.selectedProgram.commRefNum;
                this.domain.selectedProgram.commDesc = this.domain.selectedProgram.commDesc;
                this.domain.selectedProgram.businessUnit = this.domain.selectedProgram.businessUnit;
            //this.domain.programCodeList[this.selectedProgramIndex].gDepartmentToAprovalsList = this.procedureToCommonRelationGridData;
            }
        });

        // this.procedureToCommonRelationGridData = angular.copy(this.domain.selectedProgram);
        // this.domain.selectedProgram.commRefNum = this.domain.selectedProgram.commRefNum;
        // this.domain.selectedProgram.commDesc = this.domain.selectedProgram.commDesc;
        // this.domain.selectedProgram.businessUnit = this.domain.selectedProgram.businessUnit;
    }

    addLoginIdlRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "critCode":      "",
            "critCodeOrder": 0,
            "isNew":         true,
            "commRefNum":    this.domain.selectedProgram.commRefNum
        };
        this.procedureToCommonRelationGridData.push(params);
        this.selectedRelationIndex = this.procedureToCommonRelationGridData.length - 1;
        this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteLoginIdRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoNcrApprovalRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        this.selectedRelation.isDeleting = true;
        let selected = [];
        selected.push(this.selectedRelation);
        let params = {
            "commRefNum":          this.domain.selectedProgram.commRefNum,
            "gtCommtoCritRequest": angular.copy(selected)
        };
        this.dataService.saveOrUpdateProceduretoCommonRel(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#programToNcrApprovalRelWarningModal').modal('show');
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
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                // this.domain.programCodeList
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveLoginIdRelation() {
        if (this.isNullOrEmptyString(this.selectedRelation.critCode)) {
            let warningMessage = this.vari[0].ENTER_A_VALID_CRITERIA_CODE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        if (this.procedureToCommonRelationGridData.map(item => {
            return item.critCode;
        }).indexOf(this.selectedRelation.critCode) != this.procedureToCommonRelationGridData.map(item => {
            return item.critCode;
        }).lastIndexOf(this.selectedRelation.critCode)) {
            let warningMessage = this.vari[0].DUPLICATE_PROCEDURE_CODE_EXIST;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        let dataGrid = getGridInstance( this.gridListContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        let saverows = [];
        saverows.push(selectedRows[0]);
        this.saveProgramToNcrApprovalRel(saverows);
    }

    saveProgramToNcrApprovalRel(resp) {
        this.newRec = this.selectedRelationIndex;
        //let param = angular.copy(this.domain.selectedProgram);

        let param = {
            "commRefNum":          this.domain.selectedProgram.commRefNum,
            "gtCommtoCritRequest": angular.copy(resp)
        };
        //param.commRefNum=this.procedureToCommonRelationGridData.commRefNum;
        //param.gtCommtoCritRequest=angular.copy(data);
        // param.deptNumber = this.procedureToCommonRelationGridData;
        //param.gDepartmentToAprovalsList = this.procedureToCommonRelationGridData;

        //return this.dataService.updateGDepartments(param).then(data => {
        return this.dataService.saveOrUpdateProceduretoCommonRel(param).then(data => {
            $log.info("saveCommonCriteria:", data);
            if (data.data.message) {
                let warningMessage = this.getVariMessage(data.data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.relationDataEdited = false;
                this.relationNewRecord = false;
                let param = {
                    "commRefNum":   this.domain.selectedProgram.commRefNum,
                    "businessUnit": this.userData.businessUnit
                };
                return this.dataService.getCommonRelationList(param).then(data => {
                    $log.info("getCommonCriteria:", data);
                    if (data.data.message) {
                        this.warningMessage = this.getVariMessage(data.data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        //this.procedureToCommonRelationGridData = angular.copy(this.domain.selectedProgram);
                        this.procedureToCommonRelationGridData = data.data.gtCommToCritList;
                        this.domain.selectedProgram.commRefNum = this.domain.selectedProgram.commRefNum;
                        this.domain.selectedProgram.commDesc = this.domain.selectedProgram.commDesc;
                        this.domain.selectedProgram.businessUnit = this.domain.selectedProgram.businessUnit;
                        //this.domain.programCodeList[this.selectedProgramIndex].gDepartmentToAprovalsList = this.procedureToCommonRelationGridData;
                    }
                });
                // eslint-disable-next-line no-unreachable
                this.domain.programCodeList[this.selectedProgramIndex].gDepartmentToAprovalsList = this.procedureToCommonRelationGridData;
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
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.procedureToCommonRelationGridData[this.selectedRelationIndex] = angular.copy(this.selectedRelationCopy);
            this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.procedureToCommonRelationFormViewService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.screenIsViewOnly,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e, true);
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.procedureToCommonRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.procedureToCommonRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.procedureToCommonRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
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
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.procedureToCommonRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.ncProgramToLoginPk = e.data.ncProgramToLoginPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.procedureToCommonRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'critCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.critCode) {
                            container.append(`${options.data.critCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridCommonCriteriaFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.critCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.relationDataEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click= "vm.openGridCommonCriteriaFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            e.editorElement.addClass("uppercase");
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
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].origBusinessUnit = data[i].businessUnit;
                this.relationDataEdited = true;
                this.relationNewRecord = true;
            } else {
                this.warningMessage = this.vari[0].DUPLICATE_PROCEDURE_CODE_EXIST;
                angular.element('#programToNcrApprovalRelWarningModal').modal('show');
            }
        }
    }
    saveCommonCriteria(data) {
        if (data.length == 0) {
            return;
        }

        let exist = data.some(item => this.procedureToCommonRelationGridData.some(item2 => item2.critCode == item.critCode));
        if (exist) {
            let warningMessage = this.vari[0].DUPLICATE_PROCEDURE_CODE_EXIST;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        let relationList = [];
        data.forEach(function(element) {
            let relationRecord = {
                "commRefNum":       this.domain.selectedProgram.commRefNum,
                "critCode":         element.critCode,
                "critCodeOrder":    '0',
                "origBusinessUnit": element.businessUnit,
                "businessUnit":     this.userData.businessUnit,
                "isNew":            true,
            };
            relationList.push(relationRecord);
        });
        this.saveProgramToNcrApprovalRel(relationList);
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
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].deptNumber = this.domain.selectedProgram.deptNumber;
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
                // let param  = angular.copy(this.domain.selectedProgram);
                let param = {
                    "approvalGroup": data[i].loginId,
                    "approvals":     "T",
                    "asmntOrder":    0,
                    "businessUnit":  this.userData.businessUnit,
                    "deptNumber":    this.domain.selectedProgram.deptNumber,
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
}

export default procedureToCommonRelationFormViewController;