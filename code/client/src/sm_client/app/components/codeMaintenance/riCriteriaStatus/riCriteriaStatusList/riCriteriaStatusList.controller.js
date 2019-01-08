// LINT_TAG EB1E8ADFCC8D5E51B9F0686E45BD6EE345C5D03ADDC49692B7486AFBE2CF64B6
'use strict';
import $log from 'hlog';
import RiCriteriaStatusController from '../riCriteriaStatus.controller'
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class RiCriteriaStatusListController extends RiCriteriaStatusController {
    constructor(riCriteriaStatusListService, dataService, $state, riCriteriaStatusDomain, $stateParams, $q, $scope, $location, $timeout, riCriteriaStatusService, messageDialogBoxService) {
        super("riCriteriaStatusList", riCriteriaStatusService, dataService, $state, riCriteriaStatusDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.riCriteriaStatusListService = riCriteriaStatusListService;
        this.parentScope = $scope.$parent.$parent;
        this.riCriteriaStatusGridContainer = this.enums.RI_CRITERIA_STATUS_GRID_CONTAINER;
        this.riCriteriaStatusGridGenericName = this.enums.RI_CRITERIA_STATUS_GRID_GENERIC_NAME;
        let self = this;
        this.riCriteriaStatusListData = [];

        $scope.$on('RI_CRITERIA_STATUS_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.riCriteriaStatusGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riCriteriaStatusGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.riCriteriaStatusListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.riCriteriaStatusGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.riCriteriaStatusRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.riCriteriaStatusRowData) {
                        this.domain.currentSelectedRecord = self.riCriteriaStatusRowData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.originalGridDataResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.originalGridDataResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.originalGridDataResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
            this.setAccess();
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.riCriteriaStatusGridContainer, self.riCriteriaStatusGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.riCriteriaStatusGridContainer, self.riCriteriaStatusGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.codemaintenance.ricriteriastatus.ricriteriastatusformview');
            } else {
                this.domain.currentSelectedRecord = e.data
                this.setAccess();
                this.domain.currentRecordIndex = this.domain.originalGridDataResults.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default RiCriteriaStatusListController;
