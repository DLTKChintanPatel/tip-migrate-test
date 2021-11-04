// LINT_TAG 6F73F2C30433DD9D552071FD16C0BD7359CAED12CBA35BA1847073A61882F2F
'use strict';
import $log from 'hlog';
import { last } from 'lodash';
import CmProcessReportTypeController from '../cmProcessReportType.controller';
import GridController from './../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    getAllSortOptions
} from './../../../../../grid/grid.controller';

class CmProcessReportTypeListController extends CmProcessReportTypeController {
    constructor(cmProcessReportTypeListService, dataService, $state, cmProcessReportTypeDomain, $q, $scope, $timeout, cmProcessReportTypeService, messageDialogBoxService) {
        super("cmProcessReportTypeList", cmProcessReportTypeService, dataService, $state, cmProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.cmProcessReportTypeListService = cmProcessReportTypeListService;
        this.cmProcessReportTypeListGridContainer = this.enums.CM_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER;
        this.cmProcessReportTypeListGridGenericName = this.enums.CM_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME;
        this.cmProcessReportMapSource = null;
        this.filter = null;
        this.sortOptions = null;
        let self = this;
        this.setIsReadOnlyValue();

        this.scope.$on('CM_PROCESS_REPORT_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.cmProcessReportTypeListGridConfig = this.getCmProcessReportTypeListGridConfig(this);
        this.loadData();
    }

    loadData() {
        if (!this.domain.cmProcessReportTypeGridData || this.domain.cmProcessReportTypeGridData.length < 1) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.cmProcessReportTypeListService.getCmProcessReportList(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.cmProcessReportList) {
                        let dateModifiedData = data.cmProcessReportList.map(row => {
                            this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.cmProcessReportTypeGridData = dateModifiedData;
                    } else {
                        this.domain.cmProcessReportTypeGridData = [];
                    }
                    this.setMapSource();
                }
            });
        } else {
            this.setMapSource();
        }
    }

    getCmProcessReportTypeListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.cmProcessReportTypeListService.getCmProcessReportTypeListGridColumns(this.vari[0]);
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

            if (this.domain.cmProcessReportTypeGridData.length > 0) {
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && this.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes(0);
                    self.cmProcessReportTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.cmProcessReportTypeRowData) {
                        self.domain.currentSelectedRecordOriginalData = self.cmProcessReportTypeRowData;
                        self.domain.currentSelectedRecord = angular.copy(self.cmProcessReportTypeRowData);
                    }
                } else if (lastSelectedRow) {
                    let recordIndex = self.domain.cmProcessReportTypeGridResults.findIndex(row => row.cmRptType === self.domain.currentSelectedRecord.cmRptType);
                    if (recordIndex != -1) {
                        self.setRecord(self.domain.cmProcessReportTypeGridResults[recordIndex]);
                    }
                    self.changeSelectedRow();
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    if (self.cmProcessReportMapSource) {
                        self.cmProcessReportMapSource.filter(self.filter ? self.filter : null);
                        self.cmProcessReportMapSource.sort(self.sortOptions ? self.sortOptions : null);

                        self.domain.cmProcessReportTypeGridResults = self.cmProcessReportMapSource.store() ?
                            self.cmProcessReportMapSource.store()._array : [];

                        self.cmProcessReportMapSource.load().done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.cmProcessReportTypeGridResults = items;
                            let newCurrentRecordIndex = items.findIndex(row => row.cmRptType === self.domain.currentSelectedRecord.cmRptType);
                            self.domain.currentRecordIndex = newCurrentRecordIndex;
                            if (newCurrentRecordIndex === -1) {
                                self.domain.currentRecordIndex = 0;
                            }
                            self.setRecord(self.domain.cmProcessReportTypeGridResults[self.domain.currentRecordIndex]);
                        });
                    }
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.cmprocessreporttype.cmprocessreporttypegeneral');
                } else {
                    this.domain.currentRecordIndex = self.domain.cmProcessReportTypeGridResults.findIndex(row => row.cmRptType === e.data.cmRptType);
                    this.setRecord(self.domain.cmProcessReportTypeGridResults[self.domain.currentRecordIndex]);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.cmProcessReportTypeListGridContainer, self.cmProcessReportTypeListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.cmProcessReportTypeListGridContainer, self.cmProcessReportTypeListGridGenericName, self.cmProcessReportTypeListGridConfig, self.vari[0]);
        };
        return gridConfig;
    }

    setMapSource() {
        this.cmProcessReportMapSource = new DevExpress.data.DataSource({
            "store":    angular.copy(this.domain.cmProcessReportTypeGridData),
            "paginate": false
        });
        this.domain.cmProcessReportTypeGridResults = this.cmProcessReportMapSource.store()._array;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.cmProcessReportTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }
}

export default CmProcessReportTypeListController;