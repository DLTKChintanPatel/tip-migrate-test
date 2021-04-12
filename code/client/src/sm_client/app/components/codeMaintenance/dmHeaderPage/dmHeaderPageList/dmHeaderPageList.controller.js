// LINT_TAG 3AF10D9ED32ABD12DFA23A6C151FEDF7809D1533033335C9047C793B4D020688
'use strict';
import $log from 'hlog';
import DmHeaderPageController from '../dmHeaderPage.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../grid/grid.controller';

class DmHeaderPageListController extends DmHeaderPageController {
    constructor(dmHeaderPageListService, dataService, $state, dmHeaderPageDomain, $stateParams, $q, $scope, $location, $timeout, dmHeaderPageService, messageDialogBoxService) {
        super('dmHeaderPageList', dmHeaderPageService, dataService, $state, dmHeaderPageDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.dmHeaderPageListService = dmHeaderPageListService;
        this.parentScope = $scope.$parent.$parent;
        this.dmHeaderPageListGridContainer = this.enums.DM_HEADER_PAGE_LIST_GRID_CONTAINER;
        this.dmHeaderPageListGridGenericName = this.enums.DM_HEADER_PAGE_LIST_GRID_GENERIC_NAME;
        let self = this;

        this.scope.$on('DM_HEADER_PAGE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.dmHeaderPageListGridConfig = this.getDmHeaderPageListGridConfig(this);
        if (!this.domain.dmHeaderPageGridData || this.domain.dmHeaderPageGridData.length < 1) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dmHeaderPageListService.getDmProcessReportList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.dmProcessReportList) {
                        let dateModifiedData = data.dmProcessReportList.map(row => {
                            this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.dmHeaderPageGridData = dateModifiedData;
                    } else {
                        this.domain.dmHeaderPageGridData = [];
                    }
                    this.domain.createMapSource();
                    this.domain.firstLoad = true;
                }
            });
        }
    }

    getDmHeaderPageListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.dmHeaderPageListService.getDmHeaderPageListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.dmHeaderPageListGridContainer);

            if (this.domain.dmHeaderPageGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.dmHeaderPageRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.dmHeaderPageRowData) {
                        this.domain.currentSelectedRecord = self.dmHeaderPageRowData;
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.dmHeaderPageGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.dmHeaderPageGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.dmHeaderPageGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
                this.setIsReadOnlyValue();
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.dmHeaderPageListGridContainer, self.dmHeaderPageListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.dmHeaderPageListGridContainer, self.dmHeaderPageListGridGenericName, self.dmHeaderPageListGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.dmheaderpage.dmheaderpagegeneral');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.dmHeaderPageGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                    this.setIsReadOnlyValue();
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.dmHeaderPageListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }
}

export default DmHeaderPageListController;
