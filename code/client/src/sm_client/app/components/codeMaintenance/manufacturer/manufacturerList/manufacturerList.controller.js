// LINT_TAG E93908B579FED7C40B45B0B04CB84D9A2189D051A9354A61824574368ECCA384
'use strict';
import $log from 'hlog';
import ManufacturerController from '../manufacturer.controller'
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from './../../../grid/grid.controller';

class ManufacturerListController extends ManufacturerController {
    constructor(manufacturerListService, dataService, $state, manufacturerDomain, $stateParams, $q, $scope, $location, $timeout, manufacturerService) {
        super("manufacturerList", manufacturerService, dataService, $state, manufacturerDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.manufacturerListService = manufacturerListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.manufacturerService = manufacturerService;

        this.manufacturerGridContainer = this.enums.MANUFACTURER_LIST_GRID_CONTAINER;
        this.manufacturerGenericName = this.enums.MANUFACTURER_LIST_GENERIC_NAME;

        let self = this;

        this.manufacturerListData = [];

        $scope.$on('MANUFACTURER_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_MANUFACTURER_RECORD', function (event, arg) {
            self.manufacturerListData = self.domain.originalGridData;
            self.loadData();
            self.changeSelectedRow();
        });
        this.loadData();
    }
    
    loadData() {
        if (this.domain.originalGridData) {
            this.manufacturerListData = this.domain.originalGridData;
        } else {
            this.manufacturerListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            store: this.manufacturerListData,
            paginate: false
        });
        this.manufacturerGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.manufacturerGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.manufacturerListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.manufacturerGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.manufacturerRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.manufacturerRowData) {
                        this.domain.currentSelectedRecord = self.manufacturerRowData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentManufacturerGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentManufacturerGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.currentManufacturerGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.manufacturerGridContainer, self.manufacturerGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.manufacturerGridContainer, self.manufacturerGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.codemaintenance.manufacturer.manufacturerformview');
            }
            this.domain.currentSelectedRecord = e.data
            this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            this.changeSelectedRow();
        };

        return gridConfig;
    }
}

export default ManufacturerListController;
