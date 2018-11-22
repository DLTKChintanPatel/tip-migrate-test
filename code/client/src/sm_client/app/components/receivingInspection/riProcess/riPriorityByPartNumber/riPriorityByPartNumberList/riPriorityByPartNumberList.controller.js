// LINT_TAG 38EF5EF1815429B5AEF1CF7A3EC31D971E54F8FE6C12C632774B2C67AA8113EF
'use strict';
import $log from 'hlog';
import RiPriorityByPartNumberController from '../riPriorityByPartNumber.controller'
import GridController from './../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../grid/grid.controller';

class RiPriorityByPartNumberListController extends RiPriorityByPartNumberController {
    constructor(riPriorityByPartNumberListService, dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByPartNumberService, messageDialogBoxService) {
        super("riPriorityByPartNumberList", riPriorityByPartNumberService, dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByPartNumberListService = riPriorityByPartNumberListService;
        this.parentScope = $scope.$parent.$parent;

        this.riPriorityByPartNumberGridContainer = 'riPriorityByPartNumberGridContainer'; //this.enums.RI_PRIORITY_BY_PART_NUMBER_LIST_GRID_CONTAINER;
        this.riPriorityByPartNumberGenericName = 'riPriorityByPartNumberGenericName'; //this.enums.RI_PRIORITY_BY_PART_NUMBER_LIST_GENERIC_NAME;
        let self = this;
        this.riPriorityByPartNumberListData = [];

        $scope.$on('RI_PRIORITY_BY_PART_NUMBER_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.riPriorityByPartNumberGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riPriorityByPartNumberGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.riPriorityByPartNumberListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.riPriorityByPartNumberGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.riPriorityByPartNumberRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.riPriorityByPartNumberRowData) {
                        this.domain.currentSelectedRecord = self.riPriorityByPartNumberRowData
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
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.riPriorityByPartNumberGridContainer, self.riPriorityByPartNumberGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.riPriorityByPartNumberGridContainer, self.riPriorityByPartNumberGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.riprioritybypartnumber.riprioritybypartnumberformview');
            } else {
                this.domain.currentSelectedRecord = e.data
                this.setAccess();
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default RiPriorityByPartNumberListController;
