// LINT_TAG 4DE43C0DA5D297D6190596AF58F98D5B925F96D9E41D9870589F5BBB141FA58F
'use strict';
import $log from 'hlog';
import AssetInventoryController from '../AssetInventory.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class AssetInventoryListController extends AssetInventoryController {
    constructor(assetInventoryListService, dataService, $state, assetinventorydomain, $stateParams, $q, $scope, $location, $timeout, assetinventoryservice) {
        super(assetInventoryListService, dataService, $state, assetinventorydomain, $stateParams, $q, $scope)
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

        this.routingListGridData = []
        if(this.domain.originalGridData){
            this.routingListGridData = this.domain.originalGridData;
        }

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.updateGridRow();
        } );

    } 

    updateGridRow(){
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e ); 
            var keys = e.component.getSelectedRowKeys();
            if(self.domain.originalGridData.length > 0){
                if ( keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0]: {};
                }else{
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
            if (gridDoubleClick(e)) {
                self.navToFormViewTab(); 
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'toolClass',
               caption: lang.TOOL_NUMBER
           }, 
           {            
                alignment: 'center',
                dataField: 'toolClassDesc',
                caption: lang.TOOL_STATUS

           },
           {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.LOCATION_CODE
           },
           {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.REQUESTING_EMPLOYEE
           },
           {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.AUTHORIZING_DOCUMENT_NUMBER
           },
           {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.DATE_OF_AUTHORIZING_DOCUMENT,
                dataType : 'date'
           },
           {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.TEST_STATION_NUMBER
           },
           {            
                alignment: 'center',
                dataField: 'description',
                caption: lang.DESCRIPTION
           },
           {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.STOCK_ROOM_LOCATION
           }

        ]
        return columns;
    }
   
}

export default AssetInventoryListController;
