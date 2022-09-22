// LINT_TAG AEFA7F25A67FAA9BF9B4206EDA5B3F3FA330E8132B72F407BA5A76D4799D7D13
'use strict';
import $log from 'hlog';
import ProgramToPlanApprovalRelationController from '../programToPlanApprovalRelation.controller';
import GridController from '../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';

class ProgramToPlanApprovalRelationFormViewController extends ProgramToPlanApprovalRelationController {
    constructor(programToPlanApprovalRelationFormViewService, dataService, $state, programToPlanApprovalRelationDomain, $stateParams, $q, $scope, $location, $timeout, programToPlanApprovalRelationService, messageDialogBoxService, $compile) {
        super("programToPlanApprovalRelationFormView", programToPlanApprovalRelationService, dataService, $state, programToPlanApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.programToPlanApprovalRelationFormViewService = programToPlanApprovalRelationFormViewService;
        this.parentScope = $scope.$parent;

        this.loginIdApprovalRelationGridContainer = this.enums.LOGIN_ID_APPROVAL_GRID_CONTAINER;
        this.loginIdApprovalRelationGridGenericName = this.enums.LOGIN_ID_APPROVAL_GENERIC_NAME;
        let self = this;
        self.originalLoginIdApprovalGridData = [];
        self.selectedRelation = {};
        self.domain.relationDataEdited = false;
        this.loginIdApprovalRelationGridConfig = this.getGridConfig(this);
        this.disableDeleteButton = true;
        $scope.$on('PROGRAM_CODE_RECORD_CHANGED', function (event, arg) {
            self.loadGridData();
        });
        this.loadGridData();
    }

    loadGridData() {
        let notLoad = this.originalLoginIdApprovalGridData && this.domain.currentSelectedProgramCodeRecord
        && this.originalLoginIdApprovalGridData.length > 0 && this.originalLoginIdApprovalGridData[0].programCode == this.domain.currentSelectedProgramCodeRecord.programCode;
        if (!notLoad) {
            let params = {
                "programCode":  this.domain.currentSelectedProgramCodeRecord.programCode,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedProgramCodeRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.usingChildren
            };
            this.programToPlanApprovalRelationFormViewService.getGdProgramToLoginList(params).then(result => {
                if (result.message) {
                    this.showWarningMessage(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.originalLoginIdApprovalGridData = result.gdProgrmaToLoginList;
                }
                this.selectedRelation = {};
                let dataGrid = getGridInstance(this.loginIdApprovalRelationGridContainer);
                dataGrid.clearSelection();
                this.isCreatingNewRelation = false;
                this.domain.relationDataEdited = false;
                this.selectMultipleRelation = false;
            });
        }
    }

    getGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.programToPlanApprovalRelationFormViewService.getGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (self.originalLoginIdApprovalGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.selectedRelation;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelation = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(self.selectedRelation, false);
                }
                if (self.domain.screenIsViewOnly || (this.selectedRelation.businessUnit != self.userData.businessUnit)) {
                    self.disableDeleteButton = true;
                } else {
                    self.disableDeleteButton = false;
                }
            } else {
                self.disableDeleteButton = true;
                self.selectedRelation = null;
            }
            if ((self.selectedRelation && self.selectedRelation.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly || !self.selectedRelation) {
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };

        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (self.domain.relationDataEdited == false) {
                if (e.data) {
                    self.selectedRelation = e.data;
                }
            }
            e.component.selectRows(self.selectedRelation, false);
            if (self.domain.screenIsViewOnly || (this.selectedRelation.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            e.component.selectRows(self.selectedRelation, false);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (self.domain.relationDataEdited == false) {
                    self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
                }
                if (self.domain.relationDataEdited == true && self.selectedRelation != e.data) {
                    e.cancel = true;
                }
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function(index, col) {
                if (col.dataField === 'loginid') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.loginid) {
                            container.append(`${options.data.loginid} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridLoginIdFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.loginid,
                                "maxLength": 8,
                                "inputAttr": {
                                    'style': "text-transform: lowercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value.toLowerCase());
                                    self.domain.relationDataEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridLoginIdFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_LOGIN_ID
                        }
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "loginid") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.loginid = args.value;
            //         self.domain.relationDataEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    openGridLoginIdFindForm(index) {
        let dataGrid = getGridInstance(this.loginIdApprovalRelationGridContainer);
        let record = dataGrid.getKeyByRowIndex(index);
        if (!(this.domain.relationDataEdited && record != this.selectedRelation)) {
            this.selectMultipleRelation = false;
            if (!this.domain.relationDataEdited || this.originalLoginIdApprovalGridData[index] == this.selectedRelation) {
                angular.element('#loginIdQuery').modal('show');
                openLoginIdFindForm(this, this.selectMultipleRelation, { 'includeMBURecord': true });
            }
        }
    }

    openLoginIdFindForm() {
        this.selectMultipleRelation = true;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, this.selectMultipleRelation, { 'includeMBURecord': true });
    }

    loginIdFindFormGridClickOK(selectedRows) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.selectMultipleRelation) {
            if (selectedRows && selectedRows.length > 0) {
                let exist = selectedRows.some(item => this.originalLoginIdApprovalGridData.some(item2 => item2.loginid == item.loginId));
                let relationList = [];
                if (exist) {
                    this.showWarningMessage("DUPLICATE_PROGRAM_TO_APPROVAL_RELATION", this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let self = this;
                    selectedRows.forEach(element => {
                        if (element.loginId) {
                            let relationRecord = {
                                "programCode":      self.domain.currentSelectedProgramCodeRecord.programCode,
                                "loginid":          element.loginId,
                                "origBusinessUnit": element.businessUnit,
                                "businessUnit":     self.userData.businessUnit
                            };
                            relationList.push(relationRecord);
                        }
                    });
                    let params = {
                        "gdProgramToLoginList": relationList,
                        "businessUnit":         this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedProgramCodeRecord.businessUnit : this.userData.businessUnit,
                        "queryLbu":             this.domain.usingChildren
                    };
                    this.saveRelations(params);
                }
            }
        } else {
            if (selectedRows && selectedRows[0].loginId) {
                this.selectedRelation.loginid = selectedRows[0].loginId;
                this.selectedRelation.firstname = selectedRows[0].firstName;
                this.selectedRelation.lastname = selectedRows[0].lastName;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.businessUnit = this.userData.businessUnit;
                this.domain.relationDataEdited = true;
            }
        }
    }

    saveRelations(params) {
        this.programToPlanApprovalRelationFormViewService.saveUpdateGdProgramToLogin(params).then(result => {
            if (result.message) {
                this.showWarningMessage(result.message, this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(result => {
                        if (this.domain.relationDataEdited) {
                            this.focusGridLoginIdField();
                        }
                    });
            } else {
                this.originalLoginIdApprovalGridData = [];
                this.domain.relationDataEdited = false;
                this.loadGridData();
            }
        });
    }

    saveRelationChanges() {
        if (this.selectedRelation.loginid) {
            if (this.originalLoginIdApprovalGridData.map(item => {
                return item.loginid;
            }).indexOf(this.selectedRelation.loginid) == this.originalLoginIdApprovalGridData.map(item => {
                return item.loginid;
            }).lastIndexOf(this.selectedRelation.loginid)) {
                let params = {
                    "gdProgramToLoginList": [ this.selectedRelation ],
                    "businessUnit":         this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedProgramCodeRecord.businessUnit : this.userData.businessUnit,
                    "queryLbu":             this.domain.usingChildren
                };
                this.saveRelations(params);
            } else {
                this.messageDialogBoxService.show("DUPLICATE_PROGRAM_TO_APPROVAL_RELATION", this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(result => {
                        this.focusGridLoginIdField();
                    });
            }
        } else {
            let warningMessage = this.vari[0].ENTER_VALID_LOGIN_ID;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(result => {
                    this.focusGridLoginIdField();
                });
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "programCode":      this.domain.currentSelectedProgramCodeRecord.programCode,
            "loginid":          null,
            "businessUnit":     this.userData.businessUnit,
            "origBusinessUnit": this.userData.businessUnit
        };
        this.originalLoginIdApprovalGridData.push(newRelation);
        this.selectedRelation = newRelation;
        let index = this.originalLoginIdApprovalGridData.length - 1;
        let dataGrid = getGridInstance(this.loginIdApprovalRelationGridContainer);
        dataGrid.selectRowsByIndexes(index);
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.originalLoginIdApprovalGridData.splice(this.originalLoginIdApprovalGridData.length - 1, 1);
            if (this.originalLoginIdApprovalGridData.length > 0) {
                this.selectedRelation = this.originalLoginIdApprovalGridData[0];
            }
        } else {
            let index = this.originalLoginIdApprovalGridData.indexOf(this.selectedRelation);
            this.selectedRelation = this.selectedRelationOriginalData;
            this.originalLoginIdApprovalGridData[index] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectMultipleRelation = false;
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let params = {
            "gdProgramToLogin": this.selectedRelation,
            "businessUnit":     this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedProgramCodeRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":         this.domain.usingChildren
        };

        this.programToPlanApprovalRelationFormViewService.deleteGdProgramToLogin(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid() {
        if (this.originalLoginIdApprovalGridData && this.originalLoginIdApprovalGridData.length > 0) {
            let index = this.originalLoginIdApprovalGridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.originalLoginIdApprovalGridData.splice(index, 1);
                if (this.originalLoginIdApprovalGridData.length > 0) {
                    this.selectedRelation = this.originalLoginIdApprovalGridData[0];
                } else {
                    this.selectedRelation = {};
                }
            }
        }
    }

    focusGridLoginIdField() {
        let dataGrid = getGridInstance(this.loginIdApprovalRelationGridContainer);
        let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelation);
        let columnIndex = dataGrid.getVisibleColumns().findIndex(item => item.dataField == 'loginid');
        if (!isNaN(rowIndex) && rowIndex > -1 && columnIndex > -1) {
            dataGrid.getCellElement(rowIndex, columnIndex).click();
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.relationDataEdited) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default ProgramToPlanApprovalRelationFormViewController;
