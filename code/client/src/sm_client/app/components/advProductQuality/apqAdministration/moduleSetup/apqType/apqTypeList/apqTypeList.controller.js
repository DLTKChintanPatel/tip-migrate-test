// LINT_TAG 6F517A7AACC823922E5CB675E25CBB9AEDD50732C0B4D12D6D0EAFC4F0A6AD72
'use strict';

import ApqTypeController from '../apqType.controller';
import GridController from './../../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from './../../../../../grid/grid.controller';

class ApqTypeListController extends ApqTypeController {
    constructor(apqTypeListService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, apqTypeService, messageDialogBoxService) {
        super("apqTypeList", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.$state = $state;
        this.apqTypeListService = apqTypeListService;
        this.apqTypeListGridContainer = this.enums.APQ_TYPE_LIST_GRID_CONTAINER;
        this.apqTypeListGenericName = this.enums.APQ_TYPE_LIST_GRID_GENERIC_NAME;
        this.apqTypeListCurrentGridConfig = this.getApqTypeListCurrentGridConfig(this);

        // if (!this.$state.previousState.name.includes("app.codemaintenance.countrycode")) {
        //     this.domain.clear();
        // }

        this.loadData();
        let self = this;

        this.scope.$on('APQ_TYPE_RECORD_CHANGED', (event, arg) => {
            self.changeSelectedRow();
        });

        this.scope.$on('APQ_SHOW_HISTORY_CHANGED', (event, arg) => {
            self.domain.createMapSource();
            getGridInstance(this.apqTypeListGridContainer).refresh();
        });
    }

    loadData() {
        if (this.domain.apqTypeGridData.length == 0 && !this.domain.showHistory) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.apqTypeListService.getApqTypeList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.apqTypeList) {
                        let dateModifiedData = data.apqTypeList.map(row => {
                            this.convertDataForUi(row);
                            row.dateModified = this.dateToFrmtDateDetailed(row.dateModified);
                            return row;
                        });
                        this.domain.apqTypeGridOriginalData = angular.copy(dateModifiedData);
                        this.domain.apqTypeGridData = angular.copy(dateModifiedData);
                        this.domain.createMapSource();
                    } else {
                        this.domain.apqTypeGridData = [];
                    }
                    this.domain.firstLoad = true;
                }
            });
        }
    }

    getApqTypeListCurrentGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.apqTypeListService.getApqTypeListCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.apqTypeListGridContainer);
            if (this.domain.apqTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    let apqTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (apqTypeRowData) {
                        self.setRecord(apqTypeRowData);
                    }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow();
                }
                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.apqTypeGridResults = self.domain.mapSource.store()._array;
                if (filter || sortOptions) {
                    self.domain.mapSource.load().done(function(items) {
                        self.domain.apqTypeGridResults = items;
                        if (!self.domain.firstLoad) {
                            let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                            if (newCurrentRecordIndex === -1) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.apqTypeGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            }
                        } else {
                            self.domain.firstLoad = false;
                        }
                    });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.apqTypeListGridContainer, self.apqTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.apqTypeListGridContainer, self.apqTypeListGenericName, self.apqTypeListCurrentGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.$state.go('app.apqtype.apqtypeactivation');
                } else {
                    self.setRecord(e.data);
                    self.domain.currentRecordIndex = self.domain.apqTypeGridResults.indexOf(e.data);
                    self.changeSelectedRow();
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.apqTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }
}

export default ApqTypeListController;