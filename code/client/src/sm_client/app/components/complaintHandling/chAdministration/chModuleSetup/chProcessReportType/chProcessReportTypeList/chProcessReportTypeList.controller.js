// LINT_TAG DC8907B4B301153B2380D975CF847C9E2F8887CE63FB47602A8456F1273B6148
'use strict';
import $log from 'hlog';
import ChProcessReportTypeController from '../chProcessReportType.controller';
import GridController from './../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../../grid/grid.controller';

class ChProcessReportTypeListController extends ChProcessReportTypeController {
    constructor(chProcessReportTypeListService, dataService, $state, chProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, chProcessReportTypeService, messageDialogBoxService) {
        super("chProcessReportTypeList", chProcessReportTypeService, dataService, $state, chProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.chProcessReportTypeListService = chProcessReportTypeListService;
        this.parentScope = $scope.$parent.$parent;
        this.chProcessReportTypeListGridContainer = this.enums.CH_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER;
        this.chProcessReportTypeListGridGenericName = this.enums.CH_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME;
        let self = this;

        this.scope.$on('CA_PROCESS_REPORT_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.chProcessReportTypeListGridConfig = this.getChProcessReportTypeListGridConfig(this);
        if (!this.domain.chProcessReportTypeGridData || this.domain.chProcessReportTypeGridData.length < 1) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "queryLbu":     this.showChildBUCheckBox()
            };
            this.chProcessReportTypeListService.getChProcessReportList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.chProcessReportList) {
                        let dateModifiedData = data.chProcessReportList.map(row => {
                            this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.chProcessReportTypeGridData = dateModifiedData;
                    } else {
                        this.domain.chProcessReportTypeGridData = [];
                    }
                    this.domain.createMapSource();
                    this.domain.firstLoad = true;
                }
            });
        }
    }

    getChProcessReportTypeListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.chProcessReportTypeListService.getChProcessReportTypeListGridColumns(this.vari[0]);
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
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.pageSize = 12;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.chProcessReportTypeListGridContainer);

            if (this.domain.chProcessReportTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.chProcessReportTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.chProcessReportTypeRowData) {
                        this.domain.currentSelectedRecord = self.chProcessReportTypeRowData;
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.chProcessReportTypeGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.chProcessReportTypeGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.chProcessReportTypeGridResults[self.domain.currentRecordIndex]);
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
        gridConfig.stateStoring = initGridStateStoring(self, self.chProcessReportTypeListGridContainer, self.chProcessReportTypeListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.chProcessReportTypeListGridContainer, self.chProcessReportTypeListGridGenericName, self.chProcessReportTypeListGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.chprocessreporttype.chprocessreporttypegeneral');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.chProcessReportTypeGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                    this.setIsReadOnlyValue();
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            superOnRowScroll(e);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.chProcessReportTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }
}

export default ChProcessReportTypeListController;