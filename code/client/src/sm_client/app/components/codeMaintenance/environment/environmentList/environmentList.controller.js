// LINT_TAG 370FB99534356BA489307B5DA4A86C8FC24EAF7754834126208CC378503F73E1
'use strict';
import $log from 'hlog';
import EnvironmentController from '../environment.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from './../../../grid/grid.controller';

class EnvironmentListController extends EnvironmentController {
    constructor(environmentListService, dataService, $state, environmentDomain, $stateParams, $q, $scope, $location, $timeout, environmentService, messageDialogBoxService) {
        super("environmentList", environmentService, dataService, $state, environmentDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.environmentListService = environmentListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.environmentService = environmentService;

        this.environmentGridContainer = this.enums.ENVIRONMENT_LIST_GRID_CONTAINER;
        this.environmentGenericName = this.enums.ENVIRONMENT_LIST_GENERIC_NAME;

        let self = this;

        this.environmentListData = [];

        $scope.$on('ENVIRONMENT_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_ENVIRONMENT_RECORD', function (event, arg) {
            self.environmentListData = self.domain.originalGridData;
            self.loadData();
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.environmentListData = this.domain.originalGridData;
        } else {
            this.environmentListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.environmentListData.slice(),
            "paginate": false
        });
        this.environmentGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.environmentGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.environmentListService.getListGridColumns(this.vari[0]);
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
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.environmentGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.environmentRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.environmentRowData) {
                        this.domain.currentSelectedRecord = self.environmentRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentEnvironmentGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentEnvironmentGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.currentEnvironmentGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.environmentGridContainer, self.environmentGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.environmentGridContainer, self.environmentGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.codemaintenance.environment.environmentformview');
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default EnvironmentListController;
