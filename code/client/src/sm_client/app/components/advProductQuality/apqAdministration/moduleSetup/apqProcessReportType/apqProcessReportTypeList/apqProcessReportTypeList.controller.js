// LINT_TAG 471FE363804C6724D28768D7A8E6109F04863C64F240ADD9E435CB5834BDF653
'use strict';
import $log from 'hlog';
import { last } from 'lodash';
import ApqProcessReportTypeController from '../apqProcessReportType.controller';
import GridController from './../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../../grid/grid.controller';

class ApqProcessReportTypeListController extends ApqProcessReportTypeController {
    constructor(apqProcessReportTypeListService, dataService, $state, apqProcessReportTypeDomain, $q, $scope, $timeout, apqProcessReportTypeService, messageDialogBoxService) {
        super("apqProcessReportTypeList", apqProcessReportTypeService, dataService, $state, apqProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.apqProcessReportTypeListService = apqProcessReportTypeListService;
        this.apqProcessReportTypeListGridContainer = this.enums.APQ_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER;
        this.apqProcessReportTypeListGridGenericName = this.enums.APQ_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME;
        this.apqProcessReportMapSource = null;
        this.firstLoad = true;
        this.filter = null;
        this.sortOptions = null;
        let self = this;
        this.setIsReadOnlyValue();

        this.scope.$on('APQ_PROCESS_REPORT_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.apqProcessReportTypeListGridConfig = this.getApqProcessReportTypeListGridConfig(this);
        this.loadData();
    }

    loadData() {
        if (!this.domain.apqProcessReportTypeGridData || this.domain.apqProcessReportTypeGridData.length < 1) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.apqProcessReportTypeListService.getApqProcessReportList(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.apqProcessReportList) {
                        let dateModifiedData = data.apqProcessReportList.map(row => {
                            this.convertDataForUi(row);
                            return row;
                        });
                        this.domain.apqProcessReportTypeGridData = dateModifiedData;
                    } else {
                        this.domain.apqProcessReportTypeGridData = [];
                    }
                    this.firstLoad = true;
                    this.setMapSource();
                }
            });
        } else {
            this.setMapSource();
        }
    }

    getApqProcessReportTypeListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.apqProcessReportTypeListService.getApqProcessReportTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);

            if (this.domain.apqProcessReportTypeGridData.length > 0) {
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && this.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes(0);
                    self.apqProcessReportTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.apqProcessReportTypeRowData) {
                        self.domain.currentSelectedRecordOriginalData = self.apqProcessReportTypeRowData;
                        self.domain.currentSelectedRecord = angular.copy(self.apqProcessReportTypeRowData);
                    }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow();
                }

                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    if (self.apqProcessReportMapSource) {
                        self.apqProcessReportMapSource.filter(self.filter ? self.filter : null);
                        self.apqProcessReportMapSource.sort(self.sortOptions ? self.sortOptions : null);

                        self.domain.apqProcessReportTypeGridResults = self.apqProcessReportMapSource.store() ?
                            self.apqProcessReportMapSource.store()._array : [];

                        if (self.filter || self.sortOptions) {
                            self.apqProcessReportMapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self.domain.apqProcessReportTypeGridResults = items;
                                    if (!self.firstLoad) {
                                        let newCurrentRecordIndex = items.findIndex(row => row.apqRptType === self.domain.currentSelectedRecord.apqRptType);
                                        if (newCurrentRecordIndex === -1) {
                                            self.domain.currentRecordIndex = 0;
                                            self.setRecord(self.domain.apqProcessReportTypeGridResults[self.domain.currentRecordIndex]);
                                            self.changeSelectedRow();
                                        } else {
                                            self.domain.currentRecordIndex = newCurrentRecordIndex;
                                            self.changeSelectedRow();
                                        }
                                    } else {
                                        self.firstLoad = false;
                                    }
                                });
                        }
                    }
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.apqProcessReportTypeListGridContainer, self.apqProcessReportTypeListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.apqProcessReportTypeListGridContainer, self.apqProcessReportTypeListGridGenericName, self.apqProcessReportTypeListGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.apqprocessreporttype.apqprocessreporttypegeneral');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.apqProcessReportTypeGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

    setMapSource() {
        this.apqProcessReportMapSource = new DevExpress.data.DataSource({
            "store":    angular.copy(this.domain.apqProcessReportTypeGridData),
            "paginate": false
        });
        this.domain.apqProcessReportTypeGridResults = this.apqProcessReportMapSource.store()._array;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.apqProcessReportTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }
}

export default ApqProcessReportTypeListController;