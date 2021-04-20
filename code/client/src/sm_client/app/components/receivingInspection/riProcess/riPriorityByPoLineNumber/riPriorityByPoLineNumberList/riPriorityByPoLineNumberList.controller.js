// LINT_TAG 766C0B43805D15322C30B6829E35F7888E4DA1FE889F041AF4945225A1D2DC72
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

        this.domain.firstLoad = true;
    }

    loadData() {
        this.riPriorityByPoLineNumberGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riPriorityByPoLineNumberGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.setAccess();
        this.timeout(()=> {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        }, 300);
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
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e, true);

            if (self.domain.originalGridData && self.domain.originalGridData.length > 0) {
                if (self.domain.firstLoad) {
                    self.domain.firstLoad = false;
                    self.domain.originalGridDataResults = self.domain.mapSource.store()._array;

                    let keys = e.component.getSelectedRowKeys();
                    if ( keys.length == 0 && (self.domain.currentSelectedRecord == null || Object.keys(self.domain.currentSelectedRecord).length === 0) ) {
                        self.domain.currentRecordIndex = 0;
                        self.domain.currentSelectedRecord = angular.copy(self.domain.originalGridDataResults[0]);
                    } else  {
                        self.domain.currentRecordIndex = self.domain.originalGridDataResults.findIndex(row => self.domain.currentSelectedRecord && row.riPriorityPk == self.domain.currentSelectedRecord.riPriorityPk);
                    }

                    self.changeSelectedRow();
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.originalGridDataResults = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.originalGridDataResults = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }

            e.component.endUpdate();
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
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.findIndex(row => row.riPriorityPk == e.data.riPriorityPk);
                    this.changeSelectedRow();
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = angular.copy(e.selectedRowsData[0]);
                this.domain.currentRecordIndex = this.domain.originalGridDataResults.findIndex(row => row.riPriorityPk == e.selectedRowsData[0].riPriorityPk);
            } else {
                self.clearGridSelection();
            }
            superOnRowScroll(e);
        };

        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.riPriorityByPoLineNumberGridContainer);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.originalGridDataResults.findIndex(row => this.domain.currentSelectedRecord && row.riPriorityPk == this.domain.currentSelectedRecord.riPriorityPk);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.originalGridDataResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = angular.copy(this.domain.originalGridDataResults[0]);
            } else {
                this.clearGridSelection();
            }
        }

        this.changeSelectedRow();
    }
}

export default RiPriorityByPoLineNumberListController;
