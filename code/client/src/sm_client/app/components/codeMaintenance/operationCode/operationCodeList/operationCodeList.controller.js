// LINT_TAG E8FCFB1DEB711BFCE0752F0898998C2E7723DBACE1C4C931A2D8D94701DED975
'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, scrollToSelectedListRowByPageIndex } from '../../../grid/grid.controller';

class OperationCodeListController extends OperationCodeController {
    constructor(operationCodeListService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout, operationCodeQueryService, mdManufacturingPlanDomain, messageDialogBoxService ) {
        super('operationCodeList', dataService, operationcodedomain, operationCodeListService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService, $timeout, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.operationCodeListService = operationCodeListService;
        this.domain = operationcodedomain;
        this.operationCodeQueryService = operationCodeQueryService;
        this.qyeryButton = false;
        this.scope = $scope;
        this.timeout = $timeout;
        this.operationCodeListGridContainer = this.enums.OPERATION_CODE_LIST_GRID_CONTAINER;
        this.operationCodeListGenericName = this.enums.OPERATION_CODE_LIST_GENERIC_NAME;
        this.operationCodeListGridCanEdit = false;
        this.operationCodeListGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = false;
        let self1 = this;
        this.filter = null;
        this.sortOptions = null;
        this.domain.firstLoad = true;

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });
        $scope.$on('OPERATION_RECORD_CHANGED', function (event, arg) {
            self1.changeSelectedRow();
        });
        $scope.$on('PLAN_ADDED_TO_OPERATION_CODE', function(event, arg) {
            self1.loadData();
        });
        $scope.$on('MANUFACTURING_PLAN_RECORD_CHANGED', function(event, arg) {
            self1.domain.clearDomain();
            self1.loadData();
        });
        $scope.$on('REFRESH_OPERATION_CODE_LIST', function(event, arg) {
            self1.domain.clearDomain();
            self1.getOperationCodeForPlan();
        });
        $scope.$on('CHANGE_CURRENT_PLAN', function(event, arg) {
            self1.filterChange(self1);
        });

