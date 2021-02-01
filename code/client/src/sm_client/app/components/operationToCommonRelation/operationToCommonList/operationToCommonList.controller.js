// LINT_TAG 14705B29AEC9C74B1F78CB8A38B665D5CB5B5085D151CE14CC9A182371CACE37
'use strict';
import $log from 'hlog';
import OperationToCommonRelationController from '../operationToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class OperationToCommonListController extends OperationToCommonRelationController {
    constructor ( operationToCommonListService, dataService, $state, operationtocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'operationToCommonList', dataService, operationtocommonrelationdomain, operationToCommonListService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.operationToCommonListService = operationToCommonListService;
        this.domain = operationtocommonrelationdomain;
        this.queryButton = false;
        this.operationToCommonListGridContainer = this.enums.OPERATION_TO_COMMON_LIST_GRID_CONTAINER;
        this.operationToCommonListGenericName = this.enums.OPERATION_TO_COMMON_LIST_GENERIC_NAME;
        this.operationToCommonListGridCanEdit = false;
        this.operationToCommonListGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.firstLoad = true;
        this.loadData();
        let self1 = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'OPERATION_RECORD_CHANGED', function ( event, arg ) {
            self1.changeSelectedRow();
        } );

        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.operationToCommonGridData,
            "paginate": false
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "opCodeToCommonCriteria tip:logout" );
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
        if ( this.domain.operationToCommonGridData ) {
            this.operationToCommonListGridData = this.domain.operationToCommonGridData;
        } else {
            this.operationToCommonListGridData = [];
        }
        this.operationToCommonListGridConfig = this.listGetGridConfig( this );
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.operationToCommonListService.getListGridColumns( this.vari[0] );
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
            let dataGrid = getGridInstance( self.operationToCommonListGridContainer );

            
            if ( this.firstLoad ) {
                this.firstLoad = false;
                if ( this.domain.operationToCommonGridData.length > 0 ) {
                    let filter = dataGrid.getCombinedFilter();
                    $log.info( 'filter', filter );
                    let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                    let lastSelectedRow = self.domain.currentSelectedOperationRecord;
                    let keys = dataGrid.getSelectedRowKeys();
                    if ( keys.length == 0 && ( lastSelectedRow == null || angular.equals( lastSelectedRow, {} ) ) ) {
                        e.component.selectRowsByIndexes( 0 );
                        self.operationToCommonRowData = e.component.getSelectedRowsData( 0 )[0];
                        if ( self.operationToCommonRowData ) {
                            this.domain.currentSelectedOperationRecord = self.operationToCommonRowData;
                        }
                    } else if ( lastSelectedRow ) {
                        this.changeSelectedRow();
                    }

                    self.mapSource.filter( filter ? filter : null );
                    self.mapSource.sort( sortOptions ? sortOptions : null );

                    self.domain.currentOperationToCommonGridResults = self.mapSource.store()._array;

                    let self_ = this;
                    if ( filter || sortOptions ) {
                        self_.mapSource.load()
                            .done( function ( items ) {
                                $log.info( 'My filtered datasource', items );
                                self_.domain.currentOperationToCommonGridResults = items;
                                if ( !self_.domain.firstLoad ) {
                                    self_.domain.currentRecordIndex = 0;
                                    self_.setRecord( ( self.domain.currentOperationToCommonGridResults[self_.domain.currentRecordIndex] ), self.parentScope );
                                    self_.changeSelectedRow();
                                } else {
                                    self_.domain.firstLoad = false;
                                }
                            } );
                    }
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
                    this.$state.go( "app.operationtocommonrelation.operationtocommoncriteria" );
                } else {
                    this.domain.currentSelectedOperationRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentOperationToCommonGridResults.indexOf( e.data );
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.operationToCommonListGridContainer );
        dataGrid.selectRows( this.domain.currentSelectedOperationRecord, false );
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex );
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

export default OperationToCommonListController;