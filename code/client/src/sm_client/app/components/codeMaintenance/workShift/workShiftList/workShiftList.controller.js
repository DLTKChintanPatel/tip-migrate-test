// LINT_TAG 7BD26EED384C2F1D1A23E67E65CC47739F82331F68DF5539E5FC05476D3A00A3
'use strict';
import $log from 'hlog';
import WorkShiftController from '../workShift.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    gridDoubleClick
} from './../../../grid/grid.controller';

class WorkShiftListController extends WorkShiftController {
    constructor(workShiftListService, dataService, $state, workShiftDomain, $stateParams, $q, $scope, $location, $timeout, workShiftService) {
        super("workShiftList", workShiftListService, dataService, $state, workShiftDomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.timeout = $timeout;
        this.workShiftListService = workShiftListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.workShiftService = workShiftService;

        this.workShiftGridContainer = this.enums.WORK_SHIFT_LIST_GRID_CONTAINER;
        this.workShiftGenericName = this.enums.WORK_SHIFT_LIST_GENERIC_NAME;

        let self = this;

        this.workShiftListData = [];

        $scope.$on('WORK_SHIFT_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
            self.timeout(() => {
                getGridInstance(self.workShiftGridContainer).refresh();
            }, 0);
        });
        $scope.$on('DELETE_WORK_SHIFT_RECORD', function (event, arg) {
            self.workShiftListData = self.domain.originalGridData;
            self.changeSelectedRow();
            self.timeout(() => {
                getGridInstance(self.workShiftGridContainer).refresh();
            }, 0);
        });
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.workShiftListData = angular.copy(this.domain.originalGridData);
        } else {
            this.workShiftListData = [];
        }
        if (!this.workShiftGridConfig) {
            this.workShiftGridConfig = this.getListGridConfig(this);
        }
        this.timeout(() => {
            getGridInstance(this.workShiftGridContainer).refresh();
        }, 0);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.workShiftGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.domain.currentRowIndex = dataGrid.getRowIndexByKey(this.domain.currentSelectedRecord);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.workShiftListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.workShiftGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.workShiftRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.workShiftRowData) {
                        this.domain.currentSelectedRecord = self.workShiftRowData;
                        this.changeSelectedRow();
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentWorkShiftGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentWorkShiftGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.domain.currentSelectedRecord = self.domain.currentWorkShiftGridResults[self.domain.currentRecordIndex];
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.workShiftGridContainer, self.workShiftGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.workShiftGridContainer, self.workShiftGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.codemaintenance.workshift.workshiftformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };

        return gridConfig;
    }
}

export default WorkShiftListController;
