// LINT_TAG 7E2B665387317F48A846DB0097C97ABE8F47827D3501B51185F6D1BEBFB68F55
'use strict';
import $log from 'hlog';
import ChEscalationController from '../chEscalation.controller';
import GridController from '../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../../grid/grid.controller';

class ChEscalationListController extends ChEscalationController {
    constructor(chEscalationListService, dataService, $state, chEscalationDomain, $stateParams, $q, $scope, $location, $timeout, chEscalationService, messageDialogBoxService) {
        super("chEscalationList", chEscalationService, dataService, $state, chEscalationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.chEscalationListService = chEscalationListService;
        this.parentScope = $scope.$parent.$parent;

        this.chEscalationGridContainer = this.enums.CH_ESCALATION_GRID_CONTAINER;
        this.chEscalationGridGenericName = this.enums.CH_ESCALATION_GRID_GENERIC_NAME;
        let self = this;

        $scope.$on('CH_ESCALATION_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.chEscalationGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.chEscalationGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.chEscalationListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.chEscalationGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.chEscalationRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.chEscalationRowData) {
                        this.domain.currentSelectedRecord = self.chEscalationRowData;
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

        gridConfig.stateStoring = initGridStateStoring(self, self.chEscalationGridContainer, self.chEscalationGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.chEscalationGridContainer, self.chEscalationGridGenericName, self.gridConfigList, self.vari[0], false, gridConfig.columns);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.chescalation.chescalationformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };

        return gridConfig;
    }
}

export default ChEscalationListController;
