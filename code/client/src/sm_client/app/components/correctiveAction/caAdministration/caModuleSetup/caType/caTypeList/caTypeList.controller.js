// LINT_TAG 1A4EFDD2E0AB6FDEDF27C878FA440BDC25C5239E3A993C7CFAB77639B4C58A2B
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller';
import GridController from './../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../../grid/grid.controller';

class CaTypeListController extends CaTypeController {
    constructor(caTypeListService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("caTypeList", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.caTypeListService = caTypeListService;
        this.parentScope = $scope.$parent.$parent;
        this.caTypeService = caTypeService;
        this.caTypeListGridContainer = this.enums.CA_TYPE_LIST_GRID_CONTAINER;
        this.caTypeListGenericName = this.enums.CA_TYPE_LIST_GRID_GENERIC_NAME;
        let self = this;

        this.scope.$on('CA_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.scope.$on('CA_SHOW_HISTORY_CHANGED', (event, arg) => {
            this.handleGridColumnOnCaShowHistoryChanged();
            this.caTypeFilter();
            $timeout(() => {
                getGridInstance(this.caTypeListGridContainer).refresh();
            }, 10);
        });

        this.domain.createMapSource();
        this.loadData();
    }

    handleGridColumnOnCaShowHistoryChanged () {
        let gridInstance = getGridInstance(this.caTypeListGridContainer);
        let state = gridInstance.state();
        let columns = this.caTypeListService.getCaTypeListCurrentGridColumns(this.vari[0]);
        if (this.domain.showHistory) {
            let additionalColumns = this.caTypeListService.getAdditionalGridColumnsForHistory(this.vari[0]);
            gridInstance.option("columns", [ ...columns, ...additionalColumns ]);
        } else {
            gridInstance.option("columns", columns);
        }
        gridInstance.state(state);
    }

    loadData() {
        this.caTypeListCurrentGridConfig = this.getCaTypeListCurrentGridConfig(this);
        if (this.domain.showHistory) {
            return;
        }
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.caTypeListService.getCaTypeCurrentList(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.caTypeList) {
                    let dateModifiedData = data.caTypeList.map(row => {
                        this.domain.convertDataForUi(row);

                        return row;
                    });
                    this.domain.caTypeGridOriginalData = dateModifiedData;
                } else {
                    this.domain.caTypeGridData = [];
                }
                this.caTypeFilter();
                this.domain.firstLoad = true;
            }
        });
    }

    getCaTypeListCurrentGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.caTypeListService.getCaTypeListCurrentGridColumns(this.vari[0]);
        if (this.domain.showHistory) {
            let additionalColumns = this.caTypeListService.getAdditionalGridColumnsForHistory(this.vari[0]);
            gridConfig.columns.push(...additionalColumns);
        }
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.export = {
            "enabled": true
        };
        // gridConfig.scrolling = {
        //     "mode": 'infinite'
        // };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.caTypeListGridContainer);

            if (this.domain.caTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                this.domain.firstLoad = false;
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.caTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.caTypeRowData) {
                        this.domain.currentSelectedRecord = self.caTypeRowData;
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.caTypeGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.caTypeGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.caTypeGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                    self.changeSelectedRow();
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                } else {
                    self.domain.currentRecordIndex = self.domain.caTypeGridResults.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex === -1 && self.domain.caTypeGridResults.length > 0) {
                        self.domain.currentRecordIndex = 0;
                        self.setRecord(self.domain.caTypeGridResults[self.domain.currentRecordIndex]);
                    }
                    self.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.caTypeListGridContainer, self.caTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.caTypeListGridContainer, self.caTypeListGenericName, self.caTypeListCurrentGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.catype.activation');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.caTypeGridResults.indexOf(e.data);
                    this.setScreenStatus();
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.caTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    caTypeFilter() {
        let previousLength = this.domain.caTypeGridData.length;
        this.domain.caTypeGridData = this.domain.caTypeGridOriginalData.filter(item => item.type.startsWith(this.domain.caTypeFilterValue));
        if (previousLength != this.domain.caTypeGridData.length) {
            let dataGrid = getGridInstance(this.caTypeListGridContainer);
            dataGrid.clearSelection();
            this.domain.currentSelectedRecord = {};
        }
        this.domain.createMapSource();
    }
}

export default CaTypeListController;