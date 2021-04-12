// LINT_TAG FE72EF295CC33209278E1E14206CDDF4B91A21E982D3F9BF09D698397A32132
'use strict';
import $log from 'hlog';
import RiPriorityByPoLineNumberController from '../riPriorityByPoLineNumber.controller';
import GridController from './../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../grid/grid.controller';

class RiPriorityByPoLineNumberListController extends RiPriorityByPoLineNumberController {
    constructor(riPriorityByPoLineNumberListService, dataService, $state, riPriorityByPoLineNumberDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByPoLineNumberService, messageDialogBoxService) {
        super("riPriorityByPoLineNumberList", riPriorityByPoLineNumberService, dataService, $state, riPriorityByPoLineNumberDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByPoLineNumberListService = riPriorityByPoLineNumberListService;
        this.parentScope = $scope.$parent.$parent;

        this.riPriorityByPoLineNumberGridContainer = this.enums.RI_PRIORITY_BY_PO_LINE_NUMBER_GRID_CONTAINER;
        this.riPriorityByPoLineNumberGridGenericName = this.enums.RI_PRIORITY_BY_PO_LINE_NUMBER_GRID_GENERIC_NAME;
        let self = this;
        this.riPriorityByPoLineNumberListData = [];

        $scope.$on('RI_PRIORITY_BY_PO_LINE_NUMBER_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.riPriorityByPoLineNumberGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riPriorityByPoLineNumberGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.riPriorityByPoLineNumberListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.riPriorityByPoLineNumberGridContainer);

            self.domain.originalGridDataResults = self.domain.mapSource.store()._array;

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.riPriorityByPoLineNumberRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.riPriorityByPoLineNumberRowData) {
                        this.domain.currentSelectedRecord = self.riPriorityByPoLineNumberRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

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

        gridConfig.stateStoring = initGridStateStoring(self, self.riPriorityByPoLineNumberGridContainer, self.riPriorityByPoLineNumberGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.riPriorityByPoLineNumberGridContainer, self.riPriorityByPoLineNumberGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.riprioritybypolinenumber.riprioritybypolinenumberformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.scrollToSelectedListRow(e.component, self.domain.originalGridDataResults.indexOf(e.selectedRowsData[0]));
            }
        };

        return gridConfig;
    }
}

export default RiPriorityByPoLineNumberListController;
