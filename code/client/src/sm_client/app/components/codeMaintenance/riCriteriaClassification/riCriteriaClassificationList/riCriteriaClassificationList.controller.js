// LINT_TAG 754B2E6C62AADC889B54DBDDFC0F275024BC108CBAE596F1DED900A2BBF3A058
'use strict';
import $log from 'hlog';
import RiCriteriaClassificationController from '../riCriteriaClassification.controller'
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class RiCriteriaClassificationListController extends RiCriteriaClassificationController {
    constructor(riCriteriaClassificationListService, dataService, $state, riCriteriaClassificationDomain, $stateParams, $q, $scope, $location, $timeout, riCriteriaClassificationService, messageDialogBoxService) {
        super("riCriteriaClassificationList", riCriteriaClassificationService, dataService, $state, riCriteriaClassificationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        let self = this;
        this.scope = $scope;
        this.location = $location;
        this.riCriteriaClassificationListService = riCriteriaClassificationListService;
        this.parentScope = $scope.$parent.$parent;
        this.riCriteriaClassificationGridContainer = this.enums.RI_CRITERIA_CLASSIFICATION_GRID_CONTAINER;
        this.riCriteriaClassificationGridGenericName = this.enums.RI_CRITERIA_CLASSIFICATION_GRID_GENERIC_NAME;
        this.riCriteriaClassificationListData = [];

        $scope.$on('RI_CRITERIA_CLASSIFICATION_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.riCriteriaClassificationGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riCriteriaClassificationGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.riCriteriaClassificationListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.riCriteriaClassificationGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.riCriteriaClassificationRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.riCriteriaClassificationRowData) {
                        this.domain.currentSelectedRecord = self.riCriteriaClassificationRowData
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

        gridConfig.stateStoring = initGridStateStoring(self, self.riCriteriaClassificationGridContainer, self.riCriteriaClassificationGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.riCriteriaClassificationGridContainer, self.riCriteriaClassificationGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.codemaintenance.ricriteriaclassification.ricriteriaclassificationformview');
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

export default RiCriteriaClassificationListController;
