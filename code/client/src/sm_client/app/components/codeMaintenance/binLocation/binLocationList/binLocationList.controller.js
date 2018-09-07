'use strict';
import $log from 'hlog';
import BinLocationController from '../binLocation.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class BinLocationListController extends BinLocationController {
    constructor(binLocationListService, dataService, $state, binlocationdomain, $stateParams, $q, $scope, $location, $timeout, binlocationservice) {
        super(binLocationListService, dataService, $state, binlocationdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.binLocationListService = binLocationListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.binLocationService = binlocationservice;
        this.domain = binlocationdomain;

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
        } );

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
            // var keys = e.component.getSelectedRowKeys();
            // if ( keys.length == 0 &&  self.domain.selectedRouting == null) {
            //     e.component.selectRowsByIndexes( 0 );
            //     self.domain.selectedRoutingIndex = 0;
            //     self.domain.selectedRouting = (self.domain.routingList && self.domain.routingList.length > 0) ? self.domain.routingList[0]: {};
            //     self.getRouteCodeData(self.domain.selectedRouting,false);
            // }else{
            //     e.component.selectRowsByIndexes(self.domain.routingList.indexOf(self.domain.selectedRouting));
            //     self.domain.selectedRoutingIndex = self.domain.routingList.indexOf(self.domain.selectedRouting);
            //     self.domain.selectedRouting = self.domain.routingList[self.domain.routingList.indexOf(self.domain.selectedRouting)];
            // }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );  
            // self.domain.selectedRoutingIndex = self.domain.routingList.indexOf(e.selectedRowsData[0]);
            // self.domain.selectedRouting = self.domain.routingList[self.domain.routingList.indexOf(e.selectedRowsData[0])];           
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            // self.getRouteCodeData(self.domain.selectedRouting,true);  
        };
        return gridConfig;
    }

    getListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'binLocationCode',
               caption: lang.BIN_LOCATION
           }, 
           {            
                alignment: 'center',
                dataField: 'binLocationCodeDesc',
                caption: lang.DESCRIPTION
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }
  
}

export default BinLocationListController;
