// LINT_TAG 213A5EE81698CD5EAEF7A58013ECF9698DA0F7476AE0A6B60AEDB67E3D2146C5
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
            'pageSize': 10
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.operationCodeListGridContainer);

            if (this.domain.operationCodeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedOperationRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.operationCodeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.operationCodeRowData) {
                        this.domain.currentSelectedOperationRecord = self.operationCodeRowData;
                        this.domain.commonOperationCheckbox = this.domain.currentSelectedOperationRecord.commonOperation == 'T';
                        this.domain.currentRecordIndex = this.domain.operationCodeGridData.indexOf(this.domain.currentSelectedOperationRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentOperationCodeGridResults = self.mapSource.store()._array;

                let self_ = this;
                if (filter || sortOptions) {
                    self_.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.domain.currentOperationCodeGridResults = items;
                            if (!self_.domain.firstLoad) {
                                self_.domain.currentRecordIndex = 0;
                                self_.setRecord(( self.domain.currentOperationCodeGridResults[self_.domain.currentRecordIndex]), self.parentScope);
                                self_.changeSelectedRow();
                            } else {
                                self_.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.domain.commonOperationCheckbox = this.domain.currentSelectedOperationRecord.commonOperation == 'T' ? true : false;
            // if (this.domain.currentSelectedOperationRecord.planNumber != null) {
            this.domain.deleteDisable = true;
            // } else {
            //     this.domain.deleteDisable = false;
            // }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
                        this.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedetails");
                    } else {
                        this.$state.go("app.operationcode.operationcodedetails");
                    }
                } else {
                    this.domain.currentSelectedOperationRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentOperationCodeGridResults.indexOf(e.data);
                    this.domain.commonOperationCheckbox = this.domain.currentSelectedOperationRecord.commonOperation == 'T' ? true : false;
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
        scrollToSelectedListRowByPageIndex(dataGrid, this.domain.currentRecordIndex);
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
}

export default OperationCodeListController;
