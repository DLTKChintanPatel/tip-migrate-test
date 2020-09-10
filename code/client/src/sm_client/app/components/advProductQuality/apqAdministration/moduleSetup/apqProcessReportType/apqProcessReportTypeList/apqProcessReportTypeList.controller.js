// LINT_TAG 3DEA19F51363A0A01B2BF703F08BC059AAE0BAC8D3A303D304ED4E14F76A476C
'use strict';
import $log from 'hlog';
import ApqProcessReportTypeController from '../apqProcessReportType.controller'
import GridController from './../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../../grid/grid.controller';

class ApqProcessReportTypeListController extends ApqProcessReportTypeController {
    constructor(apqProcessReportTypeListService, dataService, $state, apqProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, apqProcessReportTypeService, messageDialogBoxService) {
        super("apqProcessReportTypeList", apqProcessReportTypeService, dataService, $state, apqProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.apqProcessReportTypeListService = apqProcessReportTypeListService;
        this.parentScope = $scope.$parent.$parent;
        this.apqProcessReportTypeListGridContainer = this.enums.APQ_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER;
        this.apqProcessReportTypeListGridGenericName = this.enums.APQ_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME;
        let self = this;

        this.scope.$on('APQ_PROCESS_REPORT_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.loadData();
    }

    loadData() {
        this.apqProcessReportTypeListGridConfig = this.getApqProcessReportTypeListGridConfig(this);
        if (!this.domain.apqProcessReportTypeGridData || this.domain.apqProcessReportTypeGridData.length < 1) {
            let params = {
                businessUnit: this.userData.businessUnit
            }
            this.apqProcessReportTypeListService.getApqProcessReportList(params).then(data => {
                if(data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if(data.apqProcessReportList) {
                        let dateModifiedData = data.apqProcessReportList.map(row => {
                            this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.apqProcessReportTypeGridData = dateModifiedData;
                    } else {
                        this.domain.apqProcessReportTypeGridData = [];
                    }
                    this.domain.firstLoad = true;
                }
            });
        }
    }

    getApqProcessReportTypeListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.apqProcessReportTypeListService.getApqProcessReportTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.apqProcessReportTypeListGridContainer);

            if (this.domain.apqProcessReportTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.apqProcessReportTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.apqProcessReportTypeRowData) {
                        this.domain.currentSelectedRecord = self.apqProcessReportTypeRowData
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.apqProcessReportTypeGridResults = e.component.getVisibleRows().map(row => row.data);

                this.setIsReadOnlyValue();
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.apqProcessReportTypeListGridContainer, self.apqProcessReportTypeListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.apqProcessReportTypeListGridContainer, self.apqProcessReportTypeListGridGenericName, self.apqProcessReportTypeListGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.apqprocessreporttype.apqprocessreporttypegeneral');
            } else {
                this.domain.currentSelectedRecord = e.data
                this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                this.domain.currentRecordIndex = this.domain.apqProcessReportTypeGridResults.indexOf(e.data);
                this.changeSelectedRow();
                this.setIsReadOnlyValue();
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.apqProcessReportTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }
}

export default ApqProcessReportTypeListController;