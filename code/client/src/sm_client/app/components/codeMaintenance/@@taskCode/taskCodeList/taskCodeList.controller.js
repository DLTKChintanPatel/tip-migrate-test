// LINT_TAG 2617F4D42AAE3CE7E29C3BD5AC5E68C6953A8EF914355397210C4B4CC07C253D
'use strict';
import $log from 'hlog';
import TaskCodeController from '../taskCode.controller'
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    gridDoubleClick
} from './../../../grid/grid.controller';

class TaskCodeListController extends taskCodeController {
    constructor(taskCodeListService, dataService, $state, taskCodeDomain, $stateParams, $q, $scope, $location, $timeout, taskCodeService) {
        super("taskcodelist",taskCodeListService, dataService, $state, taskCodeDomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.taskCodeListService = taskCodeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.taskCodeService = taskCodeService;
        this.domain = taskCodeDomain;

        this.taskCodeGridContainer = this.enums.TASK_CODE_LIST_GRID_CONTAINER;
        this.taskCodeGenericName = this.enums.TASK_CODE_LIST_GENERIC_NAME;

        let self = this;

        this.taskCodeListData = [];

        $scope.$on('TASK_CODE_RECORD_CHANGED', function (event, arg) {
            self.loadData();
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_TASK_CODE_RECORD', function (event, arg) {
            self.changeSelectedRow();
        });
        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.originalGridData.slice(),
            paginate: false
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.taskCodeListData = this.domain.originalGridData;
        } else {
            this.taskCodeListData = [];
        }
        this.taskCodeGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.taskCodeGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.taskCodeListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.taskCodeGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.taskCodeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.taskCodeRowData) {
                        this.domain.currentSelectedRecord = self.taskCodeRowData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentTaskCodeGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentTaskCodeGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.currentTaskCodeGridResults[self.domain.currentRecordIndex]);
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
        gridConfig.stateStoring = initGridStateStoring(self, self.taskCodeGridContainer, self.taskCodeGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.taskCodeGridContainer, self.taskCodeGenericName, self.gridConfigList, self.vari[0]);
        };

        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.codemaintenance.taskcode.taskcodeformview');
            } else {
                this.domain.currentSelectedRecord = e.data
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
            }
        }

        return gridConfig;
    }
}

export default TaskCodeListController;
