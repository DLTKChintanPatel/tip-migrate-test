// LINT_TAG 64AD00398320DE21A831D23A35E6052AA5CEB71C7109BAB9DCD78E19E139F888
'use strict';
import $log from 'hlog';
import RiPriorityByPartNumberController from '../riPriorityByPartNumber.controller';
import GridController from './../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../grid/grid.controller';

class RiPriorityByPartNumberListController extends RiPriorityByPartNumberController {
    constructor(riPriorityByPartNumberListService, dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByPartNumberService, messageDialogBoxService) {
        super("riPriorityByPartNumberList", riPriorityByPartNumberService, dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByPartNumberListService = riPriorityByPartNumberListService;
        this.parentScope = $scope.$parent.$parent;

        this.riPriorityByPartNumberGridContainer = this.enums.RI_PRIORITY_BY_PART_NUMBER_GRID_CONTAINER;
        this.riPriorityByPartNumberGridGenericName = this.enums.RI_PRIORITY_BY_PART_NUMBER_GRID_GENERIC_NAME;
        let self = this;
        this.riPriorityByPartNumberListData = [];

        $scope.$on('RI_PRIORITY_BY_PART_NUMBER_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();

        this.domain.firstLoad = true;
    }

    loadData() {
        this.riPriorityByPartNumberGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riPriorityByPartNumberGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.setAccess();
        this.timeout(()=> {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        }, 300);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.riPriorityByPartNumberListService.getListGridColumns(this.vari[0]);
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

        gridConfig.stateStoring = initGridStateStoring(self, self.riPriorityByPartNumberGridContainer, self.riPriorityByPartNumberGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.riPriorityByPartNumberGridContainer, self.riPriorityByPartNumberGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.riprioritybypartnumber.riprioritybypartnumberformview');
                } else {
                    this.domain.currentSelectedRecord = angular.copy(e.data);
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
        let dataGrid = getGridInstance(this.riPriorityByPartNumberGridContainer);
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

export default RiPriorityByPartNumberListController;
