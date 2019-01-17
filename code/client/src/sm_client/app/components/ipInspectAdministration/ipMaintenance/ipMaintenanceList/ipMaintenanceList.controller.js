// LINT_TAG 2AC7B06882E772B64A3F7E0863F5152B402F21E07430EEA950B34B1CFC08B12A
'use strict';
import $log from 'hlog';
import IpMaintenanceController from '../ipMaintenance.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class IpMaintenanceListController extends IpMaintenanceController {
    constructor ( ipMaintenanceListService, dataService, $state, ipmaintenancedomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ipMaintenanceList', dataService, ipmaintenancedomain, ipMaintenanceListService, $state, $stateParams, $q, $scope, $timeout );

        this.$stateParams = $stateParams;

        this.domain = ipmaintenancedomain;
        this.$scope = $scope;

        this.gridContainer = this.enums.IP_LIST_GRID_CONTAINER;
        this.ipListGenericName = this.enums.IP_LIST_GRID_GENERIC_NAME;

        this.domain.ipMapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.ipMaintenanceListGridData,
            "paginate": false
        } );

        this.parentScope = $scope.$parent.$parent.vm;
        this.ipListService = ipMaintenanceListService;
        
        this.results = null;
        var self = this;
        if ( this.vari ) {
            this.ipMaintenanceListGridConfig = this.getListGridConfig( this.vari[0] );
            this.getGridData( this.vari[0] );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.ipMaintenanceListGridConfig = self.getListGridConfig( self.vari[0] );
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

        $scope.$on( 'IP_RECORD_CHANGED', function () {
            self.changeSelectedRow();
        } );
    }

    activate () {
        super.activate();
        this.getInspectionData();
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                super.cleanup();
                let goingTo = super.getGoingToState();
                $log.info( "goingtostate=", goingTo );
                doLogout = false;
                break;
            case "tip:download":
                if ( this.standardAuditObjectiveAttachSettings.viewingDoc ) {
                    this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getListGridConfig ( lang ) {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipListService.getIpMaintenanceListColumns( lang );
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

            let filter = dataGrid.getCombinedFilter();
            $log.info( 'filter', filter );
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            var lastSelectedRow = this.domain.ipSelectRow;
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && lastSelectedRow == null ) {
                e.component.selectRowsByIndexes( 0 );
                if ( e.component.getSelectedRowsData( 0 )[0] ) {
                    e.component.selectRowsByIndexes( 0 );
                    //self.setHeaderInfo(e.component.getSelectedRowsData(0)[0], this.parentScope);
                    self.domain.ipSelectRow = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.currentIpRecordIndex = 0;
                }
            } else if ( lastSelectedRow ) {
                e.component.selectRowsByIndexes( e.component.getRowIndexByKey( lastSelectedRow ) );
                //self.setHeaderInfo(lastSelectedRow, this.parentScope);
            }

            this.domain.ipMapSource.filter( filter ? filter : null );
            this.domain.ipMapSource.sort( sortOptions ? sortOptions : null );

            this.domain.currentIpGridResults = this.domain.ipMapSource.store()._array;

            if ( filter || sortOptions ) {
                this.domain.ipMapSource.load()
                    .done( function ( items ) {
                        $log.info( 'My filtered datasource', items );
                        self.domain.currentIpGridResults = items;
                        if ( !self.firstLoad ) {
                            self.domain.currentIpRecordIndex = 0;
                            self.domain.ipSelectRow = self.domain.currentIpGridResults[self.domain.currentIpRecordIndex];
                            self.changeSelectedRow();
                        } else {
                            self.firstLoad = false;
                        }
                    } );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if ( e.key ) {
                self.domain.ipSelectRow = e.key;
                //self.navigateToTab();
                this.$scope.$parent.vm.userSelectedIpRow();
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.gridContainer, this.ipListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.gridContainer, this.ipListGenericName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    getGridData () {

    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.gridContainer );
        dataGrid.selectRows( [ this.domain.ipSelectRow ], false );
    }
}

export default IpMaintenanceListController;
