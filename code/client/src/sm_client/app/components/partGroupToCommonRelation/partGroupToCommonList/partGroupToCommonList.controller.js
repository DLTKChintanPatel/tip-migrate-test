// LINT_TAG 9A76CA30C645A7A839916F72C143BE38771DB4386C49236F87B7AF982350876C
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from '../partGroupToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class PartGroupToCommonListController extends PartGroupToCommonRelationController {
    constructor ( partGroupToCommonListService, dataService, $state, partgrouptocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'partGroupToCommonList', dataService, partgrouptocommonrelationdomain, partGroupToCommonListService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.partGroupToCommonListService = partGroupToCommonListService;
        this.domain = partgrouptocommonrelationdomain;
        this.queryButton = false;
        this.partGroupToCommonListGridContainer = this.enums.PART_GROUP_TO_COMMON_LIST_GRID_CONTAINER;
        this.partGroupToCommonListGenericName = this.enums.PART_GROUP_TO_COMMON_LIST_GENERIC_NAME;
        this.partGroupToCommonListGridCanEdit = false;
        this.partGroupToCommonListGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.loadData();
        let self1 = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'PART_GROUP_RECORD_CHANGED', function ( event, arg ) {
            self1.changeSelectedRow();
        } );

        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.partGroupToCommonGridData,
            "paginate": false
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "pgrpToCommonCriteria tip:logout" );
            self1.removeOrAddListeners( false );
            var doLogout = self1.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self1.logout( true );
            } else {
                self1.springlogout();
            }
        } );
    }

    loadData () {
        if ( this.domain.partGroupToCommonGridData ) {
            this.partGroupToCommonListGridData = this.domain.partGroupToCommonGridData;
        } else {
            this.partGroupToCommonListGridData = [];
        }
        this.partGroupToCommonListGridConfig = this.listGetGridConfig( this );
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.partGroupToCommonListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = getGridInstance( self.partGroupToCommonListGridContainer );

            if ( this.domain.partGroupToCommonGridData.length > 0 ) {
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedPartGroupRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && ( lastSelectedRow == null || angular.equals( lastSelectedRow, {} ) ) ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.partGroupToCommonRowData = e.component.getSelectedRowsData( 0 )[0];
                    if ( self.partGroupToCommonRowData ) {
                        this.domain.currentSelectedPartGroupRecord = self.partGroupToCommonRowData;
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter( filter ? filter : null );
                self.mapSource.sort( sortOptions ? sortOptions : null );

                self.domain.currentPartGroupToCommonGridResults = self.mapSource.store()._array;

                let self_ = this;
                if ( filter || sortOptions ) {
                    self_.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self_.domain.currentPartGroupToCommonGridResults = items;
                            if ( !self_.domain.firstLoad ) {
                                self_.domain.currentRecordIndex = 0;
                                self_.setRecord( ( self.domain.currentPartGroupToCommonGridResults[self_.domain.currentRecordIndex] ), self.parentScope );
                                self_.changeSelectedRow();
                            } else {
                                self_.domain.firstLoad = false;
                            }
                        } );
                }
            } else {
                self.domain.currentPartGroupToCommonGridResults = [];
                self.domain.currentSelectedPartGroupRecord = null;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go( "app.partgrouptocommonrelation.partgrouptocommoncriteria" );
                } else {
                    this.domain.currentSelectedPartGroupRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentPartGroupToCommonGridResults.indexOf( e.data );
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.partGroupToCommonListGridContainer );
        dataGrid.selectRows( this.domain.currentSelectedPartGroupRecord, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentRecordIndex );
    }

    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            if (pgSize) {
                let pageIndex = Math.floor( rowIndex / pgSize );
                if ( pageIndex !== dataGrid.pageIndex() ) {
                    dataGrid.pageIndex( pageIndex );
                }
            }
        }
    }
}

export default PartGroupToCommonListController;
