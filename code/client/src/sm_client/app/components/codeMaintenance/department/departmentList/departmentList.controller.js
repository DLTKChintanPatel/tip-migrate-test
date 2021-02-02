// LINT_TAG E2F1BBFF7BF37D31CD07B2063F0BB36F05A110BF08CD1386C5223AF229691064
'use strict';
import $log from 'hlog';
import DepartmentController from '../department.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    gridDoubleClick
} from './../../../grid/grid.controller';

class DepartmentListController extends DepartmentController {
    constructor(departmentListService, dataService, $state, departmentDomain, $stateParams, $q, $scope, $location, $timeout, departmentService) {
        super("departmentlist", departmentListService, dataService, $state, departmentDomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.departmentListService = departmentListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.departmentService = departmentService;
        this.domain = departmentDomain;

        this.departmentGridContainer = this.enums.DEPARTMENT_LIST_GRID_CONTAINER;
        this.departmentGenericName = this.enums.DEPARTMENT_LIST_GENERIC_NAME;

        let self = this;

        this.departmentListData = [];

        $scope.$on('DEPARTMENT_RECORD_CHANGED', function (event, arg) {
            self.loadData();
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_DEPARTMENT_RECORD', function (event, arg) {
            self.loadData();
            self.changeSelectedRow();
        });
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.departmentListData = this.domain.originalGridData;
        } else {
            this.departmentListData = [];
        }
        this.departmentGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.departmentGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.departmentListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.departmentGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.departmentRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.departmentRowData) {
                        this.domain.currentSelectedRecord = self.departmentRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentDepartmentGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentDepartmentGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.currentDepartmentGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.departmentGridContainer, self.departmentGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.departmentGridContainer, self.departmentGenericName, self.gridConfigList, self.vari[0]);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.codemaintenance.department.departmentformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };

        return gridConfig;
    }
}

export default DepartmentListController;
