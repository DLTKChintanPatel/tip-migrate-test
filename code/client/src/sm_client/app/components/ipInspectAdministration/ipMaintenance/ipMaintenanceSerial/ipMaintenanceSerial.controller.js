// LINT_TAG 7DC7B26A9DAFF72D9DDB7597501F3C3DB08A4FDC0CBDA6473DF438699E7FBADD
'use strict';
import $log from 'hlog';
import IpMaintenanceController from '../ipMaintenance.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class IpMaintenanceSerialController extends IpMaintenanceController {
    constructor ( ipMaintenanceSerialService, dataService, $state, ipmaintenancedomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ipMaintenanceSerial', dataService, ipmaintenancedomain, ipMaintenanceSerialService, $state, $stateParams, $q, $scope, $timeout );

        this.$stateParams = $stateParams;

        this.domain = ipmaintenancedomain;
        this.$scope = $scope;

        this.gridContainer = this.enums.IP_SERIAL_GRID_CONTAINER;
        this.ipSerialGenericName = this.enums.IP_SERIAL_GRID_GENERIC_NAME;
        this.ipMaintenanceSerialGridData = [];

        this.parentScope = $scope.$parent.$parent.vm;
        this.ipSerialService = ipMaintenanceSerialService;
        
        this.results = null;
        var self = this;
        if ( this.vari ) {
            this.ipMaintenanceSerialGridConfig = this.getSerialGridConfig( this.vari[0] );
            this.getGridData( this.vari[0] );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.ipMaintenanceSerialGridConfig = self.getSerialGridConfig( self.vari[0] );
                self.getGridData( self.vari[0] );
            } );
        }

        this.activate();

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "auditident tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }

    activate () {
        super.activate();
        if(this.domain.inspectDetails){
            this.ipMaintenanceSerialGridData = this.domain.inspectDetails.serialList;
        }
        
    }


    getSerialGridConfig ( lang ) {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipSerialService.getIpMaintenanceSerialColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.gridContainer );

            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                if ( e.component.getSelectedRowsData( 0 )[0] ) {
                    e.component.selectRowsByIndexes( 0 );
                    
                }
            } else {
                //e.component.selectRowsByIndexes( e.component.getRowIndexByKey( lastSelectedRow ) );
            }

        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if ( e.key ) {
                //self.domain.ipSelectRow = e.key;
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.gridContainer, this.ipSerialGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.gridContainer, this.ipSerialGenericName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    getGridData () {

    }
}

export default IpMaintenanceSerialController;