        if (!this.$state.current.name.includes("app.operationcode")) {
            if (!this.$state.previousState.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
                this.domain.clearDomain();
            }
        } else if (!this.$state.previousState.name.includes("app.operationcode")) {
            this.domain.clearDomain();
        }
        this.loadData();
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.operationCodeGridData,
            "paginate": false
        });
        if (!this.domain.gridSettings) {
            this.domain.gridSettings = {};
        }
    }

    loadData() {
        if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
            if (this.domain.operationCodeGridData && this.domain.operationCodeGridData.length < 1) {
                this.getOperationCodeForPlan();
            } else {
                this.operationCodeListGridData = this.domain.operationCodeGridData;
            }
        } else if (this.domain.operationCodeGridData) {
            this.operationCodeListGridData = this.domain.operationCodeGridData;
        } else {
            this.operationCodeListGridData = [];
        }

        this.operationCodeListGridConfig = this.listGetGridConfig(this);
    }

    getOperationCodeForPlan() {
        let params = {
            "planNumber":   this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber,
            "planRevision": this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision,
            "businessUnit": this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit,
            "rStatus":      "A"
        };
        this.operationCodeQueryService.getOperationCodeQueryResult(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#operationCodeQueryWarningModal").modal("show");
            } else {
                if (data.operationCodeList) {
                    this.domain.operationCodeGridData = data.operationCodeList;
                } else {
                    this.domain.operationCodeGridData = [];
                }
                this.mapSource = new DevExpress.data.DataSource({
                    "store":    this.domain.operationCodeGridData,
                    "paginate": false
                });
                this.operationCodeListGridData = this.domain.operationCodeGridData;
                this.domain.firstLoad = true;
                this.domain.currentSelectedOperationRecord = {};
            }
        });
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.operationCodeListService.getListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['export'] = {
            "enabled": true
        };
        gridConfig['scrolling'] = {
            "mode": 'virtual'
        };
        gridConfig['height'] = 500;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results',
        };

        gridConfig['paging'] = {
            "pageSize": 10
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);

            if (self.domain.operationCodeGridData && self.domain.operationCodeGridData.length > 0) {
                if (self.domain.firstLoad) {
                    if (!self.objectIsEmpty(self.domain.gridSettings)) {
                        e.component.state(self.domain.gridSettings);
                    }
                    self.domain.firstLoad = false;
                    self.domain.currentOperationCodeGridResults = self.mapSource.store()._array;

                    let keys = e.component.getSelectedRowKeys();

                    if ( keys.length == 0 && self.objectIsEmpty(self.domain.currentSelectedOperationRecord)) {
                        self.domain.currentRecordIndex = 0;
                        self.domain.currentSelectedOperationRecord = angular.copy(self.domain.currentOperationCodeGridResults[0]);
                        self.domain.commonOperationCheckbox = this.domain.currentSelectedOperationRecord.commonOperation == 'T';
                    } else  {
                        self.domain.currentRecordIndex = self.domain.currentOperationCodeGridResults.findIndex(row =>
                            self.domain.currentSelectedOperationRecord
                                && row.operationCode == self.domain.currentSelectedOperationRecord.operationCode
                                && row.planNumber == self.domain.currentSelectedOperationRecord.planNumber
                                && row.planRevision == self.domain.currentSelectedOperationRecord.planRevision);
                    }

                    self.changeSelectedRow();
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.currentOperationCodeGridResults = self.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.currentOperationCodeGridResults = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }

            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig['onSelectionChanged'] = (e) => {
            self.domain.deleteDisable = true;
            if (e.selectedRowsData.length > 0) {
                self.domain.gridSettings.selectedRowKeys = e.selectedRowsData;
                self.domain.currentSelectedOperationRecord = angular.copy(e.selectedRowsData[0]);
                self.domain.currentRecordIndex = self.domain.currentOperationCodeGridResults.findIndex(row =>
                    self.domain.currentSelectedOperationRecord
                        && row.operationCode == self.domain.currentSelectedOperationRecord.operationCode
                        && row.planNumber == self.domain.currentSelectedOperationRecord.planNumber
                        && row.planRevision == self.domain.currentSelectedOperationRecord.planRevision);
                self.domain.commonOperationCheckbox = self.domain.currentSelectedOperationRecord.commonOperation == 'T' ? true : false;
            } else {
                self.clearGridSelection();
            }
            superOnRowScroll(e);
        };

        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    if (self.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
                        self.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedetails");
                    } else {
                        self.$state.go("app.operationcode.operationcodedetails");
                    }
                } else {
                    self.domain.currentSelectedOperationRecord = angular.copy(e.data);
                    self.domain.currentRecordIndex = self.domain.currentOperationCodeGridResults.findIndex(row =>
                        self.domain.currentSelectedOperationRecord
                            && row.operationCode == self.domain.currentSelectedOperationRecord.operationCode
                            && row.planNumber == self.domain.currentSelectedOperationRecord.planNumber
                            && row.planRevision == self.domain.currentSelectedOperationRecord.planRevision);
                    self.domain.commonOperationCheckbox = self.domain.currentSelectedOperationRecord.commonOperation == 'T' ? true : false;
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig['stateStoring'] = initGridStateStoring(self, self.operationCodeListGridContainer, self.operationCodeListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.operationCodeListGridContainer, self.operationCodeListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.operationCodeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedOperationRecord, false);
        this.timeout(()=> {
            scrollToSelectedListRowByPageIndex(dataGrid, this.domain.currentRecordIndex);
        }, 300);
    }

    filterChange(self) {
        if (!self) {
            self = this;
        }

        let opFilter = null;
        let comboFilter = [];

        if (self.domain.showCurrentOperationSelected) {
            if (self.mdManufacturingPlanDomain.currentSelectedRecord) {
                let currentOp = self.mdManufacturingPlanDomain.currentSelectedRecord;
                opFilter = [
                    [ "planNumber", "=", currentOp.planNumber ],
                    [ "planRevision", "=", currentOp.planRevision ]
                ];
                comboFilter.push(opFilter);
            }
        }

        let dataGrid = getGridInstance(this.operationCodeListGridContainer);
        if (dataGrid && comboFilter.length > 0) {
            dataGrid.filter(comboFilter);
        } else if (dataGrid && comboFilter.length == 0) {
            dataGrid.clearFilter();
        }
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedOperationRecord = null;
        let dataGrid = getGridInstance(this.operationCodeListGridContainer);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.currentOperationCodeGridResults.findIndex(row =>
            this.domain.currentSelectedOperationRecord
                && row.operationCode == this.domain.currentSelectedOperationRecord.operationCode
                && row.planNumber == this.domain.currentSelectedOperationRecord.planNumber
                && row.planRevision == this.domain.currentSelectedOperationRecord.planRevision);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.currentOperationCodeGridResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedOperationRecord = angular.copy(this.domain.currentOperationCodeGridResults[0]);
                this.domain.commonOperationCheckbox = this.domain.currentSelectedOperationRecord.commonOperation == 'T';
            } else {
                this.clearGridSelection();
            }
        }

        this.changeSelectedRow();
    }
}

export default OperationCodeListController;
