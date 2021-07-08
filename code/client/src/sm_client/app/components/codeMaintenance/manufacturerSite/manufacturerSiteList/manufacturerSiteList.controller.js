// LINT_TAG A625F13A16FCB73E73CCBD0A577281AE1C824EFE13781695D7D18EFD20827A2E
'use strict';
import $log from 'hlog';
import ManufacturerSiteController from '../manufacturerSite.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from './../../../grid/grid.controller';

class ManufacturerSiteListController extends ManufacturerSiteController {
    constructor(manufacturerSiteListService, dataService, $state, manufacturerSiteDomain, $stateParams, $q, $scope, $location, $timeout, manufacturerSiteService, messageDialogBoxService) {
        super("manufacturerSiteList", manufacturerSiteService, dataService, $state, manufacturerSiteDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.manufacturerSiteListService = manufacturerSiteListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.manufacturerSiteService = manufacturerSiteService;

        this.manufacturerSiteGridContainer = this.enums.MANUFACTURER_SITE_LIST_GRID_CONTAINER;
        this.manufacturerSiteGenericName = this.enums.MANUFACTURER_SITE_LIST_GENERIC_NAME;

        let self = this;

        $scope.$on('MANUFACTURER_SITE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_MANUFACTURER_SITE_RECORD', function (event, arg) {
            self.loadData();
        });
        this.loadData();
    }

    loadData() {
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.domain.currentManufacturerSiteGridResults = this.mapSource.store()._array;
        this.manufacturerSiteGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.manufacturerSiteGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.manufacturerSiteListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.manufacturerSiteGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.manufacturerSiteRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.manufacturerSiteRowData) {
                        this.domain.currentSelectedRecord = self.manufacturerSiteRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentManufacturerSiteGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentManufacturerSiteGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.currentManufacturerSiteGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.manufacturerSiteGridContainer, self.manufacturerSiteGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.manufacturerSiteGridContainer, self.manufacturerSiteGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.codemaintenance.manufacturersite.manufacturersiteformview');
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default ManufacturerSiteListController;
