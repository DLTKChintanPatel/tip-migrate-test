// LINT_TAG 5A836DEEE220BD5B840049A21F064AE244789C4C76F47BD48CEE4BB88B7ACC26
'use strict';
import $log from 'hlog';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

import RiFaiController from '../riFai.controller';

class RiFaiListController extends RiFaiController {
    constructor ( riFaiListService, dataService, $state, rifaidomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'riFaiList', dataService, rifaidomain, riFaiListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.riFaiListSvc = riFaiListService;
        this.gridContainer = this.enums.FAI_LIST_GRID_CONTAINER;
        this.riFaiListGridName = this.enums.FAI_LIST_GRID_GENERIC_NAME;

        this.domain.mapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.riFaiListData,
            "paginate": false
        } );

        this.activate();

        var self = this;
        $scope.$on( 'FAI_RECORD_CHANGED', function () {
            self.changeSelectedRow();
        } );

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "riFaiList tip:logout", event );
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
        this.riFaiListGridConfig = this.getListGridConfig( this.vari[0] );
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
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        // gridConfig.paginate = false;
        // gridConfig.scrolling = {
        //     "mode": 'virtual'
        // };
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
            if ( keys.length == 0 && lastSelectedRow == null ) {
                self.domain.riFaiListIdx = 0;
                e.component.selectRowsByIndexes( [ 0 ] );
                if ( e.component.getSelectedRowsData( 0 )[0] ) {
                    self.domain.setSelectedListRow( e.component.getSelectedRowsData( 0 )[0] );
                    self.domain.riFaiListIdx = 0;
                    self.domain.selectedRow = e.component.getSelectedRowsData( 0 )[0];
                    self.setCurrentRecordFromSelected();
                }
            } else if ( lastSelectedRow ) {
                self.domain.riFaiListIdx = e.component.getRowIndexByKey(lastSelectedRow);
                if (self.domain.riFaiListIdx == -1 && self.domain.riFaiListData && self.domain.riFaiListData.length > 0) {
                    self.domain.riFaiListIdx = 0;
                    self.domain.selectedRow = self.domain.riFaiListData[0];
                }
                e.component.selectRowsByIndexes([ self.domain.riFaiListIdx ]);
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
                if (this.doubleClickDelay) {
                    this.doubleClickDelay = false;
                    self.domain.selectedRow = e.key;
                    self.domain.riFaiListIdx = e.component.getRowIndexByKey(e.key);
                    this.setCurrentRecordFromSelected();
                    this.timeout(() => {
                        this.$state.go("app.rifai.rifaiinspect");
                    }, 300);
                } else {
                    if (!this.doubleClickDelay) {
                        this.doubleClickDelay = true;
                        this.timeout(() => {
                            if (this.doubleClickDelay) {
                                self.domain.selectedRow = e.key;
                                self.domain.riFaiListIdx = e.component.getRowIndexByKey(e.key);
                                this.setCurrentRecordFromSelected();
                            }
                        }, 305);
                    }
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.gridContainer, this.riFaiListGridName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.gridContainer, this.riFaiListGridName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    changeSelectedRow () {
        $log.info( "changeSelectedRow: ", this.domain.selectedRow );
        let dataGrid = getGridInstance( this.gridContainer );
        dataGrid.selectRows( this.domain.selectedRow, false );
        this.scrollToSelectedListRow(dataGrid, this.domain.riFaiListData.indexOf(this.domain.selectedRow));
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }
}

export default RiFaiListController;

