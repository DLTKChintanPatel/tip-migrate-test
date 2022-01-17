// LINT_TAG 6BCDBDE05D0FEA895BB225DDE4966C519CE87F16D25A90E96B305D0078519A55
'use strict';
import $log from 'hlog';
import WarehouseController from '../warehouse.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
} from './../../../grid/grid.controller';

class WarehousePartNumberController extends WarehouseController {
    constructor(warehousePartNumberService, dataService, $state, warehouseDomain, $stateParams, $q, $scope, $location, $timeout, warehouseService, messageDialogBoxService) {
        super("warehousePartNumber", warehousePartNumberService, dataService, $state, warehouseDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.warehousePartNumberService = warehousePartNumberService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.warehouseService = warehouseService;
        this.dataService = dataService;
        this.warehouseGridContainer = this.enums.WAREHOUSE_PART_NUMBER_LIST_GRID_CONTAINER;
        this.warehouseGenericName = this.enums.WAREHOUSE_PART_NUMBER_LIST_GENERIC_NAME;

        let self = this;
        this.domain.defaultItemType = 'E';
        this.domain.warehousePartNumberData = [];

        $scope.$on('WAREHOUSE_RECORD_CHANGED', function (event, arg) {
            self.loadData();
        });
        $scope.$on('DELETE_WAREHOUSE_RECORD', function (event, arg) {
            self.loadData();
        });
        $scope.$on('SAVE_WAREHOUSE_CHANGES', this.savePartChanges.bind(this));
        $scope.$on('CANCEL_WAREHOUSE_CHANGES', function (event, arg) {
            self.onFilterChange();
        });

        this.selectedPartNumberRelations = [];
        this.loadData();
    }

    loadData() {
        if (!this.domain.currentSelectedRecord) return;
        let params = {
            "warehouse":    this.domain.currentSelectedRecord.warehouse,
            "businessUnit": this.userData.businessUnit
        };
        this.warehousePartNumberService.getWareHousePartNumberRelation(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warehousePartNumberWarningModal').modal('show');
            } else {
                if (data.warehouseItemRelationList) {
                    let modifiedData = data.warehouseItemRelationList.map(row => {
                        return row;
                    });
                    this.domain.unchangedWarehouseData = angular.copy(modifiedData);
                    this.domain.warehousePartNumberData = this.getFilteredData();
                } else {
                    this.domain.warehousePartNumberData = [];
                    this.domain.unchangedWarehouseData = [];
                }
                this.mapSource = new DevExpress.data.DataSource({
                    "store":    this.domain.warehousePartNumberData.slice(),
                    "paginate": false
                });
                this.warehouseGridConfig = this.getListGridConfig(this);
            }
        });
    }

    changePartSelectedRow() {
        let dataGrid = getGridInstance(this.warehouseGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedPartRelation, false);
    }

    isReadOnly() {
        let screenIsReadOnly =  this.domain.readOnly;
        if (!screenIsReadOnly && !this.domain.newRecord && this.domain.currentSelectedRecord) {
            screenIsReadOnly = (this.domain.currentSelectedRecord.rstatus === 'I' || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit));
        }
        return screenIsReadOnly;
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.warehousePartNumberService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };

        if (!this.readOnly) {
            gridConfig.editing = {
                "mode":          'row',
                "allowUpdating": true,
            };
        }

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.warehouseGridContainer);

            if (this.domain.warehousePartNumberData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.warehouseRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.warehouseRowData) {
                        this.domain.currentSelectedPartRelation = self.warehouseRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changePartSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentWarehouseRelationGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentWarehouseRelationGridResults = items;
                            if (!self.firstLoad) {
                                self.domain.currentPartRelationRecordIndex = 0;
                                self.setRelationRecord(self.domain.currentWarehouseRelationGridResults[self.domain.currentPartRelationRecordIndex]);
                                // selectedPartNumberRelations.push(self.domain.currentWarehouseRelationGridResults[self.domain.currentPartRelationRecordIndex]);
                                self.changePartSelectedRow();
                            } else {
                                self.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.warehouseGridContainer, self.warehouseGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.warehouseGridContainer, self.warehouseGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onSelectionChanged = (e) => {
            this.selectedPartNumberRelations = e.selectedRowsData;
        };

        let editEnabledColumns = [ "itemType", "traceByDateCode", "traceByTraceCode", "traceByHeatCode" ];
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns) => {
            superCustomizeColumns(columns);
            columns.forEach(function (column) {
                column.allowEditing = false;
                if (editEnabledColumns.includes(column.dataField)) {
                    column.allowEditing = true;
                }
            });
        };

        gridConfig.onEditingStart = (row) => {
            this.domain.currentSelectedPartRelation = row.data;
            this.domain.currentPartRelationRecordIndex = this.domain.warehousePartNumberData.indexOf(row.data);
            this.changePartSelectedRow();
        };

        gridConfig.onRowUpdated = (row) => {
            row.key.changed = true;
            this.domain.partNumberChanged = true;
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
        };

        return gridConfig;
    }

    setRelationRecord(record) {
        this.domain.currentSelectedPartRelation = record;
    }

    onFilterChange() {
        this.domain.partNumberChanged = false;
        this.domain.warehousePartNumberData = this.getFilteredData();
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.warehousePartNumberData.slice(),
            "paginate": false
        });
        getGridInstance(this.warehouseGridContainer).refresh();
    }

    savePartChanges() {
        const dataToSave = this.domain.warehousePartNumberData.filter(data => data.changed);
        dataToSave.forEach(data => {
            if (typeof (data.traceByHeatCode) === 'boolean') {
                data.traceByHeatCode = data.traceByHeatCode ? 'T' : 'F';
            }

            if (typeof (data.traceByTraceCode) === 'boolean') {
                data.traceByTraceCode = data.traceByTraceCode ? 'T' : 'F';
            }

            if (typeof (data.traceByDateCode) === 'boolean') {
                data.traceByDateCode = data.traceByDateCode ? 'T' : 'F';
            }
            delete data.changed;
        });
        let params = {
            "warehouseItemRelationList": dataToSave
        };

        this.warehousePartNumberService.updateWarehouseItemRelations(params).then(data => {
            if (data.success) {
                this.domain.partNumberChanged = false;
                dataToSave.forEach(data => {
                    this.updateOriginalData(data);
                });
                this.onFilterChange();
                this.clearDomainFlags();
            } else {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warehousePartNumberWarningModal').modal('show');
            }
        });
    }

    getFilteredData() {
        let clonedData = angular.copy(this.domain.unchangedWarehouseData);
        let regex = "";
        let filterParams = this.domain.partNumberFilter.toLowerCase();
        if (this.domain.partNumberFilter.includes("%")) {
            let wildCardRegEx = new RegExp('%', 'g');
            filterParams = filterParams.replace(wildCardRegEx, ".*");
            filterParams = "^" + filterParams + "$";
        }
        regex = new RegExp(filterParams);
        return clonedData.filter(row => {
            let regexTest = regex.test(row.partNumber.toLowerCase());
            let itemTypeTest = row.itemType == this.domain.defaultItemType;
            return regexTest && itemTypeTest;
        });
    }

    initializeMassUpdateData() {
        this.massUpdate = {
            "itemType":         'E',
            "traceByDateCode":  false,
            "traceByTraceCode": false,
            "traceByHeatCode":  false,
        };
    }

    openMassUpdateModal() {
        let dataGrid = getGridInstance(this.warehouseGridContainer);
        let selectedRowsData = dataGrid.getSelectedRowsData();
        if (selectedRowsData != null && selectedRowsData.length > 0) {
            this.initializeMassUpdateData();
            angular.element('#partNumberRelationMassUpdateModal').modal('show');
        } else {
            this.warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_ITEM_FORM_MASS_UPDATE;
            angular.element('#warehousePartNumberWarningModal').modal('show');
        }
    }

    massUpdateClickOk() {
        let dataGrid = getGridInstance(this.warehouseGridContainer);
        let selectedRowsData = dataGrid.getSelectedRowsData();
        let traceByHeatCode = this.massUpdate.traceByHeatCode ? 'T' : 'F';
        let traceByTraceCode = this.massUpdate.traceByTraceCode ? 'T' : 'F';
        let traceByDateCode = this.massUpdate.traceByDateCode ? 'T' : 'F';
        let itemType = this.massUpdate.itemType;
        let modifiedData = angular.copy(selectedRowsData);
        let params = {
            "traceByHeatCode":  traceByHeatCode,
            "traceByTraceCode": traceByTraceCode,
            "traceByDateCode":  traceByDateCode,
            "itemType":         itemType,
            "partNumber":       modifiedData.map(modifiedData => modifiedData.partNumber),
            "businessUnit":     this.userData.businessUnit,
            "warehouse":        this.domain.currentSelectedRecord.warehouse
        };

        this.warehousePartNumberService.updateWarehouseItemRelations(params).then(data => {
            if (data.success) {
                this.dataService.getCurrentDBTime().then(result => {
                    selectedRowsData.forEach(row => {
                        row.traceByHeatCode = traceByHeatCode;
                        row.traceByTraceCode = traceByTraceCode;
                        row.traceByDateCode = traceByDateCode;
                        row.itemType = itemType;
                        row.whoModified = this.userData.loginId;
                        row.dateModified = result.data.currentDate;
                        this.updateOriginalData(row);
                    });
                }).then(() => {
                    this.onFilterChange();
                });
            } else {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warehousePartNumberWarningModal').modal('show');
            }
        });
    }

    updateOriginalData(updatedData) {
        for (let i = 0; i < this.domain.unchangedWarehouseData.length; i++) {
            if (this.domain.unchangedWarehouseData[i].partNumber === updatedData.partNumber) {
                angular.merge(this.domain.unchangedWarehouseData[i], updatedData);
                break;
            }
        }
    }
}

export default WarehousePartNumberController;
