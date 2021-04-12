// LINT_TAG 287BC397197D78F755CDA6BE9C3FC74A6B112896E91AACB0EBD0F4048C4816B4
'use strict';
import $log from 'hlog';
import ncVoidController from '../ncVoid.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getAllSortOptions } from '../../grid/grid.controller';

class ncVoidListController extends ncVoidController {
    constructor(ncVoidListService, dataService, $state, ncvoiddomain, $stateParams, $q, $scope, $timeout) {
        super('ncVoidList', dataService, ncvoiddomain, ncVoidListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.ncVoidListService = ncVoidListService;

        this.ncVoidGridContainer = "ncVoidGridContainer";
        this.ncVoidGridConfig = this.getNcVoidGridConfig(this);

        var self = this;
        $scope.$on('NC_VOID_CHANGED', function () {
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
            this.domain.voidGridData = this.domain.originalGridData;
        }
    }

    getNcVoidGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncVoidListService.getListGridColumns(self.vari[0]);
        self.baseColumnCount = gridConfig.columns.length;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };
        gridConfig.height = 500;
        //gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.ncVoidGridContainer);
            if (self.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = getAllSortOptions(dataGrid);

                let lastSelectedRow = self.domain.currentVoidRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && self.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes(0);
                    self.selectedVoidGridData = e.component.getSelectedRowsData(0)[0];
                    if (self.selectedVoidGridData) {
                        self.domain.currentVoidIndex = 0;
                        self.setRecord(self.selectedVoidGridData);
                    }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.voidGridData = self.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.voidGridData = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentVoidRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentVoidIndex = 0;
                                    self.setRecord(self.domain.voidGridData[self.domain.currentVoidIndex]);
                                } else {
                                    self.domain.currentVoidIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab(e);
                } else {
                    self.domain.currentVoidIndex = self.domain.voidGridData.indexOf(e.data);
                    self.domain.currentVoidRecord = self.domain.voidGridData[self.domain.currentVoidIndex];
                    self.changeSelectedRow();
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

    changeSelectedRow() {
        $log.info("changeSelectedRow: ", this.domain.currentVoidIndex);
        let dataGrid = getGridInstance(this.ncVoidGridContainer);
        // this.scrollToListRow(dataGrid, this.domain.currentVoidIndex);
        // dataGrid.selectRows([ this.domain.currentVoidRecord ]);
        // dataGrid.repaintRows([ this.domain.currentVoidIndex ]);
        dataGrid.selectRows(this.domain.currentVoidRecord, false );
    }

    scrollToListRow(dataGrid, rowIndex) {
        $log.info("pageIndex:", dataGrid.pageIndex());
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            $log.info("pgSize: ", pgSize);
            let pageIndex = Math.floor(rowIndex / pgSize);
            $log.info("pageIndex:", pageIndex);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    warningClickOk() {
        angular.element('#warningMessNcVoidList').modal('hide');
    }

    navToFormViewTab() {
        this.navigateToPage("ncvoidform", null, false);
    }
}

export default ncVoidListController;
