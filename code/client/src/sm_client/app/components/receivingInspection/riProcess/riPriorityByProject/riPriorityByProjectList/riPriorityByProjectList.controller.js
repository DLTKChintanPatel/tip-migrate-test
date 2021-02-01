// LINT_TAG 21906FD75EE04ADB42938311B2EC44E5934C5FD3728246090A1F9E9DFE93CBFC
'use strict';
import $log from 'hlog';
import RiPriorityByProjectController from '../riPriorityByProject.controller';
import GridController from './../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../grid/grid.controller';

class RiPriorityByProjectListController extends RiPriorityByProjectController {
    constructor(riPriorityByProjectListService, dataService, $state, riPriorityByProjectDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByProjectService, messageDialogBoxService) {
        super("riPriorityByProjectList", riPriorityByProjectService, dataService, $state, riPriorityByProjectDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByProjectListService = riPriorityByProjectListService;
        this.parentScope = $scope.$parent.$parent;

        this.riPriorityByProjectGridContainer = this.enums.RI_PRIORITY_BY_PROJECT_GRID_CONTAINER;
        this.riPriorityByProjectGridGenericName = this.enums.RI_PRIORITY_BY_PROJECT_GRID_GENERIC_NAME;
        let self = this;
        this.riPriorityByProjectListData = [];

        $scope.$on('RI_PRIORITY_BY_PROJECT_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.riPriorityByProjectGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riPriorityByProjectGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.riPriorityByProjectListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.riPriorityByProjectGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.riPriorityByProjectRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.riPriorityByProjectRowData) {
                        this.domain.currentSelectedRecord = self.riPriorityByProjectRowData;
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

        gridConfig.stateStoring = initGridStateStoring(self, self.riPriorityByProjectGridContainer, self.riPriorityByProjectGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.riPriorityByProjectGridContainer, self.riPriorityByProjectGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.riprioritybyproject.riprioritybyprojectformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}

export default RiPriorityByProjectListController;
