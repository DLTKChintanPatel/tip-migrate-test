// LINT_TAG 17D713C9478AE46633B5F146AB9B50B289702574D8C2F88412C3035BE9F2A7D9
'use strict';
import $log from 'hlog';
import ClauseToCommonRelation from '../riClauseToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openWarehouseFindForm } from '../../../common/warehouseFindForm/warehouseFindForm.controller';

class RiClauseToCommonCritController extends ClauseToCommonRelation {
    constructor(riClauseToCommonCritService, dataService, $state, riclausetocommonrelationdomain, $stateParams, $q, $scope, $compile, messageDialogBoxService) {
        super('riClauseToCommonCrit', dataService, riclausetocommonrelationdomain, riClauseToCommonCritService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.riClauseToCommonCritListGridContainer = 'riClauseToCommonCritListGridContainer';
        this.commonCritListGridContainer = 'commonCritListGridContainer';
        this.dataService = dataService;
        this.queryInactiveCriterias = false;
        this.isScreenReadOnly = false;
        this.$compile = $compile;
        this.scope = $scope;
        this.riClauseToCommonCritService = riClauseToCommonCritService;
        this.domain = riclausetocommonrelationdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.isScreenReadOnly = this.domain.accessType != 'E';
        this.originalGridData = [];
        this.riClauseToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];
        this.oldRecord = {};
        this.refreshMapSource();
        this.riClauseToCommonCritListGridConfig = this.getClauseToCommonCritGridConfig();
        this.gridcanupdate = !this.isScreenReadOnly;
        this.relationDataEdited = false;
        this.loadCommonCritList();
        var self = this;
        $scope.$on('CLAUSE_CHANGED', function(event, arg) {
            self.loadCommonCritList();
        });
    }

    refreshMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.riClauseToCommonCritListGridData.slice(),
            "paginate": false
        });
    }

    getActiveInactiveCriterias() {
        this.loadCommonCritList();
    }

    loadCommonCritList() {
        let currentClauseCode = this.domain.getCurrentClauseCodeData();
        if (currentClauseCode) {
            let params = {
                "clauseCode":   currentClauseCode.clauseCode,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? currentClauseCode.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.usingChildren
            };
            this.riClauseToCommonCritService.getRiClauseToCommonCritRelList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#clauseCritWarningModal').modal('show');
                } else {
                    this.riClauseToCommonCritListGridData = data.clauseToCommonCritList;
                    this.originalGridData = angular.copy(this.riClauseToCommonCritListGridData);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.riClauseToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.riClauseToCommonCritListGridData[0];
                        this.selectedRelationIndex = 0;
                        this.changeSelectedRow();
                    }
                }
            });
        }
    }

    getClauseToCommonCritGridConfig() {
        const self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.riClauseToCommonCritService.getClauseToCommonCritListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            "pageSize": 10
        };
        gridConfig['height'] = 500;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": 'vm.canEditRecord()',
        };
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.riClauseToCommonCritListGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            let lastSelectedRow = self.currentSelectedRecord;
            if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes(0);
            } else if (lastSelectedRow) {
                this.changeSelectedRow();
            }
            if (!this.isScreenReadOnly) {
                this.initDragging(e.element, this);
            }
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            this.mapSource.filter(filter ? filter : null);
            this.mapSource.sort(sortOptions ? sortOptions : null);
            this.domain.clauseCritList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);

                        self_.domain.clauseCritList = items;
                    });
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.relationDataEdited) {
                    this.currentSelectedRecord = e.data;
                }
                this.changeSelectedRow();
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if ((JSON.stringify(this.currentSelectedRecord) !== JSON.stringify( e.data)) && this.relationDataEdited) {
                e.cancel = true;
            } else {
                this.currentSelectedRecord = e.data;
                this.changeSelectedRow();
                e.cancel = false;
                this.oldRecord.amCommToCritPk = e.data.amCommToCritPk;
                this.gridDataCopyBeforeInserting = angular.copy(this.riClauseToCommonCritListGridData);
                if (e.column && e.column.dataField && (e.column.dataField != 'critCode' && e.column.dataField != 'warehouse')) {
                    e.cancel = true;
                } else if (e.data.businessUnit != this.userData.businessUnit) {
                    e.cancel = true;
                }
            }
        };
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('rowPrepared', e);
            if (e.rowType != 'data')
                return;
            e.rowElement.addClass('myRow').data('keyValue', e.key);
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
                        if (options.data.businessUnit == self.userData.businessUnit && self.canEditRecord()) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openCommonCritGridFindForm(${options.rowIndex})"></i>`)(self.scope));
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
                                },
                                "onFocusOut": (e) => {
                                    let value = e.component.option('value').toUpperCase();
                                    if (this.riClauseToCommonCritListGridData) {
                                        const currentCritCodes = this.riClauseToCommonCritListGridData.map(crit => crit.critCode);
                                        if (currentCritCodes.includes(value)) {
                                            this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                                            angular.element('#clauseCritWarningModal').modal('show');
                                        } else {
                                            if (options.data.critCode != value && (options.data.critCode != null && value != "")) {
                                                options.data.critCode = value;
                                                self.relationDataEdited = true;
                                            }
                                        }
                                    }
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && self.canEditRecord()) {
                            $(cellElement).css("position", "relative");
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
                        if (options.data.businessUnit == self.userData.businessUnit && self.canEditRecord()) {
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
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.warehouse = e.value ? e.value.toUpperCase() : '';
                                    self.relationDataEdited = true;
                                },
                                "onFocusOut": (e) => {
                                    let value = e.component.option('value') ? e.component.option('value').toUpperCase() : '';
                                    if (options.data.warehouse != value && (options.data.warehouse != null && value != "")) {
                                        options.data.warehouse = value;
                                        self.relationDataEdited = true;
                                    }
                                }
                            });

                        if (options.data.businessUnit == self.userData.businessUnit && self.canEditRecord()) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openWarehouseFindFormModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };
        gridConfig.onCellClick = (e) => {
            if ((!self.canEditRecord()) || (e.data && e.data.businessUnit != self.userData.businessUnit)) {
                e.component.columnOption("critCode", "allowEditing", false);
                e.component.columnOption("warehouse", "allowEditing", false);
            } else {
                e.component.columnOption("critCode", "allowEditing", true);
                e.component.columnOption("warehouse", "allowEditing", true);
            }
            // if (self.relationDataEdited == false) {
            //     self.selectedRelationIndex = self.riClauseToCommonCritListGridData.indexOf(e.data);
            //     e.component.selectRowsByIndexes(self.selectedRelationIndex);
            // } else {
            //     e.cancel = true;
            // }
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "critCode") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         const currentCritCodes = self.riClauseToCommonCritListGridData.map(crit => crit.critCode);
            //         if (currentCritCodes.includes(args.value)) {
            //             self.warningMessage = self.vari[0].DUPLICATE_CRITERIA_EXISTS;
            //             angular.element('#clauseCritWarningModal').modal('show');
            //         } else {
            //             e.row.data.critCode = args.value;
            //             self.relationDataEdited = true;
            //         }
            //     };
            // }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riClauseToCommonCritListGridContainer);
        dataGrid.selectRows(this.currentSelectedRecord, false);
    }

    initDragging($gridElement, self) {
        $gridElement.find('.myRow').draggable({
            "cursor": "move",
            "helper": 'clone',
            "start":  function(event, ui) {
                var $originalRow = $(this),
                    $clonedRow = ui.helper;
                var $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for (var i = 0; i < $originalRowCells.length; i++)
                    $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
                $clonedRow
                    .width($originalRow.width())
                    .addClass('drag-helper');
            }
        });
        $gridElement.find('.myRow').droppable({
            "drop": function(event, ui) {
                let draggingRowKey = ui.draggable.data("keyValue");
                let targetRowKey = $(event.target).data("keyValue");
                let draggingIndex = null;
                let targetIndex = null;
                draggingIndex = self.riClauseToCommonCritListGridData.indexOf(draggingRowKey);
                targetIndex = self.riClauseToCommonCritListGridData.indexOf(targetRowKey);
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.critCodeOrder;
                targetSequence = targetRowKey.critCodeOrder;
                var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                var moveTo = angular.copy(self.riClauseToCommonCritListGridData[targetIndex]);

                const changedCriterias = [];
                for (var dataIndex = 0; dataIndex < self.riClauseToCommonCritListGridData.length; dataIndex++) {
                    if ((self.riClauseToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (self.riClauseToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
                        self.riClauseToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                        changedCriterias.push(self.riClauseToCommonCritListGridData[dataIndex]);
                    }
                }
                self.riClauseToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
                self.riClauseToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
                changedCriterias.push(self.riClauseToCommonCritListGridData[targetIndex]);
                changedCriterias.push(self.riClauseToCommonCritListGridData[draggingIndex]);
                $gridElement.dxDataGrid("instance").refresh();
                $gridElement.dxDataGrid("instance").repaint();
                self.saveClauseToCommonCritList(changedCriterias);
            }
        });
    }

    openCommonCritGridFindForm(index) {
        let dataGrid = getGridInstance(this.riClauseToCommonCritListGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = angular.copy(this.riClauseToCommonCritListGridData);
        this.oldRecord = this.locationGridKey;

        this.multiSelectCommonCritFindForm = false;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, 'RI', false);
    }

    commonCriteriaFindFormGridClickOK (selectedCriterias) {
        angular.element('#commonCriteriaQuery').modal('hide');

        if (selectedCriterias && selectedCriterias.length) {
            if (!this.multiSelectCommonCritFindForm) {
                this.locationGridKey.critCode = selectedCriterias[0].critCode;
                this.locationGridKey.critDesc = selectedCriterias[0].critDesc;
                this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.locationGridKey.businessUnit = this.userData.businessUnit;
                this.locationGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                this.locationGridKey.rStatus = 'A';
                this.locationGridKey.clauseCode = this.domain.getCurrentClauseCodeData().clauseCode;
                this.relationNewRecord = true;
                this.relationDataEdited = true;
            } else {
                if (!this.isValidForMultipleInsert(selectedCriterias)) {
                    return;
                }
                const newCriterias = [];
                for (let i = 0;i < selectedCriterias.length ; i++) {
                    let criteriaObj = {
                        "critCode":         selectedCriterias[i].critCode,
                        "critDesc":         selectedCriterias[i].critDesc,
                        "critCodeOrder":    selectedCriterias[i].critCodeOrder,
                        "origBusinessUnit": selectedCriterias[i].businessUnit,
                        "businessUnit":     this.userData.businessUnit,
                        "clauseCode":       this.domain.getCurrentClauseCodeData().clauseCode,
                        "rStatus":          "A",
                        "isCreating":       true
                    };
                    newCriterias.push(criteriaObj);
                }

                this.saveClauseToCommonCritList(newCriterias);
            }
        }
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = angular.copy(this.riClauseToCommonCritListGridData);

        this.multiSelectCommonCritFindForm = true;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, 'RI', true);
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

    saveClauseToCommonCritData() {
        if (this.isValidToSave()) {
            this.saveClauseToCommonCritList([ this.currentSelectedRecord ]);
        }
    }

    saveClauseToCommonCritList(criteriaList) {
        let params = {
            "clauseToCommonCritList": criteriaList,
            "clauseCode":             this.domain.getCurrentClauseCodeData().clauseCode,
            "businessUnit":           this.userData.businessUnit
        };
        this.riClauseToCommonCritService.saveClauseToCommonCritData(params).then(data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#clauseCritWarningModal').modal('show');
            } else {
                this.relationDataEdited = false;
                this.loadCommonCritList();
            }
        });
    }

    activateClauseToCommonCritData() {
        let dataGrid = getGridInstance(this.riClauseToCommonCritListGridContainer);
        let selectedCriterias = dataGrid.getSelectedRowsData();
        let criteriasToBeActivated = [];
        for (let i = 0;i < selectedCriterias.length ; i++) {
            let criteriaObj = {
                "amCommToCritPk":   selectedCriterias[i].amCommToCritPk,
                "critCode":         selectedCriterias[i].critCode,
                "critDesc":         selectedCriterias[i].critDesc,
                "critCodeOrder":    selectedCriterias[i].critCodeOrder,
                "origBusinessUnit": selectedCriterias[i].origBusinessUnit,
                "businessUnit":     selectedCriterias[i].businessUnit,
                "clauseCode":       this.domain.getCurrentClauseCodeData().clauseCode,
                "rStatus":          "A"
            };
            criteriasToBeActivated.push(criteriaObj);
        }
        let params = {
            "clauseToCommonCritList": criteriasToBeActivated,
            "clauseCode":             this.domain.getCurrentClauseCodeData().clauseCode,
            "businessUnit":           this.userData.businessUnit
        };
        this.riClauseToCommonCritService.saveClauseToCommonCritData(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#clauseCritWarningModal').modal('show');
            } else {
                this.relationDataEdited = false;
                this.loadCommonCritList();
            }
        });
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivateClauseToCommonCritData();
                }
            });
    }

    deactivateClauseToCommonCritData() {
        let dataGrid = getGridInstance(this.riClauseToCommonCritListGridContainer);
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();
        selectedCriteriaRelationToBeDeactivated.forEach(crit => {
            crit.isDeleting = true;
        });

        if (selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params = {
                "clauseToCommonCritList": selectedCriteriaRelationToBeDeactivated,
                "clauseCode":             this.domain.getCurrentClauseCodeData().clauseCode,
                "businessUnit":           this.userData.businessUnit
            };
            this.riClauseToCommonCritService.saveClauseToCommonCritData(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#clauseCritWarningModal').modal('show');
                } else {
                    this.relationDataEdited = false;
                    this.loadCommonCritList();
                }
            });
        }
    }

    addClauseCommonCrit() {
        const newClauseToCommonCrit = {
            "critCode":         '',
            "critDesc":         '',
            "critCodeOrder":    '',
            "origBusinessUnit": this.userData.businessUnit,
            "amCommToCritPk":   0,
            "businessUnit":     this.userData.businessUnit,
            "clauseCode":       this.domain.getCurrentClauseCodeData().clauseCode,
            "rStatus":          "A",
            "isCreating":       true
        };

        this.riClauseToCommonCritListGridData.push(newClauseToCommonCrit);
        this.refreshMapSource();
        this.currentSelectedRecord = newClauseToCommonCrit;
        this.selectedRelationIndex = this.riClauseToCommonCritListGridData.length - 1;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.refreshGrid();
    }

    rowCancelChanges() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.riClauseToCommonCritListGridData = angular.copy(this.originalGridData);
        this.refreshMapSource();

        if (this.riClauseToCommonCritListGridData.length) {
            this.selectedRelationIndex = 0;
            this.currentSelectedRecord = this.riClauseToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    openWarehouseFindFormModal(index) {
        let dataGrid = getGridInstance(this.riClauseToCommonCritListGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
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

    canEditRecord() {
        let currentClauseCode = this.domain.getCurrentClauseCodeData();
        return !this.isScreenReadOnly && !this.objectIsEmpty(currentClauseCode) && currentClauseCode.RStatus === "A";
    }

    refreshGrid() {
        let dataGrid = getGridInstance(this.riClauseToCommonCritListGridContainer);
        dataGrid.refresh();
    }

    isValidToSave() {
        if (this.isNullOrEmptyString(this.currentSelectedRecord.critCode)) {
            let warningMessage = this.vari[0].ENTER_VALID_COMMON_CRITERIA;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        if (this.riClauseToCommonCritListGridData.map(item => {
            return item.critCode;
        }).indexOf(this.currentSelectedRecord.critCode) != this.riClauseToCommonCritListGridData.map(item => {
            return item.critCode;
        }).lastIndexOf(this.currentSelectedRecord.critCode)) {
            let warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    isValidForMultipleInsert(relationList) {
        if (relationList.length == 0) {
            return false;
        }

        let exist = relationList.some(item => this.riClauseToCommonCritListGridData.some(item2 => item2.critCode == item.critCode));
        if (exist) {
            let warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }
}

export default RiClauseToCommonCritController;