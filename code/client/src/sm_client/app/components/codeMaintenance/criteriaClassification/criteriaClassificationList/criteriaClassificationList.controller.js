// LINT_TAG 332BF4245308DF8D28BB0121BE88C846DDD5A8D00605DCEC7567C6F94CB79CA4
'use strict';
import $log from 'hlog';
import CriteriaClassificationController from '../criteriaClassification.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class CriteriaClassificationListController extends CriteriaClassificationController {
    constructor(criteriaClassificationListService, dataService, $state, criteriaClassificationDomain, $stateParams, $q, $scope, $location, $timeout, criteriaClassificationService, messageDialogBoxService) {
        super("criteriaClassificationList", criteriaClassificationService, dataService, $state, criteriaClassificationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.criteriaClassificationListService = criteriaClassificationListService;
        this.parentScope = $scope.$parent.$parent;

        this.criteriaClassificationGridContainer = this.enums.CRITERIA_CLASSIFICATION_GRID_CONTAINER;
        this.criteriaClassificationGridGenericName = this.enums.CRITERIA_CLASSIFICATION_GRID_GENERIC_NAME;
        let self = this;
        this.criteriaClassificationListData = [];

        $scope.$on('CRITERIA_CLASSIFICATION_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.criteriaClassificationGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.criteriaClassificationGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.criteriaClassificationListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.criteriaClassificationGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.criteriaClassificationRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.criteriaClassificationRowData) {
                        this.domain.currentSelectedRecord = self.criteriaClassificationRowData;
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

        gridConfig.stateStoring = initGridStateStoring(self, self.criteriaClassificationGridContainer, self.criteriaClassificationGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.criteriaClassificationGridContainer, self.criteriaClassificationGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.codemaintenance.criteriaclassification.criteriaclassificationformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            superOnRowScroll(e);
        };

        return gridConfig;
    }
}

export default CriteriaClassificationListController;
