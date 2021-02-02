// LINT_TAG D43EFC6317B86B406F503C8D0C5FF261EF2A603500C55F09209854478CDF7A6A
'use strict';
import $log from 'hlog';
import SerialNumAssignmentsController from '../serialNumAssignments.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../../grid/grid.controller';

class SerialNumAssignmentsListController extends SerialNumAssignmentsController {
    constructor(serialNumAssignmentsListService, dataService, $state, serialnumassignmentsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('serialNumAssignmentsList', dataService, serialnumassignmentsdomain, serialNumAssignmentsListService, $state, $stateParams, $q, $scope, $timeout);

        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = serialnumassignmentsdomain;
        this.serialNumAssignmentsListService = serialNumAssignmentsListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.serialNumAssignmentsListGridContainer = this.enums.SN_SERIAL_ASSIGNS_LIST_GRID_CONTAINER;
        this.serialNumAssignmentsListGenericName = this.enums.SN_SERIAL_ASSIGNS_LIST_GENERIC_NAME;
        this.serialNumAssignmentsList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.multipleSelection = false;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("serialNumAssignmentsList tip:logout");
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

        if ( this.vari ) {
            this.serialNumAssignmentsListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.serialNumAssignmentsListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });

        this.loadListData();
    }

    loadListData() {
        this.serialNumAssignmentsList = this.domain.serialNumAssignmentsGridData ? this.domain.serialNumAssignmentsGridData : [];
        this.pivotGridConfig = updatePivotGridConfig( this.serialNumAssignmentsList );
        let self_ = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.serialNumAssignmentsList,
            "paginate": false
        } );
        if (this.domain.newQueryExecuted) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentRecordIndex = 0;
        }
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.serialNumAssignmentsListService.getListGridColumns( this.vari[0], this.domain.snPwadmin.allowSecControlData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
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
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);

            if ( this.domain.serialNumAssignmentsGridData && this.domain.serialNumAssignmentsGridData.length > 0 && this.firstLoad ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( self.serialNumAssignmentsListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.serialNumAssignmentsRowData = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.setSelectedListRow( self.serialNumAssignmentsRowData );
                    this.domain.currentSerialNumAssignmentsRecordIndex = this.domain.currentGridResults.indexOf( self.serialNumAssignmentsRowData );
                    // self.updateHeaderInfo(self.critRowData);
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter( filter ? filter : null );
                self.mapSource.sort( sortOptions ? sortOptions : null );

                self.domain.setCurrentGridResults( self.mapSource.store()._array );

                let self_ = this;
                if ( filter || sortOptions ) {
                    self_.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self_.domain.setCurrentGridResults( items );
                            if ( !self_.firstLoad ) {
                                self_.domain.currentRecordIndex = 0;
                                self_.setRecord( ( self.domain.getCurrentGridResults()[self_.domain.currentRecordIndex] ), self.parentScope );
                                self_.changeSelectedRow();
                                self_.domain.createNewDisable = true;
                            // } else {
                            //     self_.firstLoad = false;
                            }
                        } );
                // } else {
                //     self_.firstLoad = false;
                }

                // if ( Object.keys( self.domain.getNcData() ).length == 0 ) {
                //     self.loadSelectedListRow( self.domain.selectedListRow );
                // }

                if ( self.repaintGrid ) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.domain.currentSerialNumAssignmentsRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex];
                    this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.serialNumAssignmentsListGridContainer, self.serialNumAssignmentsListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.serialNumAssignmentsListGridContainer, self.serialNumAssignmentsListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.serialNumAssignmentsList );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.serialNumAssignmentsListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentSerialNumAssignmentsRecordIndex );
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    navigateToDetailPage() {
        this.$state.go( 'app.serialnumassignments.serialnumassignmentsformview' );
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.dataChanged && !super.getGoingToState().includes("serialnumassignments") ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#serialNumAssignmentsListWarningModal' ).modal( 'show' );
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default SerialNumAssignmentsListController;
