// LINT_TAG 79683315E8601EFAAEFE81C69B201A6214EAD336CEE74816BE65AA8FEBAFD55F
'use strict';
import $log from 'hlog';
import SubscriptionIdentifierController from '../subscriptionIdentifier.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    gridDoubleClick
} from './../../../grid/grid.controller';

class SubscriptionIdentifierListController extends SubscriptionIdentifierController {
    constructor(subscriptionIdentifierListService, dataService, $state, subscriptionIdentifierDomain, $stateParams, $q, $scope, $location, $timeout, subscriptionIdentifierService) {
        super("subscriptionidentifierlist", subscriptionIdentifierListService, dataService, $state, subscriptionIdentifierDomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.subscriptionIdentifierListService = subscriptionIdentifierListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.subscriptionIdentifierService = subscriptionIdentifierService;

        this.subscriptionIdentifierGridContainer = this.enums.SUBSCRIPTION_IDENTIFIER_LIST_GRID_CONTAINER;
        this.subscriptionIdentifierGenericName = this.enums.SUBSCRIPTION_IDENTIFIER_LIST_GENERIC_NAME;

        let self = this;

        this.subscriptionIdentifierListData = [];

        $scope.$on('SUBSCRIPTION_IDENTIFIER_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_SUBSCRIPTION_IDENTIFIER_RECORD', function (event, arg) {
            self.subscriptionIdentifierListData = self.domain.originalGridData;
            self.changeSelectedRow();
        });
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.subscriptionIdentifierListData = this.domain.originalGridData;
        } else {
            this.subscriptionIdentifierListData = [];
        }
        this.subscriptionIdentifierGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.subscriptionIdentifierGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.subscriptionIdentifierListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.subscriptionIdentifierGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.subscriptionIdentifierRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.subscriptionIdentifierRowData) {
                        this.domain.currentSelectedRecord = self.subscriptionIdentifierRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentSubscriptionIdentifierGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentSubscriptionIdentifierGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.currentSubscriptionIdentifierGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.subscriptionIdentifierGridContainer, self.subscriptionIdentifierGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.subscriptionIdentifierGridContainer, self.subscriptionIdentifierGenericName, self.gridConfigList, self.vari[0]);
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.codemaintenance.subscriptionidentifier.subscriptionidentifierformview');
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

export default SubscriptionIdentifierListController;
