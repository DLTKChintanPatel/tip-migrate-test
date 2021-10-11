// LINT_TAG F3A5FDFE5E8D08B4BE6AE2DB34C17B49A362CE67B7EE711304CA882D9B35D1D6
'use strict';

import $log from 'hlog';
import ConsumableItemController from '../consumableItem.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick, getAllSortOptions } from './../../../../grid/grid.controller';

class ConsumableItemListController extends ConsumableItemController {
    constructor(dataService, consumableItemDomain, consumableItemListService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("consumableitemlist", dataService, consumableItemDomain, consumableItemListService, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.consumableItemListGridContainer = this.enums.CONSUMABLE_ITEM_LIST_GRID_CONTAINER;
        this.consumableItemListGenericName = this.enums.CONSUMABLE_ITEM_LIST_GENERIC_NAME;
        this.consumableItemListGridConfig = this.getListGridConfig();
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
        gridConfig.stateStoring = initGridStateStoring(this, this.consumableItemListGridContainer, this.consumableItemListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.consumableItemListGridContainer, this.consumableItemListGenericName, this.gridConfigList, this.vari[0]);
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
        let dataGrid = getGridInstance(this.consumableItemListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.consumableItemListGridContainer);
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
                "dataField": 'category',
                "caption":   lang.CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'cost',
                "caption":   lang.COST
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

export default ConsumableItemListController;