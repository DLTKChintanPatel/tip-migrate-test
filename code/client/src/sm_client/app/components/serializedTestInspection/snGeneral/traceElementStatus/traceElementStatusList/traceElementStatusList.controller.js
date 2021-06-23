// LINT_TAG 7AE62C67D549D91DAAA55AC72261B830F6F9BCD916230F148B839FBA77B2B5C8
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import TraceElementStatusController from '../traceElementStatus.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring,
    activatePivotGrid, updatePivotGridConfig, gridDoubleClick,
    gridGetSelectedRowsDataAll, getAllSortOptions } from '../../../../grid/grid.controller';

class TraceElementStatusListController extends TraceElementStatusController {
    constructor(traceElementStatusListService, dataService, $state, traceelementstatusdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('traceElementStatusList', dataService, traceelementstatusdomain, traceElementStatusListService, $state, $stateParams, $q, $scope, $timeout);

        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.timeout = $timeout;
        this.domain = traceelementstatusdomain;
        this.traceElementStatusListService = traceElementStatusListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.traceElementStatusListGridContainer = this.enums.VIEW_DPM_RESULTS_LIST_GRID_CONTAINER;
        this.traceElementStatusListGenericName = this.enums.VIEW_DPM_RESULTS_LIST_GENERIC_NAME;
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.multipleSelection = false;
        this.filter = null;
        this.sortOptions = null;

        if (!this.domain.traceElementStatusGridData) {
            this.domain.traceElementStatusGridData = [];
        }

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("traceElementStatusList tip:logout");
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
            this.traceElementStatusListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.traceElementStatusListGridConfig = self.listGetGridConfig( self );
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
        this.pivotGridConfig = updatePivotGridConfig( this.domain.traceElementStatusGridData );
        let self = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self.domain.traceElementStatusGridData.slice(),
            "paginate": false
        } );
        this.domain.setCurrentGridResults(this.mapSource.store()._array.slice());
        this.firstLoad = true;
        this.sortOptions = null;
        this.filter = null;
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.traceElementStatusListService.getListGridColumns( this.vari[0] );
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

            if (this.domain.traceElementStatusGridData && this.domain.traceElementStatusGridData.length > 0) {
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
                    self.domain.currentTraceElementStatusRecordIndex = self.domain.currentGridResults.indexOf(self.domain.selectedListRow);
                    if (self.domain.currentTraceElementStatusRecordIndex >= 0) {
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
                    this.domain.currentTraceElementStatusRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentTraceElementStatusRecordIndex];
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
        gridConfig.stateStoring = initGridStateStoring( self, self.traceElementStatusListGridContainer, self.traceElementStatusListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.traceElementStatusListGridContainer, self.traceElementStatusListGenericName,
                self.gridConfigList, self.vari[0], self.qyeryButton, gridConfig.columns );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.domain.traceElementStatusGridData );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.traceElementStatusListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false ).then(()=>{
            this.timeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentTraceElementStatusRecordIndex);
            }, 100);
        });
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentTraceElementStatusRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentTraceElementStatusRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentTraceElementStatusRecordIndex = 0;
                this.domain.setSelectedListRow(this.domain.currentGridResults[0]);
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    clearGridSelection() {
        this.domain.currentTraceElementStatusRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.traceElementStatusListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    navigateToDetailPage() {
        this.$state.go( 'app.traceelementstatus.traceelementstatusformview' );
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.dataChanged ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#traceElementStatusListWarningModal' ).modal( 'show' );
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

export default TraceElementStatusListController;
