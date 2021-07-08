// LINT_TAG 6FF9E2917AD1F9234CF88CC8A50971762F6700535DBB9271C340F55D0306BBAA
'use strict';

import $log from 'hlog';
import SfeWorkOrderPriorityController from '../sfeWorkOrderPriority.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    gridDoubleClick,
    getAllSortOptions
} from './../../../grid/grid.controller';

class SfeWorkOrderPriorityListController extends SfeWorkOrderPriorityController {
    constructor(sfeWorkOrderPriorityListService, dataService, $state, sfeWorkOrderPriorityDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("sfeWorkOrderPriorityList", sfeWorkOrderPriorityListService, dataService, $state, sfeWorkOrderPriorityDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.sfeWorkOrderPriorityListService = sfeWorkOrderPriorityListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.sfeWorkOrderPriorityGridContainer = this.enums.SFE_WORK_ORDER_PRIORITY_GRID_CONTAINER;
        this.sfeWorkOrderPriorityGridGenericName = this.enums.SFE_WORK_ORDER_PRIORITY_GRID_GENERIC_NAME;
        let self = this;
        this.sfeWorkOrderPriorityGridData = [];
        this.timeout = $timeout;

        $scope.$on('SFE_WORK_ORDER_PRIORITY_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('DELETE_DATA', function (event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.sfeWorkOrderPriorityGridData = this.domain.originalGridData;
        } else {
            this.sfeWorkOrderPriorityGridData = [];
        }
        this.sfeWorkOrderPriorityGridConfig = this.getListGridConfig(this);
        this.firstLoad = true;
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.domain.currentSfeWorkOrderPriorityGridResults = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.sfeWorkOrderPriorityGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false).then(() => {
            this.timeout(() => {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
            }, 100);
        });
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.sfeWorkOrderPriorityListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);

            if (self.domain.originalGridData && self.domain.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.currentSelectedRecord == null) {
                        self.domain.currentSelectedRecord = self.domain.currentSfeWorkOrderPriorityGridResults[0];
                    }
                    self.domain.currentRecordIndex = self.domain.currentSfeWorkOrderPriorityGridResults.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex > -1) {
                        self.changeSelectedRow();
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.currentSfeWorkOrderPriorityGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.sfeWorkOrderPriorityGridContainer, self.sfeWorkOrderPriorityGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.sfeWorkOrderPriorityGridContainer, self.sfeWorkOrderPriorityGridGenericName, self.gridConfigList, self.vari[0]);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.clearDomainFlags();
                    this.$state.go('app.codemaintenance.sfeworkorderpriority.sfeworkorderpriorityformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentSfeWorkOrderPriorityGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.sfeWorkOrderPriorityGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.currentSfeWorkOrderPriorityGridResults.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.currentSfeWorkOrderPriorityGridResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.currentSfeWorkOrderPriorityGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }
}

export default SfeWorkOrderPriorityListController;
