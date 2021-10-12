// LINT_TAG 2717E4D3AF04616B78643136F4C38A5EE0C1CDE9583BC784FEC7AD06516227D2
'use strict';

import $log from 'hlog';
import ConsumableInventoryController from '../consumableInventory.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick, getAllSortOptions } from './../../../../grid/grid.controller';

class ConsumableInventoryListController extends ConsumableInventoryController {
    constructor(dataService, consumableInventoryDomain, consumableInventoryListService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("consumableinventorylist", dataService, consumableInventoryDomain, consumableInventoryListService, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.consumableInventoryListGridContainer = this.enums.CONSUMABLE_INV_LIST_GRID_CONTAINER;
        this.consumableInventoryListGenericName = this.enums.CONSUMABLE_INV_LIST_GENERIC_NAME;
        this.consumableInventoryListGridConfig = this.getListGridConfig();
        this.activate();
        let self = this;

        $scope.$on('RECORD_CHANGED', (event, arg) => {
            self.updateGridRow();
        });
        $scope.$on('DELETE_DATA', (event, arg) => {
            self.createMapSource();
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
        gridConfig.stateStoring = initGridStateStoring(this, this.consumableInventoryListGridContainer, this.consumableInventoryListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.consumableInventoryListGridContainer, this.consumableInventoryListGenericName, this.gridConfigList, this.vari[0]);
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
        let dataGrid = getGridInstance(this.consumableInventoryListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.consumableInventoryListGridContainer);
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
                "dataField": 'itemDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'reorder',
                "caption":   lang.REORDER_POINT
            },
            {
                "alignment": 'center',
                "dataField": 'reorderQty',
                "caption":   lang.REORDER_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOnHand',
                "caption":   lang.QUANTITY_ON_HAND
            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'lastActivity',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_LAST_ACTIVE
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
                "dataField": 'cost',
                "caption":   lang.COST
            },
            {
                "alignment": 'center',
                "dataField": 'extendedCost',
                "caption":   lang.EXTENDED_COST
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateModified',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            }
        ];
        return columns;
    }
}

export default ConsumableInventoryListController;