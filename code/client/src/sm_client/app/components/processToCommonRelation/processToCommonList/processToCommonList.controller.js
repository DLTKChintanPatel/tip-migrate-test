// LINT_TAG 4F0DA5A64C015E52C728B9BB5FACEC9DCFAB4441368659C71C86C1726BFCFE71
'use strict';
import $log from 'hlog';
import ProcessToCommonRelationController from '../processToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class ProcessToCommonListController extends ProcessToCommonRelationController {
    constructor ( processToCommonListService, dataService, $state, processtocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'processToCommonList', dataService, processtocommonrelationdomain, processToCommonListService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.processToCommonListService = processToCommonListService;
        this.domain = processtocommonrelationdomain;
        this.queryButton = false;
        this.processToCommonListGridContainer = this.enums.PROCESS_TO_COMMON_LIST_GRID_CONTAINER;
        this.processToCommonListGenericName = this.enums.PROCESS_TO_COMMON_LIST_GENERIC_NAME;
        this.processToCommonListGridCanEdit = false;
        this.processToCommonListGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.loadData();
        let self1 = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'PROCESS_RECORD_CHANGED', function ( event, arg ) {
            self1.changeSelectedRow();
            let dataGrid = getGridInstance(self1.processToCommonListGridContainer);
            self1.gridScrollToRow(dataGrid, self1.domain.currentRecordIndex);
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "comminCrit tip:logout" );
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

        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.processToCommonGridData,
            "paginate": false
        } );
    }

    loadData () {
        if ( this.domain.processToCommonGridData ) {
            this.processToCommonListGridData = this.domain.processToCommonGridData;
        } else {
            this.processToCommonListGridData = [];
        }
        this.processToCommonListGridConfig = this.listGetGridConfig( this );
        // setTimeout(() => { gridScrollToRow( this.processToCommonListGridContainer, this.domain.currentRecordIndex ); }, 500);
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.processToCommonListService.getListGridColumns( this.vari[0] );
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
            let dataGrid = getGridInstance( self.processToCommonListGridContainer );

            if ( this.domain.processToCommonGridData.length > 0 ) {
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedProcessRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && ( lastSelectedRow == null || angular.equals( lastSelectedRow, {} ) ) ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.processToCommonRowData = e.component.getSelectedRowsData( 0 )[0];
                    if ( self.processToCommonRowData ) {
                        this.domain.currentSelectedProcessRecord = self.processToCommonRowData;
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter( filter ? filter : null );
                self.mapSource.sort( sortOptions ? sortOptions : null );

                self.domain.currentProcessToCommonGridResults = self.mapSource.store()._array;

                let self_ = this;
                if ( filter || sortOptions ) {
                    self_.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self_.domain.currentProcessToCommonGridResults = items;
                            if ( !self_.domain.firstLoad ) {
                                self_.domain.currentRecordIndex = 0;
                                self_.setRecord( ( self.domain.currentProcessToCommonGridResults[self_.domain.currentRecordIndex] ), self.parentScope );
                                self_.changeSelectedRow();
                            } else {
                                self_.domain.firstLoad = false;
                            }
                        } );
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go( "app.processtocommonrelation.processtocommoncriteria" );
                } else {
                    this.domain.currentSelectedProcessRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentProcessToCommonGridResults.indexOf( e.data );
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.processToCommonListGridContainer );
        dataGrid.selectRows( this.domain.currentSelectedProcessRecord, false );
        // gridScrollToRow( this.processToCommonListGridContainer, this.domain.currentRecordIndex );
    }

    gridScrollToRow ( dataGrid, rowIndex ) {
        if (rowIndex >= 0) {
            let scrollable = dataGrid.getScrollable();
            let selectedRowElements = dataGrid.getCellElement(rowIndex, 0);
            if (selectedRowElements) {
                setTimeout(() => {
                    scrollable.scrollToElement(selectedRowElements.parent());
                }, 0);
            }
        }
    }
}

export default ProcessToCommonListController;