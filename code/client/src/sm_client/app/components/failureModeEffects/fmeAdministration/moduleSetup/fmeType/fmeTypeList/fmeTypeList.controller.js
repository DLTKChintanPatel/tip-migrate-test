// LINT_TAG 679D532A2C8FCA0716B935A0A8DC8CCFD4FE9BF3A53044CA08915660D5922B61
'use strict';

import FmeTypeController from '../fmeType.controller';
import GridController from './../../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from './../../../../../grid/grid.controller';

class FmeTypeListController extends FmeTypeController {
    constructor(fmeTypeListService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, fmeTypeService, messageDialogBoxService) {
        super("fmeTypeList", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.$state = $state;
        this.fmeTypeListService = fmeTypeListService;
        this.fmeTypeListGridContainer = this.enums.FME_TYPE_LIST_GRID_CONTAINER;
        this.fmeTypeListGenericName = this.enums.FME_TYPE_LIST_GRID_GENERIC_NAME;
        this.fmeTypeListCurrentGridConfig = this.getFmeTypeListCurrentGridConfig(this);

        this.isFilteredOrSorted = false;

        // if (!this.$state.previousState.name.includes("app.codemaintenance.countrycode")) {
        //     this.domain.clear();
        // }

        this.loadData();
        let self = this;

        this.scope.$on('FME_TYPE_RECORD_CHANGED', (event, arg) => {
            self.changeSelectedRow();
        });

        this.scope.$on('FME_SHOW_HISTORY_CHANGED', (event, arg) => {
            self.domain.createMapSource();
            getGridInstance(this.fmeTypeListGridContainer).refresh();
        });
    }

    compareByDisplayOrderIgnoringNull(displayOrder1, displayOrder2) {
        if (displayOrder1 === null) {
            return 1;
        }

        if (displayOrder2 === null) {
            return -1;
        }

        if (displayOrder1 === displayOrder2) {
            return 0;
        }

        return displayOrder1 < displayOrder2 ? -1 : 1;
    }

    sortGridDataByDisplayOrder() {
        this.domain.fmeTypeGridOriginalData.sort((fmeType1, fmeType2) => this.compareByDisplayOrderIgnoringNull(fmeType1.typeOrder, fmeType2.typeOrder));
        this.domain.fmeTypeGridData.sort((fmeType1, fmeType2) => this.compareByDisplayOrderIgnoringNull(fmeType1.typeOrder, fmeType2.typeOrder));
        this.domain.fmeTypeGridResults.sort((fmeType1, fmeType2) => this.compareByDisplayOrderIgnoringNull(fmeType1.typeOrder, fmeType2.typeOrder));
    }

    loadData() {
        if (!this.domain.showHistory) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.fmeTypeListService.getFmeTypeList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.fmeTypeList) {
                        let dateModifiedData = data.fmeTypeList.map(row => {
                            this.convertDataForUi(row);
                            row.dateModified = this.dateToFrmtDateDetailed(row.dateModified);
                            return row;
                        });
                        this.domain.fmeTypeGridOriginalData = angular.copy(dateModifiedData);
                        this.domain.fmeTypeGridData = angular.copy(dateModifiedData);
                        this.sortGridDataByDisplayOrder();
                        this.domain.createMapSource();
                    } else {
                        this.domain.fmeTypeGridData = [];
                    }
                    this.domain.firstLoad = true;
                }
            });
        }
    }

    getFmeTypeListCurrentGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.fmeTypeListService.getFmeTypeListCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.fmeTypeListGridContainer);
            if (this.domain.fmeTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    let fmeTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (fmeTypeRowData) {
                        self.setRecord(fmeTypeRowData);
                    }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow();
                }
                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.fmeTypeGridResults = self.domain.mapSource.store()._array.slice();
                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.domain.mapSource.load().done(function(items) {
                        self.domain.fmeTypeGridResults = items;
                        if (!self.domain.firstLoad) {
                            let oldCurrentRecordIndex = self.domain.currentRecordIndex;
                            let oldCurrentSelectedRecord = self.domain.currentSelectedRecord;
                            self.domain.currentRecordIndex = self.domain.fmeTypeGridResults.indexOf(self.domain.currentSelectedRecord);
                            if (self.domain.currentRecordIndex < 0) {
                                self.domain.currentRecordIndex = 0;
                                self.domain.currentSelectedRecord = null;
                            } else {
                                self.setRecord(self.domain.fmeTypeGridResults[self.domain.currentRecordIndex]);
                                if (self.domain.currentRecordIndex != oldCurrentRecordIndex || self.domain.currentSelectedRecord != oldCurrentSelectedRecord) {
                                    self.changeSelectedRow();
                                }
                            }
                        } else {
                            self.domain.firstLoad = false;
                        }
                    });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.fmeTypeListGridContainer, self.fmeTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.fmeTypeListGridContainer, self.fmeTypeListGenericName, self.fmeTypeListCurrentGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.$state.go('app.fmetype.fmetypeactivation');
                } else {
                    self.setRecord(e.data);
                    self.domain.currentRecordIndex = self.domain.fmeTypeGridResults.indexOf(e.data);
                    self.changeSelectedRow();
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.fmeTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
    }

    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }
}

export default FmeTypeListController;
