// LINT_TAG 6C4699CC0E4F1CF65AC3F90F97BA3BCB1D2BB411402318D6A851F4B243628794
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../../components/grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring
} from '../../../../../components/grid/grid.controller';

import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openAssetNumberFindForm } from '../../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openStepOrderFindForm } from '../../../../common/stepOrderFindForm/stepOrderFindForm.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';

class RecordToolUsageController extends ComponentController {
    constructor(recordToolUsageService, dataService, $state, recordToolUsageDomain, $stateParams, $q, $scope, $location, $timeout, $compile, messageDialogBoxService) {
        super('recordToolUsage', dataService, $state, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.$timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.recordToolUsageService = recordToolUsageService;
        let self = this;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage(this.$timeout);
        }
        this.gridData = [];
        this.isCreatingNewRecordTool = false;
        this.domain = recordToolUsageDomain;
        this.domain.clear();
        this.domain.recordToolEdited = false;
        this.selectedRecordTool = {};
        this.selectMultipleRecordTool = false;
        this.gridContainer = this.enums.RECORD_TOOL_USAGE_GRID_CONTAINER;
        this.gridGenericName = this.enums.RECORD_TOOL_USAGE_GRID_GENERIC_NAME;
        this.domain.workOrderMRUValues = this.dataService.getMRUList('workOrderMRU');
        this.findFormLoaded = {};
        this.watchGtData();
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', () => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup('tip:logout');
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        this.userData = this.dataService.getUser().getUserData();
        this.setRecordToolTabAccess();
        this.loadGridData();
    }

