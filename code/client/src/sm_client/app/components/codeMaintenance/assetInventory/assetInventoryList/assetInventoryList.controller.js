// LINT_TAG 3630EB2F9D912279EE26583A50063528598DCDDF6057E5928D035A98FC023A33
'use strict';
import $log from 'hlog';
import AssetInventoryController from '../AssetInventory.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig } from './../../../grid/grid.controller';

class AssetInventoryListController extends AssetInventoryController {
    constructor(assetInventoryListService, dataService, $state, assetinventorydomain, $stateParams, $q, $scope, $location, $timeout, assetinventoryservice) {
        super(assetInventoryListService, dataService, $state, assetinventorydomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetInventoryListService = assetInventoryListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetInventoryService = assetinventoryservice;
        this.domain = assetinventorydomain;

        this.gridListContainer = this.enums.ASSET_CLASSIFICATION_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.ASSET_CLASSIFICATION_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.assetListGridData = [];
        if (this.domain.originalGridData) {
            this.assetListGridData = angular.copy(this.domain.originalGridData);
        }

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DEFAULT_UPDATE', function ( ) {
            self.defaultAllUpdate();
        } );
    }

    defaultAllUpdate() {
        let self = this;
        angular.forEach(this.assetListGridData, function(key) {
            key.updatedRecord = angular.copy(self.domain.defaultAll);
        });
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        if (this.domain.queryData.toolOptions === "E") {
            gridConfig.columns = this.getListGridColumnsEmployee( this.vari[0] );
        }
        if (this.domain.queryData.toolOptions === "S") {
            gridConfig.columns = this.getListGridColumnsSupplier( this.vari[0] );
        }
        if (this.domain.queryData.toolOptions === "N") {
            gridConfig.columns = this.getListGridColumnsNot( this.vari[0] );
        }
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                if ( keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.domain.currentSelectedRecord = e.data;
            this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if ( col.dataField === 'updatedRecord' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' },
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
            } );
        };
        gridConfig.onCellClick = ( e ) => {
            e.component.selectRowsByIndexes( e.rowIndex );
        };
        return gridConfig;
    }

    getListGridColumnsEmployee(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'updatedRecord',
                "caption":   lang.UPDATED_RECORD
            },
            {
                "alignment":    'center',
                "dataField":    'toolNum',
                "caption":      lang.TOOL_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumStatus',
                "caption":      lang.TOOL_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly',

            },
            {
                "alignment":    'center',
                "dataField":    'location',
                "caption":      lang.LOCATION_CODE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'VNumber',
                "caption":      lang.REQUESTING_EMPLOYEE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invDate',
                "caption":      lang.AUTHORIZING_DOCUMENT_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invRefDoc',
                "caption":      lang.DATE_OF_AUTHORIZING_DOCUMENT,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invRefDocDate',
                "caption":      lang.DATE_OF_INVENTORY,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'testStationNum',
                "caption":      lang.TEST_STATION_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'stockRoom',
                "caption":      lang.STOCK_ROOM_LOCATION,
                "allowEditing": false,
                "cssClass":     'readonly',
            }

        ];
        return columns;
    }

    getListGridColumnsSupplier(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'updatedRecord',
                "caption":   lang.UPDATED_RECORD,
            },
            {
                "alignment":    'center',
                "dataField":    'toolNum',
                "caption":      lang.TOOL_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumStatus',
                "caption":      lang.TOOL_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'supplier',
                "caption":      lang.SUPPLIER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang.SITE_CODE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'VNumber',
                "caption":      lang.REQUESTING_EMPLOYEE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invDate',
                "caption":      lang.AUTHORIZING_DOCUMENT_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invRefDoc',
                "caption":      lang.DATE_OF_AUTHORIZING_DOCUMENT,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invRefDocDate',
                "caption":      lang.DATE_OF_INVENTORY,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'testStationNum',
                "caption":      lang.TEST_STATION_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'stockRoom',
                "caption":      lang.STOCK_ROOM_LOCATION,
                "allowEditing": false,
                "cssClass":     'readonly',
            }

        ];
        return columns;
    }

    getListGridColumnsNot(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'updatedRecord',
                "caption":   lang.UPDATED_RECORD,
            },
            {
                "alignment":    'center',
                "dataField":    'toolNum',
                "caption":      lang.TOOL_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumStatus',
                "caption":      lang.TOOL_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly',

            },
            {
                "alignment":    'center',
                "dataField":    'invDate',
                "caption":      lang.AUTHORIZING_DOCUMENT_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invRefDoc',
                "caption":      lang.DATE_OF_AUTHORIZING_DOCUMENT,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invRefDocDate',
                "caption":      lang.DATE_OF_INVENTORY,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'testStationNum',
                "caption":      lang.TEST_STATION_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'stockRoom',
                "caption":      lang.STOCK_ROOM_LOCATION,
                "allowEditing": false,
                "cssClass":     'readonly',
            }

        ];
        return columns;
    }
}

export default AssetInventoryListController;
