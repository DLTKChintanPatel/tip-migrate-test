// LINT_TAG F3BA05206DA97118140BB23B2CBB3FB2703C4410443D0088244CB6F965D805C9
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
        this.filter = null;
        this.sortOptions = null;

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

            if (this.domain.serialNumAssignmentsGridData && this.domain.serialNumAssignmentsGridData.length > 0) {
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    if (self.mapSource) {
                        self.mapSource.filter(self.filter ? self.filter : null);
                        self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                        self.domain.setCurrentGridResults(self.mapSource.store()._array);
                        let self_ = self;
                        if (newFilter || newSortOptions) {
                            self.mapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self_.domain.setCurrentGridResults(items);
                                    if (!self_.firstLoad) {
                                        self_.domain.currentSerialNumAssignmentsRecordIndex = 0;
                                        self_.setRecord((self.domain.getCurrentGridResults()[self_.domain.currentSerialNumAssignmentsRecordIndex]), this.parentScope, false);
                                        self_.changeSelectedRow();
                                        self_.domain.createNewDisable = true;
                                    }
                                });
                        } else if (self_.domain.selectedListRow) {
                            self_.domain.currentSerialNumAssignmentsRecordIndex = self_.domain.getCurrentGridResults().indexOf(self_.domain.selectedListRow);
                            self_.changeSelectedRow();
                        }
                    }
                }

                if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && this.firstLoad) {
                    this.firstLoad = false;
                    var lastSelectedRow = self.domain.getSelectedListRow();
                    var keys = e.component.getSelectedRowKeys();
                    if ( keys.length == 0 && lastSelectedRow == null ) {
                        e.component.selectRowsByIndexes( 0 );
                        self.serialNumAssignmentsRowData = e.component.getSelectedRowsData( 0 )[0];
                        self.domain.setSelectedListRow( self.serialNumAssignmentsRowData );
                        this.domain.currentSerialNumAssignmentsRecordIndex = this.domain.currentGridResults.indexOf( self.serialNumAssignmentsRowData );
                        // self.updateHeaderInfo(self.critRowData);
                    } else if ( lastSelectedRow ) {
                        this.changeSelectedRow();
                    }
                }

                // if ( Object.keys( self.domain.getNcData() ).length == 0 ) {
                //     self.loadSelectedListRow( self.domain.selectedListRow );
                // }

                if ( self.repaintGrid ) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    e.component.repaint();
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