    setRecordToolTabAccess() {
        if (this.userData.gtData.gtAccessMap.GTfrmGtRecordToolUsage233 &&
            this.userData.gtData.gtAccessMap.GTfrmGtRecordToolUsage233.accessType == 'E') {
            this.recordToolIsScreenReadOnly = false;
        } else {
            this.recordToolIsScreenReadOnly = true;
        }
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        this.gridData = [];
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.recordToolUsageService.getGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            'mode':          'cell',
            'allowUpdating': true,
        };

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if (self.gridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.selectedRecordTool;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    $log.info('Selecting First Row');
                    e.component.selectRowsByIndexes(0);
                    self.selectedRecordTool = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(self.selectedRecordTool, false);
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if (self.domain.recordToolEdited == false) {
                if (e.data) {
                    self.selectedRecordTool = e.data;
                }
            }
            e.component.selectRows(self.selectedRecordTool, false);
            if (self.recordToolIsScreenReadOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption('toolNumber', 'allowEditing', false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption('toolNumber', 'allowEditing', true);
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(self.selectedRecordTool, false);
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (self.domain.recordToolEdited == false) {
                self.selectedRecordToolOriginalData = angular.copy(self.selectedRecordTool);
            }
            if (self.domain.recordToolEdited == true && self.selectedRecordTool != e.data) {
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
                if (col.dataField === 'toolNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.toolNumber) {
                            container.append(`${options.data.toolNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.recordToolIsScreenReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridAssetNumberFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.toolNumber,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    self.updateAssetList();
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.recordToolEdited = true;
                                }
                            });
                        if (!self.recordToolIsScreenReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridAssetNumberFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            // if (e.dataField == 'toolNumber') {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.toolNumber = args.value.toUpperCase();
            //         self.domain.recordToolEdited = true;
            //     };
            // }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.gridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.gridGenericName, self.gridConfig, self.vari[0]);
        };

        return gridConfig;
    }

    openGridAssetNumberFindForm(index) {
        if (!this.recordToolIsScreenReadOnly) {
            let datagrid = getGridInstance(this.gridContainer);
            let record = datagrid.getKeyByRowIndex(index);
            if (!(this.domain.recordToolEdited && record != this.selectedRecordTool)) {
                angular.element('#assetNumberQuery').modal('show');
                openAssetNumberFindForm(this, false);
            }
        }
    }

    openWorkOrderFindForm() {
        if (!this.recordToolIsScreenReadOnly) {
            angular.element('#WorkOrderFind').modal('show');
            openWorkOrderFindForm(this);
            if (this.domain.workOrder != this.domain.oldWorkOrder) {
                this.domain.workOrderChanged();
            }
        }
    }

    selectWorkOrderFind(data) {
        this.domain.workOrder = data.workOrder;
        angular.element('#WorkOrderFind').modal('hide');
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        this.updateAssetList();
        if (selectedRows && selectedRows[0].toolNum) {
            this.selectedRecordTool.toolNumber = selectedRows[0].toolNum;
            this.selectedRecordTool.description = selectedRows[0].toolNumDesc;
            this.domain.recordToolEdited = true;
        }

        angular.element('#assetNumberQuery').modal('hide');
    }

    updateAssetList() {
        this.gridAssetList = this.gridData ? this.gridData.map(x => x.toolNumber) : [];
    }

    addRecordTool() {
        this.isCreatingNewRecordTool = true;
        this.domain.recordToolEdited = true;
        let self = this;
        let newRecordTool = {
            "toolNumber":  null,
            "description": null
        };
        this.gridData.push(newRecordTool);
        this.selectedRecordTool = newRecordTool;
        let index = 0;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(index);
        this.openGridAssetNumberFindForm(index);
    }

    cancelRecordToolChanges() {
        if (this.isCreatingNewRecordTool) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRecordTool = this.gridData[0];
            }
        } else {
            let index = this.gridData.indexOf(this.selectedRecordTool);
            this.selectedRecordTool = this.selectedRecordToolOriginalData;
            this.gridData[index] = this.selectedRecordToolOriginalData;
        }
        this.isCreatingNewRecordTool = false;
        this.domain.recordToolEdited = false;
        this.selectMultipleRecordTool = false;
    }

    saveRecordToolChanges() {
        if (this.selectedRecordTool.toolNumber) {
            if (!this.gridAssetList.includes(this.selectedRecordTool.toolNumber)) {
                if (this.domain.workOrder) {
                    this.dataService.addMRUEntry('workOrderMRU', this.domain.workOrder);
                }
                let params = {
                    "workOrder":     this.domain.workOrder,
                    "operationCode": this.domain.operationCode,
                    "stepOrder":     this.domain.stepOrder,
                    "stepOrderSub":  this.domain.subStepOrder,
                    "toolNum":       this.selectedRecordTool.toolNumber,
                    "businessUnit":  this.userData.businessUnit
                };
                this.saveRecordTool(params);
            } else {
                let warningMessage = this.vari[0].DUPLICATE_RECORD;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            let warningMessage = this.vari[0].ENTER_VALID_TOOL_NUMBER;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveRecordTool(params) {
        this.dataService.saveOrUpdateRecordToolUsages(params).then(data => {
            if (data.data.message) {
                let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.removeFromRecordToolGrid();
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.domain.recordToolEdited = false;
            } else {
                this.isCreatingNewRecordTool = false;
                this.domain.recordToolEdited = false;
                this.selectMultipleRecordTool = false;
            }
        });
    }

    openDeleteRecordToolConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.removeFromRecordToolGrid();
                }
            });
    }

    removeFromRecordToolGrid() {
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRecordTool);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    this.selectedRecordTool = this.gridData[0];
                } else {
                    this.selectedRecordTool = {};
                }
                this.updateAssetList();
            }
        }
    }

    openWorkOrderOperationStepsFindForm() {
        if (!this.recordToolIsScreenReadOnly) {
            if (!this.domain.workOrder) {
                let warningMessage = this.vari[0].PLEASE_ENTER_VALID_WORK_ORDER_BEFORE_CONTINUING;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.openOperationFind();
            }
        }
    }

    openOperationFind () {
        let findFormParams = {};
        findFormParams.unsetAll = true;
        findFormParams.filterOpcodeFindForm = "T";
        findFormParams.workOrder = this.domain.workOrder;

        openOperationFindForm( this, findFormParams);
        angular.element( '#OperationFind' ).modal( 'show' );
    }

    openStepSubStepFindForm() {
        if (!this.recordToolIsScreenReadOnly) {
            if (this.isNullOrEmpty(this.domain) || this.isNullOrEmpty(this.domain.workOrder)) {
                let warningMessage = this.getVariMessage('INVALID_OPERATION_ROUTING_COMBINATION');
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.openStepOrderFindForm();
            }
        }
    }

    openStepOrderFindForm() {
        if (!this.recordToolIsScreenReadOnly) {
            this.findFormLoaded.stepOrder = true;
            let workOrder = this.domain.workOrder;
            let operationCode = this.domain.operationCode;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                openStepOrderFindForm(this, workOrder, operationCode);
            }, 0);
        }
    }

    stepOrderFindFormGridClickOK(selectedRow) {
        if (selectedRow.length > 0 && selectedRow[0].workOrder) {
            this.domain.stepOrder = selectedRow[0].stepOrder;
            this.domain.operationCode = selectedRow[0].operationCode;
            this.domain.subStepOrder = selectedRow[0].stepOrderSub;
        }
    }

    selectOperationFind ( rowData ) {
        angular.element( '#OperationFind' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            this.domain.operationCode = rowData[0].operationCode;
        }
    }

    validateWorkOrder() {
        if (this.domain.workOrder && this.domain.workOrder != this.domain.oldWorkOrder) {
            let params = {
                "workOrder":    this.domain.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getWorkOrder(params).then(data => {
                if (data.data.message) {
                    let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    let shouldUpdateWorkOrder = false;
                    this.domain.workOrderChanged(shouldUpdateWorkOrder);
                } else {
                    this.domain.workOrderChanged();
                }
            });
        } else if (!this.domain.workOrder || this.domain.workOrder != this.domain.oldWorkOrder) {
            this.domain.workOrderChanged();
        }
    }

    watchGtData() {
        this.scope.$watch(() => {
            return this.userData.gtData.gtype + '#' + this.userData.gtData.stockRoom;
        }, (newValue, oldValue) => {
            if (newValue != oldValue) {
                this.clear();
            }
        });
    }

    clear() {
        this.domain.clear();
        this.gridData = [];
        this.selectedRecordTool = {};
    }
}

export default RecordToolUsageController;
