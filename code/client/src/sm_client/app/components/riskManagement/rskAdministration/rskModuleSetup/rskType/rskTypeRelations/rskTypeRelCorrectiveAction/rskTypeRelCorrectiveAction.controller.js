// LINT_TAG 1EEFBFB80C2DD4F5E4C9CF4C31D294BF66E7289B8BF0C2A9B63936D4FF96F576
'use strict';
import $log from 'hlog';
import RskTypeController from '../../rskType.controller';
import GridController from '../../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../../../grid/grid.controller';

import { openRskCodeFindForm } from '../../../../../../common/rskCodeFindForm/rskCodeFindForm.controller';

class RskTypeRelCorrectiveActionController extends RskTypeController {
    constructor(rskTypeRelCorrectiveActionService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $location, $timeout, $compile, rskTypeService, messageDialogBoxService) {
        super("rskTypeRelCorrectiveAction", rskTypeService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.rskTypeRelCorrectiveActionService = rskTypeRelCorrectiveActionService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.selectMultipleRelation = false;
        this.gridContainer = "rskTypeRelCorrectiveAction";
        this.gridGenericName = this.enums.RSK_TYPE_REL_CORRECTIVE_ACTION_GENERIC_NAME;
        if (this.userData.menuAccessMap.CAtsCorrectActionRelations182 && this.userData.menuAccessMap.CAtsCorrectActionRelations182.accessType == 'E') {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }
        this.scope.$on('RSK_TYPE_RECORD_CHANGED', function(event, arg) {
            self.loadGridData.call(self);
        });
        this.loadGridData();
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "type":         this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            this.rskTypeRelCorrectiveActionService.getRskTypeCorrectCdRelList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.rskTypeCorrectCdRelList != null) {
                        this.gridData = data.rskTypeCorrectCdRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.rskTypeRelCorrectiveActionService.getGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        let superOnContentReady = gridConfig.onContentReady;

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.gridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && !self.selectedRelationIndex) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = self.gridData[self.selectedRelationIndex];
                    self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
                } else {
                    e.component.selectRowsByIndexes(self.selectedRelationIndex);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.domain.relationDataEdited == false) {
                self.selectedRelationIndex = self.gridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.gridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (self.relationIsScreenReadOnly || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };

        gridConfig.onCellClick = (e) => {
            if (self.relationIsScreenReadOnly || (e.data && e.data.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("correctCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("correctCode", "allowEditing", true);
            }
            if (self.domain.relationDataEdited == false) {
                if (e.data) {
                    self.selectedRecordIndex = self.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes(self.selectedRecordIndex);
                }
                self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.gridData.indexOf(e.data);
            if (self.domain.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'correctCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.correctCode) {
                            container.append(`${options.data.correctCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridCorrectiveActionFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.correctCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.relationDataEdited = true;
                                }
                            });
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridCorrectiveActionFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_CORRECTIVE_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "correctCode") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.correctCode = args.value;
            //         self.domain.relationDataEdited = true;
            //     };
            // }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.gridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.gridGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    openGridCorrectiveActionFindForm(index) {
        $log.info('openGridCorrectiveActionFindForm');
        this.selectMultipleRelation = false;
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            angular.element('#caCodeQuery').modal('show');
            openRskCodeFindForm(this, this.selectMultipleRelation);
        }
    }

    insertMultipleRelation() {
        $log.info('insertMultipleRelation');
        this.selectMultipleRelation = true;
        angular.element('#caCodeQuery').modal('show');
        openRskCodeFindForm(this, this.selectMultipleRelation);
    }

    rskCodeFindFormGridMutipleClickOK(selectedRows) {
        $log.info(`rskCodeFindFormGridMutipleClickOK: ${JSON.stringify(selectedRows)}`);
        if (selectedRows && selectedRows.length > 0) {
            let exist = selectedRows.some(item => this.gridData.some(item2 => item2.correctCode == item.correctCode));
            if (exist) {
                let warningMessage = this.vari[0].DUPLICATE_RSK_TYPE_TO_CA_REL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let self = this;
                selectedRows.forEach(function(element) {
                    if (element.correctCode) {
                        let params = {
                            "rskTypeCorrectCdRelRecord": {
                                "rskType":           self.domain.currentSelectedRecord.type,
                                "correctCode":      element.correctCode,
                                "origBusinessUnit": element.businessUnit,
                                "businessUnit":     self.userData.businessUnit
                            },
                            "isNew": true
                        };

                        self.rskTypeRelCorrectiveActionService.updateSaveRskTypeCorrectCdRelRecord(params).then(data => {
                            if (data.message) {
                                let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                self.gridData.push(data.rskTypeCorrectCdRelRecord);
                            }
                        });
                    }
                });
            }
        }
    }

    rskCodeFindFormGridClickOK(selectedRow) {
        $log.info(`rskCodeFindFormGridClickOK: ${JSON.stringify(selectedRow)}`);
        if (selectedRow && selectedRow.correctCode && this.selectedRelation) {
            this.selectedRelation.correctCode = selectedRow.correctCode;
            this.selectedRelation.correctLongDesc = selectedRow.correctLongDesc;
            this.selectedRelation.origBusinessUnit = selectedRow.businessUnit;
            this.selectedRelation.businessUnit = this.userData.businessUnit;
            this.domain.relationDataEdited = true;
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "rskType":           this.domain.currentSelectedRecord.type,
            "correctCode":      null,
            "correctLongDesc":  null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.openGridCorrectiveActionFindForm(this.selectedRelationIndex);
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid = getGridInstance(this.gridContainer);
                dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    saveRelationChanges() {
        let params = {
            "rskTypeCorrectCdRelRecord": this.selectedRelation,
            "isNew":                    this.isCreatingNewRelation
        };

        if (params.rskTypeCorrectCdRelRecord.correctCode) {
            this.rskTypeRelCorrectiveActionService.updateSaveRskTypeCorrectCdRelRecord(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.rskTypeCorrectCdRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            let warningMessage = this.vari[0].ENTER_VALID_CORRECTIVE_CODE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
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
            "rskType":       this.selectedRelation.rskType,
            "correctCode":  this.selectedRelation.correctCode,
            "businessUnit": this.selectedRelation.businessUnit
        };

        this.rskTypeRelCorrectiveActionService.deleteRskTypeCorrectCdRelRecord(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid() {
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid = getGridInstance(this.gridContainer);
                    dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
    }
}

export default RskTypeRelCorrectiveActionController;
