'use strict';
import $log from 'hlog';
// import MDWorkOrderController from '../mdWorkOrder.controller';
import MasterDataController from '../../masterData.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class WOListController extends MasterDataController {
    constructor(woListService, dataService, $state, masterdatadomain, $stateParams, $q, $scope, $location, $timeout) {
        super('woList', dataService, masterdatadomain, woListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.userData = dataService.getUser().getUserData();
        this.woListService = woListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.woListGridContainer = 'woListGridContainer';
        this.woListgridCanEdit = this.gridCanEdit;
        
        var self = this;
        if ( this.vari ) {
            this.woListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.woListGridConfig = self.listGetGridConfig( self );
            } );
        }

        if(this.domain.getWoList()){
            this.woListGridData = this.domain.getWoList();
        }else{
            this.woListGridData = [];
        }

        $scope.$on( 'tip:logout', () => {
            $log.info("woList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

    }


    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.woListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onContentReady = ( e ) => {
           
        };
        gridConfig.onSelectionChanged = ( e ) => {
 
        };
        gridConfig.onRowClick = ( e ) => {
 
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        return gridConfig;
    }
  
}

export default WOListController;
