// LINT_TAG DDFE07F8BA935CC242FD4032E418D57236FD1982618FCF47B873F002080E1CD2
'use strict';

import $log from 'hlog';
import ViewConsumableTransactionsController from '../viewConsumableTransactions.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick, getAllSortOptions } from './../../../../grid/grid.controller';

class ViewConsumableTransactionsListController extends ViewConsumableTransactionsController {
    constructor(dataService, viewConsumableTransactionsDomain, viewConsumableTransactionsListService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("viewconsumabletransactionslist", dataService, viewConsumableTransactionsDomain, viewConsumableTransactionsListService, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.viewConsumableTransactionsListGridContainer = this.enums.VIEW_CONSUMABLE_TRANSACTIONS_GRID_CONTAINER;
        this.viewConsumableTransactionsListGenericName = this.enums.VIEW_CONSUMABLE_TRANSACTIONS_GENERIC_NAME;
        this.viewConsumableTransactionsListGridConfig = this.getListGridConfig();
        this.activate();
        let self = this;

        $scope.$on('RECORD_CHANGED', (event, arg) => {
            self.updateGridRow();
        });
    }

    activate() {
        this.firstLoad = true;
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.domain.gridDataResults = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    getListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.domain.originalGridData.length > 0) {
                if (this.firstLoad) {
                    this.firstLoad = false;
                    this.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(this.domain.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && this.domain.currentSelectedRecord == null) {
                        this.domain.currentSelectedRecord = this.domain.gridDataResults[0];
                    }
                    this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(this.domain.currentSelectedRecord);
                    if (this.domain.currentRecordIndex >= 0) {
                        this.updateGridRow();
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
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedRecord = e.selectedRowsData[0];
                this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.viewConsumableTransactionsListGridContainer, this.viewConsumableTransactionsListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.viewConsumableTransactionsListGridContainer, this.viewConsumableTransactionsListGenericName, this.gridConfigList, this.vari[0]);
        };
        return gridConfig;
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.gridDataResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.gridDataResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.viewConsumableTransactionsListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.viewConsumableTransactionsListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        });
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
                "dataField": 'gtype',
                "caption":   lang.TOOL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'transQty',
                "caption":   lang.TRANSACTION_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'transDate',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_TRANSACTED
            },
            {
                "alignment": 'center',
                "dataField": 'transBy',
                "caption":   lang.TRANSACTION_BY
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'transStatus',
                "caption":   lang.TRANSACTION_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'cost',
                "caption":   lang.COST
            },
            {
                "alignment": 'center',
                "dataField": 'extendedCost',
                "caption":   lang.EXTENDED_COST
            }
        ];
        return columns;
    }
}

export default ViewConsumableTransactionsListController;