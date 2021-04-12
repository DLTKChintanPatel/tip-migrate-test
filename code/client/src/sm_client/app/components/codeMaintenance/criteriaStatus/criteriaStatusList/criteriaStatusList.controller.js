// LINT_TAG 6EF9A894E7650C93440FBEB34DB77B207EFFE9ECA8D8236D5062087F8EEC88E
'use strict';
import $log from 'hlog';
import CriteriaStatusController from '../criteriaStatus.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class CriteriaStatusListController extends CriteriaStatusController {
    constructor(criteriaStatusListService, dataService, $state, criteriaStatusDomain, $stateParams, $q, $scope, $location, $timeout, criteriaStatusService, messageDialogBoxService) {
        super("criteriaStatusList", criteriaStatusService, dataService, $state, criteriaStatusDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.criteriaStatusListService = criteriaStatusListService;
        this.parentScope = $scope.$parent.$parent;

        this.criteriaStatusGridContainer = this.enums.CRITERIA_STATUS_GRID_CONTAINER;
        this.criteriaStatusGridGenericName = this.enums.CRITERIA_STATUS_GRID_GENERIC_NAME;
        let self = this;
        this.criteriaStatusListData = [];

        $scope.$on('CRITERIA_STATUS_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.criteriaStatusGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.criteriaStatusGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.criteriaStatusService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.criteriaStatusGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.criteriaStatusRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.criteriaStatusRowData) {
                        this.domain.currentSelectedRecord = self.criteriaStatusRowData;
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

        gridConfig.stateStoring = initGridStateStoring(self, self.criteriaStatusGridContainer, self.criteriaStatusGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.criteriaStatusGridContainer, self.criteriaStatusGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.codemaintenance.criteriastatus.criteriastatusformview');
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

export default CriteriaStatusListController;
