// LINT_TAG DAD5F472A649F21DB68B3715CE4D4B8C8A79F9179E931A3B5400DC0F53EA27B

import TcmHostInventoryController from '../tcmHostInventory.controller';
import GridController from './../../../grid/grid.controller';

class TcmHostInventoryListController extends TcmHostInventoryController {
    constructor(tcmHostInventoryListService, tcmHostInventoryDomain, $timeout, messageDialogBoxService, dataService, $state, $q, $scope) {
        super('tcmHostInventoryList',tcmHostInventoryListService, tcmHostInventoryDomain, $timeout, messageDialogBoxService, dataService, $state, $q, $scope);

        this.tcmHostInventoryListService = tcmHostInventoryListService;
        this.tcmHostInventoryListGridContainer = this.enums.TCM_HOST_INVENTORY_LIST_GRID_CONTAINER;
        this.tcmHostInventoryListGenericName = this.enums.TCM_HOST_INVENTORY_LIST_GRID_GENERIC_NAME;
        
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });

        this.queryArg = {
            "queryType":    'TCM_HOST_INV',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.queryData,
            "autoLoad":     false,
            "ctx":          this,
        };

        $scope.$on( 'SEND_QB_PREP', function () {
            $log.info( "Broadcast for prep_querybuilder" );
            $scope.$broadcast( "PREP_QUERYBUILDER", this.queryArg );
        } );

        $scope.$on('tip:logout', () => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.gridListConfig = this.getGridListConfigs();
    }


    queryData() {

    }


    getGridListConfigs() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.tcmHostInventoryListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.paging = {
            "pageSize": 8
        };

        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info('onContentReady', e);
            superContentReady(e);
            if (self.domain.tcmHostInventoryGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;

                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedRow == null) {
                        self.domain.currentSelectedRecord = self.domain.tcmHostInventoryGridData[0];
                    }
                    self.domain.currentRecordIndex = self.domain.viewTransactionsListGridDataResult.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.viewTransactionMapSource.filter(self.filter ? self.filter : null);
                    self.viewTransactionMapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.viewTransactionsListGridDataResult = self.viewTransactionMapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.viewTransactionMapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.viewTransactionsListGridDataResult = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.currentSelectedRecord = e.data;
                self.domain.currentRecordIndex = self.domain.viewTransactionsListGridDataResult.indexOf(e.data);
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.viewTransactionsListGridDataResult.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };

    }
}

export default TcmHostInventoryListController;