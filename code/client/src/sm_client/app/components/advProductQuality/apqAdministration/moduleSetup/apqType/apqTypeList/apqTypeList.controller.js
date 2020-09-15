// LINT_TAG 43CA3D877628E58D299548E4EE37B3F1969FAE6C90EDD6FAE27EB25BF391C092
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
        this.domain.createMapSource();
        this.loadData();
        let self = this;

        this.scope.$on('APQ_TYPE_RECORD_CHANGED', (event, arg) => {
            self.changeSelectedRow();
        });

        this.scope.$on('APQ_SHOW_HISTORY_CHANGED', (event, arg) => {
            getGridInstance(this.apqTypeListGridContainer).refresh();
        });
    }

    loadData() {
        this.apqTypeListCurrentGridConfig = this.getApqTypeListCurrentGridConfig(this);
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.apqTypeListService.getApqTypeList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.apqTypeList) {
                    // TODO: Check date type issue.
                    // let dateModifiedData = data.apqTypeList.map(row => {
                    //     this.domain.convertDataForUi(row);
                    //     return row;
                    // });
                    this.domain.apqTypeGridOriginalData = data.apqTypeList;
                } else {
                    this.domain.apqTypeGridData = [];
                }
                this.domain.firstLoad = true;
            }
        });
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
                    self.apqTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.apqTypeRowData) {
                        this.domain.currentSelectedRecord = self.apqTypeRowData;
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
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
        gridConfig.stateStoring = initGridStateStoring(this, this.apqTypeListGridContainer, this.apqTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.apqTypeListGridContainer, this.apqTypeListGenericName, this.apqTypeListCurrentGridConfig, this.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.apqtype.activation');
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                this.domain.currentRecordIndex = this.domain.apqTypeGridResults.indexOf(e.data);
                this.changeSelectedRow();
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