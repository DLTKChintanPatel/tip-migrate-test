// LINT_TAG B0A33A1D13B8E33A8441F0E9DA18DBF20A9B0E68C6F7834DE6B93131163FEFEE
'use strict';
import $log from 'hlog';
import MDTaskCodeController from '../mdTaskCode.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class MDTaskCodeListController extends MDTaskCodeController {
    constructor(mdTaskCodeListService, dataService, $state, mdTaskCodeDomain, $stateParams, $q, $scope, $timeout, $location, mdTaskCodeService, messageDialogBoxService) {
        super('mdTaskCodeList', dataService, mdTaskCodeDomain, mdTaskCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.mdTaskCodeListService = mdTaskCodeListService;
        this.parentScope = $scope.$parent.$parent.vm;

        this.taskCodeGridContainer = this.enums.TASK_CODE_GRID_CONTAINER;
        this.taskCodeGridGenericName = this.enums.TASK_CODE_GRID_GENERIC_NAME;

        let self = this;

        $scope.$on('RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.domain.disableNavigation = false;
        this.domain.disableDelete = false;
        this.loadData();
    }

    loadData() {
        this.taskCodeGridConfig = this.getListGridConfigs(this);
        this.firstLoad = true;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.taskCodeGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false).then(() => {
            this.timeout(() => {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
            }, 300);
        });
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.mdTaskCodeListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.taskCodeGridContainer);

            if (this.domain.originalGridData.length > 0 && this.firstLoad) {
                this.firstLoad = false;
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.taskCodeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.taskCodeRowData) {
                        this.domain.currentSelectedRecord = self.taskCodeRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.originalGridDataResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.originalGridDataResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.originalGridDataResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
            this.setAccess();
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.taskCodeGridContainer, self.taskCodeGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.taskCodeGridContainer, self.taskCodeGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.codemaintenance.mdtaskcode.mdtaskcodeformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.indexOf(e.data);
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

export default MDTaskCodeListController;
