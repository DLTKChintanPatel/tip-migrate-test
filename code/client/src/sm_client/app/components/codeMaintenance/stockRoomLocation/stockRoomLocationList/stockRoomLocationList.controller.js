// LINT_TAG 838485F1D06CE56DE50F6C40F819CDECA3C97817096C0A086366CE3427F6B954
'use strict';
import $log from 'hlog';
import StockRoomLocationController from '../stockRoomLocation.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class StockRoomLocationListController extends StockRoomLocationController {
    constructor(stockRoomLocationListService, dataService, $state, stockroomlocationdomain, $stateParams, $q, $scope, $location, $timeout, stockroomlocationservice) {
        super(stockRoomLocationListService, dataService, $state, stockroomlocationdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.stockRoomLocationListService = stockRoomLocationListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.stockRoomLocationService = stockroomlocationservice;
        this.domain = stockroomlocationdomain;

        this.gridListContainer = this.enums.ASSET_STATUS_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.ASSET_STATUS_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        $scope.$on('RECORD_CHANGED', function() {
            self.updateGridRow();
        });

        $scope.$on('DELETE_DATA', function() {
            self.updateGridRow();
        });

        this.activate();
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
        this.domain.routingListGridData = this.domain.mapSource.store()._array.slice();
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false ).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        });
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
            if (self.domain.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (self.domain.gridSettings) {
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.currentSelectedRecord == null) {
                        self.domain.currentSelectedRecord = self.domain.routingListGridData[0];
                    }
                    self.domain.currentRecordIndex = self.domain.routingListGridData.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.routingListGridData = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.routingListGridData = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.routingListGridData.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
            if (!self.domain.gridSettings) {
                self.domain.gridSettings = {};
            }
            self.domain.gridSettings.selectedRowKeys = e.selectedRowsData;
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.routingListGridData.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.routingListGridData.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.routingListGridData.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.routingListGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'locationDesc',
                "caption":   lang.DESCRIPTION

            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.STOCK_ROOM

            },
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   lang.ASSET_TYPE

            },
            {
                "alignment": 'center',
                "dataField": 'primaryGtLocationContact',
                "caption":   lang.PRIMARY_CONTACT

            },
            {
                "alignment": 'center',
                "dataField": 'secondaryGtLocationContact',
                "caption":   lang.SECONDARY_CONTACT

            },
            {
                "alignment": 'center',
                "dataField": 'alternateGtLocationContact',
                "caption":   lang.ALTERNATE_CONTACT

            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY

            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT

            },

        ];
        return columns;
    }
}

export default StockRoomLocationListController;
