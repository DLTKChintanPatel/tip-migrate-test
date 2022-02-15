// LINT_TAG BAD193753656F29FC7FC390E4EB3B93E87639954375F8D5B07B9D70409A356E0
'use strict';
import $log from 'hlog';
import CaProcessReportTypeController from '../caProcessReportType.controller';
import GridController from './../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../../grid/grid.controller';

class CaProcessReportTypeListController extends CaProcessReportTypeController {
    constructor(caProcessReportTypeListService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, caProcessReportTypeService, messageDialogBoxService) {
        super("caProcessReportTypeList", caProcessReportTypeService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.caProcessReportTypeListService = caProcessReportTypeListService;
        this.parentScope = $scope.$parent.$parent;
        this.caProcessReportTypeListGridContainer = this.enums.CA_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER;
        this.caProcessReportTypeListGridGenericName = this.enums.CA_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME;
        let self = this;

        this.scope.$on('CA_PROCESS_REPORT_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.caProcessReportTypeListGridConfig = this.getCaProcessReportTypeListGridConfig(this);
        if (!this.domain.caProcessReportTypeGridData || this.domain.caProcessReportTypeGridData.length < 1) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            if(this.showChildBUCheckBox()) {
                params.queryLbu = true;
            }
            this.caProcessReportTypeListService.getCaProcessReportList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.caProcessReportList) {
                        let dateModifiedData = data.caProcessReportList.map(row => {
                            this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.caProcessReportTypeGridData = dateModifiedData;
                    } else {
                        this.domain.caProcessReportTypeGridData = [];
                    }
                    this.domain.createMapSource();
                    this.domain.firstLoad = true;
                }
            });
        }
    }

    getCaProcessReportTypeListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.caProcessReportTypeListService.getCaProcessReportTypeListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.caProcessReportTypeListGridContainer);

            if (this.domain.caProcessReportTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.caProcessReportTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.caProcessReportTypeRowData) {
                        this.domain.currentSelectedRecord = self.caProcessReportTypeRowData;
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.caProcessReportTypeGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.caProcessReportTypeGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.caProcessReportTypeGridResults[self.domain.currentRecordIndex]);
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
        gridConfig.stateStoring = initGridStateStoring(self, self.caProcessReportTypeListGridContainer, self.caProcessReportTypeListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.caProcessReportTypeListGridContainer, self.caProcessReportTypeListGridGenericName, self.caProcessReportTypeListGridConfig, self.vari[0], false, gridConfig.columns);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.caprocessreporttype.caprocessreporttypegeneral');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.caProcessReportTypeGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                    this.setIsReadOnlyValue();
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.caProcessReportTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
    }

    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }
}

export default CaProcessReportTypeListController;