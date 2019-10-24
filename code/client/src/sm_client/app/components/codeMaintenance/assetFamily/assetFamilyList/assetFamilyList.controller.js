// LINT_TAG 45224B95E300E205630E0961758C2E617E98BEACDBDC2D2A600258E028BF20AC
'use strict';

import $log from 'hlog';
import AssetFamilyController from '../assetFamily.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    gridDoubleClick
} from './../../../grid/grid.controller';

class AssetFamilyListController extends AssetFamilyController {
    constructor(assetFamilyListService, dataService, $state, assetFamilyDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("assetFamilyList", assetFamilyListService, dataService, $state, assetFamilyDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.assetFamilyListService = assetFamilyListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetFamilyGridContainer = this.enums.ASSET_FAMILY_GRID_CONTAINER;
        this.assetFamilyGridGenericName = this.enums.ASSET_FAMILY_GRID_GENERIC_NAME;
        let self = this;
        this.assetFamilyGridData = [];

        $scope.$on('ASSET_FAMILY_RECORD_CHANGED', function(event, arg) {
            self.loadData();
            self.changeSelectedRow();
        });

        $scope.$on('DELETE_DATA', function(event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('LANGUAGE_READY', function() {
            self.vari = self.dataService.returnLanguage();
        } );

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });

        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.assetFamilyGridData = this.domain.originalGridData;
        } else {
            this.assetFamilyGridData = [];
        }
        this.assetFamilyGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.assetFamilyGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.assetFamilyListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.assetFamilyGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.assetFamilyRowData = e.component.getSelectedRowsData()[0];
                    if (self.assetFamilyRowData) {
                        this.domain.currentSelectedRecord = self.assetFamilyRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentAssetFamilyGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentAssetFamilyGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.currentAssetFamilyGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                            this.changeMovementFlags();
                        });
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.assetFamilyGridContainer, self.assetFamilyGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.assetFamilyGridContainer, self.assetFamilyGridGenericName, self.gridConfigList, self.vari[0]);
        };

        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.clearDomainFlags();
                this.$state.go('app.codemaintenance.assetfamily.assetfamilyformview');
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.headerAssetFamily = e.data.toolFamily;
                this.domain.headerAssetFamilyDesc = e.data.toolFamilyDesc;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeMovementFlags();
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default AssetFamilyListController;
