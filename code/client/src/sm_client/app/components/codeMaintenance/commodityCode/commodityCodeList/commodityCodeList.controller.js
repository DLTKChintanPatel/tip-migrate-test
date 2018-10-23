// LINT_TAG E78EE19684646A6F8A2629EFB2998A22B5D00805BC825F67D6BB07974B02CB36
'use strict';
import $log from 'hlog';
import CommodityCodeController from '../commodityCode.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig } from './../../../grid/grid.controller';

class CommodityCodeListController extends CommodityCodeController {
    constructor(commodityCodeListService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, commoditycodeservice) {
        super(commodityCodeListService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $compile)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.commodityCodeListService = commodityCodeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.commodityCodeService = commoditycodeservice;
        this.domain = commoditycodedomain;

        this.gridListContainer = this.enums.COMMODITY_CODE_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.COMMODITY_CODE_LIST_GENERIC_NAME;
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
            self.navToFormViewTab(); 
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
                dataField: 'commRefNum',
                caption: lang.COMMODITY_CODE
            },
            {
                alignment: 'center',
                dataField: 'commDesc',
                caption: lang.DESCRIPTION
            }
        ]
        return columns;
    }
  
}

export default CommodityCodeListController;
