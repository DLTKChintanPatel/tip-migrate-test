// LINT_TAG 9A847DC84458E0E9C38FDD314C93913C6416DE1D5671279D12B85DCC18F5D009
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import SerialNumAssignmentsController from '../serialNumAssignments.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring,
    activatePivotGrid, updatePivotGridConfig, gridDoubleClick,
    gridGetSelectedRowsDataAll, getAllSortOptions } from '../../../../grid/grid.controller';

class SerialNumAssignmentsListController extends SerialNumAssignmentsController {
    constructor(serialNumAssignmentsListService, dataService, $state, serialnumassignmentsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('serialNumAssignmentsList', dataService, serialnumassignmentsdomain, serialNumAssignmentsListService, $state, $stateParams, $q, $scope, $timeout);

        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.timeout = $timeout;
        this.domain = serialnumassignmentsdomain;
        this.serialNumAssignmentsListService = serialNumAssignmentsListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.serialNumAssignmentsListGridContainer = this.enums.SN_SERIAL_ASSIGNS_LIST_GRID_CONTAINER;
        this.serialNumAssignmentsListGenericName = this.enums.SN_SERIAL_ASSIGNS_LIST_GENERIC_NAME;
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

        $scope.$on('DELETE_RECORD', () => {
            self.loadListData();
            self.changeSelectedRow();
        });

        this.loadListData();
    }

    loadListData() {
        if (!this.domain.serialNumAssignmentsGridData) {
            this.domain.serialNumAssignmentsGridData = [];
        }
        this.pivotGridConfig = updatePivotGridConfig( this.domain.serialNumAssignmentsGridData );
        let self = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self.domain.serialNumAssignmentsGridData.slice(),
            "paginate": false
        } );
        this.domain.setCurrentGridResults(this.mapSource.store()._array.slice());
        this.firstLoad = true;
        this.sortOptions = null;
        this.filter = null;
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
            "enabled":  false,
            "pageSize": 10
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            $log.info( 'onContentReady', e );
            superOnContentReady(e);

            if (self.domain.serialNumAssignmentsGridData && self.domain.serialNumAssignmentsGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!lodash.isEqual(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedListRow == null) {
                        self.domain.setSelectedListRow(self.domain.currentGridResults[0]);
                    }
                    self.domain.currentSerialNumAssignmentsRecordIndex = self.domain.currentGridResults.indexOf(self.domain.selectedListRow);
                    if (self.domain.currentSerialNumAssignmentsRecordIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.setCurrentGridResults(self.mapSource.store()._array.slice());

                    if (self.filter || self.sortOptions) {
                        self.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.setCurrentGridResults(items);
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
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
            getToolBarConfig( e, self, self.serialNumAssignmentsListGridContainer, self.serialNumAssignmentsListGenericName,
                self.gridConfigList, self.vari[0], self.qyeryButton, gridConfig.columns );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.domain.serialNumAssignmentsGridData );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.serialNumAssignmentsListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false ).then(() => {
            this.timeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentSerialNumAssignmentsRecordIndex);
            }, 100);
        });
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentSerialNumAssignmentsRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentSerialNumAssignmentsRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentSerialNumAssignmentsRecordIndex = 0;
                this.domain.setSelectedListRow(this.domain.currentGridResults[0]);
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    clearGridSelection() {
        this.domain.currentSerialNumAssignmentsRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.serialNumAssignmentsListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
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
