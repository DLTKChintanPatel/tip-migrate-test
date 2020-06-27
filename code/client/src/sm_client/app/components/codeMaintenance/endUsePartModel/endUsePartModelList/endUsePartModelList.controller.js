// LINT_TAG 2E569BCD408D1DEE89E28A1DC0A81B4EB1AB850960F7CAA1EA7EBDA4867177B6
'use strict';
import $log from 'hlog';
import EndUsePartModelController from '../endUsePartModel.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from './../../../grid/grid.controller';

class EndUsePartModelListController extends EndUsePartModelController {
    constructor(endUsePartModelListService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $location, $timeout, endUsePartModelService, messageDialogBoxService) {
        super("endUsePartModelList", endUsePartModelService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.endUsePartModelListService = endUsePartModelListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.endUsePartModelService = endUsePartModelService;

        this.endUsePartModelGridContainer = this.enums.END_USE_PART_MODEL_LIST_GRID_CONTAINER;
        this.endUsePartModelGenericName = this.enums.END_USE_PART_MODEL_LIST_GENERIC_NAME;

        let self = this;

        this.endUsePartModelListData = [];

        $scope.$on('END_USE_PART_MODEL_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_END_USE_PART_MODEL_RECORD', function (event, arg) {
            self.endUsePartModelListData = self.domain.originalGridData;
            self.loadData();
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.endUsePartModelListData = this.domain.originalGridData;
        } else {
            this.endUsePartModelListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.endUsePartModelListData.slice(),
            "paginate": false
        });
        this.endUsePartModelGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.endUsePartModelGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.endUsePartModelListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.endUsePartModelGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.endUsePartModelRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.endUsePartModelRowData) {
                        this.domain.currentSelectedRecord = self.endUsePartModelRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentEndUsePartModelGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentEndUsePartModelGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.currentEndUsePartModelGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.endUsePartModelGridContainer, self.endUsePartModelGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.endUsePartModelGridContainer, self.endUsePartModelGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.codemaintenance.endusepartmodel.endusepartmodelformview');
            }
            this.domain.currentSelectedRecord = e.data;
            this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            this.changeSelectedRow();
        };

        return gridConfig;
    }
}

export default EndUsePartModelListController;
