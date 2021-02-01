// LINT_TAG FBFC6D9E12BB013C179DFC39B8E095944B313124F423D24F8A99A52C0826DFCC
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';

import FaiController from '../fai.controller';

class FaiListController extends FaiController {
    constructor ( faiListService, dataService, $state, faidomain, $stateParams, $q, $scope, $timeout ) {
        super( 'faiList', dataService, faidomain, faiListService, $state, $stateParams, $q, $scope, $timeout );

        this.faiListSvc = faiListService;
        this.gridContainer = this.enums.FAI_LIST_GRID_CONTAINER;
        this.faiListGridName = this.enums.FAI_LIST_GRID_GENERIC_NAME;

        this.domain.mapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.faiListData,
            "paginate": false
        } );

        this.activate();

        var self = this;
        $scope.$on( 'FAI_RECORD_CHANGED', function () {
            self.changeSelectedRow();
        } );

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "faiList tip:logout", event );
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
        this.faiListGridConfig = this.getListGridConfig( this.vari[0] );
    }

    getListGridConfig ( lang ) {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.service.getFaiListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell'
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
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.gridContainer );
            //  let filter =  dataGrid.getCombinedFilter();
            //   $log.info('filter', filter);
            //   filter = ['auditStatus', '<>', 'C'];
            //  dataGrid.dataSource.filter(['auditStatus', '<>', 'C']);

            let filter = dataGrid.getCombinedFilter();
            $log.info( 'filter', filter );
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            // if(filter){
            //     this.domain.setSelectedListRow(null);
            // }

            var lastSelectedRow = this.domain.getSelectedListRow();
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && (lastSelectedRow == null || Object.keys(lastSelectedRow).length === 0)) {
                self.domain.faiListIdx = 0;
                e.component.selectRowsByIndexes( [ 0 ] );
                if ( e.component.getSelectedRowsData( 0 )[0] ) {
                    self.domain.setSelectedListRow( e.component.getSelectedRowsData( 0 )[0] );
                    self.domain.faiListIdx = 0;
                    self.domain.selectedRow = e.component.getSelectedRowsData( 0 )[0];
                    self.setCurrentRecordFromSelected();
                }
            } else if ( lastSelectedRow ) {
                self.domain.faiListIdx = e.component.getRowIndexByKey( lastSelectedRow );
                e.component.selectRowsByIndexes( [ self.domain.faiListIdx ] );
            }

            this.domain.mapSource.filter( filter ? filter : null );
            this.domain.mapSource.sort( sortOptions ? sortOptions : null );

            this.domain.setCurrentGridResults( this.domain.mapSource.store()._array );

            if ( filter || sortOptions ) {
                this.domain.mapSource.load()
                    .done( function ( items ) {
                        $log.info( 'My filtered datasource', items );
                        self.domain.setCurrentGridResults( items );
                        self.changeSelectedRow();
                    } );
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                if (gridDoubleClick(e)) {
                    this.$state.go( 'app.fai.faiinspect' );
                } else {
                    self.domain.selectedRow = e.key;
                    self.domain.faiListIdx = e.component.getRowIndexByKey( e.key );
                    this.setCurrentRecordFromSelected();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.gridContainer, this.faiListGridName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.gridContainer, this.faiListGridName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    changeSelectedRow () {
        $log.info( "changeSelectedRow: ", this.domain.selectedRow );
        let dataGrid = getGridInstance( this.gridContainer );
        dataGrid.selectRows( this.domain.selectedRow, false );
    }
}

export default FaiListController;

