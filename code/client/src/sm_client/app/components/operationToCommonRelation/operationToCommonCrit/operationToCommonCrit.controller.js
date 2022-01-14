// LINT_TAG EA91B6C4DCACC635FAEF3DE5E776D7DFDB65AF383E43408E602405F43084DF2
'use strict';
import $log from 'hlog';
import OperationToCommonRelation from '../operationToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openWarehouseFindForm } from '../../common/warehouseFindForm/warehouseFindForm.controller';

class OperationToCommonCritController extends OperationToCommonRelation {
    constructor(operationToCommonCritService, dataService, $state, operationtocommonrelationdomain, $stateParams, $q, $scope, $compile, messageDialogBoxService) {
        super('operationToCommonCrit', dataService, operationtocommonrelationdomain, operationToCommonCritService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.operationToCommonCritListGridContainer = 'operationToCommonCritListGridContainer';
        this.commonCritListGridContainer = 'commonCritListGridContainer';
        this.dataService = dataService;
        this.$compile = $compile;
        this.scope = $scope;
        this.operationToCommonCritService = operationToCommonCritService;
        this.domain = operationtocommonrelationdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryInactiveCriterias = false;

        this.screenIsViewOnly = false;
        if (this.domain.accessType == "V") {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }

        this.originalGridData = [];
        this.operationToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];
        this.refreshMapSource();
        this.operationToCommonCritListGridConfig = this.getOperationToCommonCritGridConfig();
        this.gridcanupdate = !this.screenIsViewOnly;
        this.relationDataEdited = false;
        this.loadOpToCritList();
        var self = this;
        $scope.$on('OPERATION_RECORD_CHANGED', function(event, arg) {
            self.loadOpToCritList();
        });

        $scope.$on( 'tip:logout', () => {
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );
    }

    refreshMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.operationToCommonCritListGridData.slice(),
            "paginate": false
        });
    }

    getActiveInactiveCriterias() {
        this.loadOpToCritList();
    }

    loadOpToCritList() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        if ( this.domain.currentSelectedOperationRecord ) {
            let params = {
                "operation":    this.domain.currentSelectedOperationRecord.operationCode,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedOperationRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.usingChildren
            };
            this.operationToCommonCritService.getOperationToCommonCriteriaList( params ).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.operationToCommonCritListGridData = data.criteriaList;
                    for (let item of this.operationToCommonCritListGridData) {
                        item.critDesc = item.description;
                    }
                    this.originalGridData = angular.copy(this.operationToCommonCritListGridData);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.operationToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.operationToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                }
            });
        }
    }

    getOperationToCommonCritGridConfig() {
        const self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.operationToCommonCritService.getOperationToCommonCritListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            "pageSize": 10
        };
        gridConfig['height'] = 500;

        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.screenIsViewOnly,
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            if (self.operationToCommonCritListGridData && self.operationToCommonCritListGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.currentSelectedRecord;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.currentSelectedRecord = self.operationToCommonCritListGridData[0];
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (!this.relationDataEdited) {
                this.currentSelectedRecord = e.data;
            }
            this.changeSelectedRow();
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'criteriaCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.criteriaCode) {
                            container.append(`${options.data.criteriaCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.isNew && options.data.businessUnit == self.userData.businessUnit && !self.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openCommonCritGridFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.criteriaCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.relationDataEdited = true;
                                },
                            });
                        if (options.data.isNew && options.data.businessUnit == self.userData.businessUnit && !self.screenIsViewOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openCommonCritGridFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                } else if (col.dataField === 'warehouse') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.warehouse) {
                            container.append(`${options.data.warehouse} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openWarehouseFindFormModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.warehouse,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    let value = e.value ? e.value.toUpperCase() : '';
                                    value = (value.length > 8) ? value.substring(0, 8) : value;
                                    options.setValue(value);
                                    self.relationDataEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.screenIsViewOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openWarehouseFindFormModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                } else if (col.dataField === 'critCodeOrder') {
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.critCodeOrder,
                                "maxLength":      9,
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    self.relationDataEdited = true;
                                },
                            });
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if (!e.row) {
                return;
            }

            if (e.dataField == 'critCodeOrder') {
                e.editorOptions.maxLength = 10;
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.critCodeOrder = args.value;
                    self.relationDataEdited = true;
                };
            }
        };

        gridConfig.onEditingStart = (row) => {
            this.currentSelectedRecord = row.data;
            this.oldData = angular.copy(this.currentSelectedRecord);
            this.changeSelectedRow();
            if (this.currentSelectedRecord != row.data && this.relationDataEdited) {
                row.cancel = true;
            } else if (row.data.businessUnit != this.userData.businessUnit) {
                row.cancel = true;
            } else {
                row.cancel = false;
            }
            if (row.column && row.column.dataField && (row.column.dataField == 'revisedBy' || row.column.dataField == 'dateRevised' || row.column.dataField == 'originatingBusinessUnit' ||
            row.column.dataField == 'businessUnit' || row.column.dataField == 'critDesc')) {
                row.cancel = true;
            }
            if (row.column && row.column.dataField && row.column.dataField == 'criteriaCode' && !this.currentSelectedRecord.isNew) {
                row.cancel = true;
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.operationToCommonCritListGridContainer);
        dataGrid.selectRows(this.currentSelectedRecord, false);
    }

    oneIfNull(x) {
        if (x === null || x === undefined || x === '') {
            return 1;
        } else {
            return x;
        }
    }

    openCommonCritGridFindForm(index) {
        let dataGrid = getGridInstance(this.operationToCommonCritListGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = angular.copy(this.operationToCommonCritListGridData);
        this.oldRecord = this.locationGridKey;

        this.multiSelectCommonCritFindForm = false;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, 'IP', false);
    }

    commonCriteriaFindFormGridClickOK (selectedCriterias) {
        angular.element('#commonCriteriaQuery').modal('hide');

        if (!this.multiSelectCommonCritFindForm) {
            this.locationGridKey.criteriaCode = selectedCriterias[0].critCode;
            this.locationGridKey.critDesc = selectedCriterias[0].critDesc;
            // this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
            this.locationGridKey.businessUnit = this.userData.businessUnit;
            this.locationGridKey.originatingBusinessUnit = selectedCriterias[0].businessUnit;
            this.locationGridKey.rStatus = 'A';
            this.locationGridKey.operationCode = this.domain.currentSelectedOperationRecord.operationCode;
            this.relationNewRecord = true;
            this.relationDataEdited = true;
        } else {
            const newCriterias = [];
            const maxCritCodeOrder = this.getMaxCritCodeOrder();
            for (let i = 0;i < selectedCriterias.length ; i++) {
                let criteriaObj = {
                    "criteriaCode":            selectedCriterias[i].critCode,
                    "critDesc":                selectedCriterias[i].critDesc,
                    "critCodeOrder":           maxCritCodeOrder + 1 + i,
                    "originatingBusinessUnit": selectedCriterias[i].businessUnit,
                    "businessUnit":            this.userData.businessUnit,
                    "loginId":                 this.userData.loginId,
                    "operationCode":           this.domain.currentSelectedOperationRecord.operationCode
                };
                newCriterias.push(criteriaObj);
            }

            this.saveOperationToCommonCritList(newCriterias);
        }
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = angular.copy(this.operationToCommonCritListGridData);

        this.multiSelectCommonCritFindForm = true;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, 'IP', true);
    }

    clearFields() {
        this.commonCritDescription = "";
        this.commonCritCode = "";
    }

    closeCommonCritQueryModal() {
        this.clearFields();
    }

    commonCritGridClickCancel() {
        angular.element('#commonCriteriaQueryModal1').modal('hide');
    }

    saveOperationToCommonCritData() {
        if (this.currentSelectedRecord.criteriaCode) {
            this.saveOperationToCommonCrit(this.currentSelectedRecord);
        } else {
            this.warningMessage = this.vari[0].INVALID_CRITERIA_CODE;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveOperationToCommonCrit(row) {
        let params = {
            "operationCode":       this.domain.currentSelectedOperationRecord.operationCode,
            "criteriaCode":        row.criteriaCode.toUpperCase(),
            "critCodeOrder":       row.critCodeOrder ? row.critCodeOrder : null,
            "warehouse":           row.warehouse ? row.warehouse : null,
            "businessUnit":        this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedOperationRecord.businessUnit : this.userData.businessUnit,
            "loginId":             this.userData.loginId,
            "ipOperationToCritPk": row.ipOperationToCritPk ? row.ipOperationToCritPk : 0,
            "isNew":               row.isNew ? row.isNew : false
        };
        this.operationToCommonCritService.saveOperationToCommonCritData(params).then(data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.relationDataEdited = false;
                this.loadOpToCritList();
            }
        });
    }

    saveOperationToCommonCritList(selectedCriterias) {
        if (selectedCriterias && selectedCriterias.length > 0) {
            let params = {
                "opToCritList": selectedCriterias,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedOperationRecord.businessUnit : this.userData.businessUnit,
            };
            this.operationToCommonCritService.saveMultipleOperationToCommonCriteria(params).then(data => {
                if (data.message) {
                    let message = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadOpToCritList();
                }
            });
        }
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOperationToCommonCritData();
                }
            });
    }

    deleteOperationToCommonCritData() {
        let dataGrid = getGridInstance(this.operationToCommonCritListGridContainer);
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();

        selectedCriteriaRelationToBeDeactivated.forEach(crit => {
            crit.isDeleting = true;
        });

        if (selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params = {
                "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
                "criteriaCode":  selectedCriteriaRelationToBeDeactivated[0].criteriaCode,
                "businessUnit":  selectedCriteriaRelationToBeDeactivated[0].businessUnit,
                "warehouse":     selectedCriteriaRelationToBeDeactivated[0].warehouse,
                "loginId":       this.userData.loginId
            };
            this.operationToCommonCritService.deleteOperationToCommonCriteria(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.relationDataEdited = false;
                    this.loadOpToCritList();
                }
            });
        }
    }

    getMaxCritCodeOrder () {
        let maxCritCodeOrder = 0;
        for (let item of this.operationToCommonCritListGridData) {
            maxCritCodeOrder = Math.max(maxCritCodeOrder, this.oneIfNull(item.critCodeOrder));
        }
        return maxCritCodeOrder;
    }

    addOperationCommonCrit() {
        const newOperationToCommonCrit = {
            "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
            "businessUnit":  this.userData.businessUnit,
            "loginId":       this.userData.loginId,
            "isNew":         true
        };

        this.operationToCommonCritListGridData.push(newOperationToCommonCrit);
        this.refreshMapSource();
        this.currentSelectedRecord = newOperationToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    rowCancelChanges() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.operationToCommonCritListGridData = angular.copy(this.originalGridData);
        this.refreshMapSource();

        if (this.operationToCommonCritListGridData.length) {
            this.currentSelectedRecord = this.operationToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    openWarehouseFindFormModal() {
        angular.element('#warehouseQuery').modal('show');
        openWarehouseFindForm(this);
    }

    warehouseFindFormGridClickOK(rowData) {
        angular.element('#warehouseQuery').modal('hide');
        if (rowData) {
            this.currentSelectedRecord.warehouse = rowData.warehouse;
            this.relationDataEdited = true;
        }
    }
}

export default OperationToCommonCritController;
