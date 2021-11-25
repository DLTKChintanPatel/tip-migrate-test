// LINT_TAG 59CF21EC05A23A3D8B3159DBB51A0D326F78D2084254295BD2E2609668F1152
'use strict';

import $log from 'hlog';
import ConsumableTransactionController from '../consumableTransaction.controller';
import GridController from './../../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, getAllSortOptions } from './../../../../../grid/grid.controller';

class InTransactionController extends ConsumableTransactionController {
    constructor(dataService, consumableTransactionDomain, inTransactionService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("inTransaction", dataService, consumableTransactionDomain, inTransactionService, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.inTransactionService = inTransactionService;
        this.getCurrentLoggedInUserData();
        this.gridContainer = this.enums.CONSUMABLE_TRANSACTION_IN_GRID_CONTAINER;
        this.gridGenericName = this.enums.CONSUMABLE_TRANSACTION_IN_GENERIC_NAME;
        this.gridConfig = this.getListGridConfig();
        this.activate();
        let self = this;

        $scope.$on('TRANSACTIONS_ADDED', () => {
            self.transactionAdded = true;
            self.createMapSource();
            let dataGrid = getGridInstance(self.gridContainer);
            if (dataGrid) {
                dataGrid.selectAll();
            }
        });
    }

    activate() {
        this.domain.clearTab();
        this.firstLoad = true;
        this.createMapSource();
    }

    getListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.paging = {
            "pageSize": 8
        };
        gridConfig.selection = {
            "mode":               'multiple',
            "allowSelectAll":     false,
            "selectAllMode":      'allPages',
            "showCheckBoxesMode": 'none'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.domain.originalGridData.length > 0) {
                if (this.firstLoad) {
                    this.firstLoad = false;
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && this.domain.currentSelectedRecord == null) {
                        this.setRecord(this.domain.gridDataResults[0]);
                    }
                    this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(this.domain.currentSelectedRecord);
                    if (this.domain.currentRecordIndex >= 0 && !this.transactionAdded) {
                        this.updateGridRow();
                    } else {
                        this.transactionAdded = false;
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = this.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    this.filter = newFilter;
                    this.sortOptions = newSortOptions;
                    this.domain.mapSource.filter(this.filter ? this.filter : null);
                    this.domain.mapSource.sort(this.sortOptions ? this.sortOptions : null);
                    this.domain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        this.domain.gridDataResults = items;
                        this.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            this.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 0 && !this.domain.recordEdited) {
                this.setRecord(e.selectedRowsData[0]);
                this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
            } else {
                e.component.selectRowsByIndexes(this.domain.currentRecordIndex);
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (this.domain.recordEdited) {
                e.cancel = true;
            }
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.gridContainer, this.gridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.gridContainer, this.gridGenericName, this.gridConfigList, this.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'itemNumber',
                "caption":   lang.CONSUMABLE_ITEM
            },
            {
                "alignment": 'center',
                "dataField": 'itemDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'transQty',
                "caption":   lang.TRANSACTION_QUANTITY
            }
        ];
        return columns;
    }

    checkInTransactionData() {
        this.validateEmployee().then(() => {
            let params = {
                ...this.domain.info,
                "gtType":               this.userData.gtData.gtype,
                "stockRoom":            this.userData.gtData.stockRoom,
                "loginId":              this.domain.header.loginId,
                "businessUnit":         this.userData.businessUnit,
                "gtInventoryTransList": this.domain.originalGridData
            };
            this.inTransactionService.checkInConsumableTransaction(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.cancelTransaction();
                }
            });
        });
    }
}

export default InTransactionController;