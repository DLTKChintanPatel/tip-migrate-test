// LINT_TAG F2D45BF364C71C51E7524CDEBAA13259818C00F221CE21BF92256200471DC1D0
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
    gridDoubleClick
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

        $scope.$on('SFE_WORK_ORDER_PRIORITY_RECORD_CHANGED', function (event, arg) {
            self.loadData();
            self.changeSelectedRow();
        });

        $scope.$on('DELETE_DATA', function (event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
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
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.sfeWorkOrderPriorityGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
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
            let dataGrid = getGridInstance(self.sfeWorkOrderPriorityGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.sfeWorkOrderPriorityRowData = e.component.getSelectedRowsData()[0];
                    if (self.sfeWorkOrderPriorityRowData) {
                        this.domain.currentSelectedRecord = self.sfeWorkOrderPriorityRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentSfeWorkOrderPriorityGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentSfeWorkOrderPriorityGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.currentSfeWorkOrderPriorityGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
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
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}

export default SfeWorkOrderPriorityListController;
