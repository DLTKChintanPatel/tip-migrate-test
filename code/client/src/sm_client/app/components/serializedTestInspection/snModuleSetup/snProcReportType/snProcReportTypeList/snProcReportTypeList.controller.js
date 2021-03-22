// LINT_TAG AAFB5C7DF9657E0F2597D539EE02E0BE60FAD81177D98F986DE7F7A6A1C932F3
'use strict';
import $log from 'hlog';
import SnProcReportTypeController from '../snProcReportType.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../../grid/grid.controller';

class SnProcReportTypeListController extends SnProcReportTypeController {
    constructor(snProcReportTypeListService, dataService, $state, snprocreporttypedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snProcReportTypeList', dataService, snprocreporttypedomain, snProcReportTypeListService, $state, $stateParams, $q, $scope, $timeout);

        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snprocreporttypedomain;
        this.snProcReportTypeListService = snProcReportTypeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        this.snProcReportTypeListGridContainer = this.enums.SN_PROC_REPORT_TYPE_LIST_GRID_CONTAINER;
        this.snProcReportTypeListGenericName = this.enums.SN_PROC_REPORT_TYPE_LIST_GENERIC_NAME;
        this.snProcReportTypeList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.multipleSelection = false;
        this.filter = null;
        this.sortOptions = null;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snProcReportTypeList tip:logout");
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
            this.snProcReportTypeListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.snProcReportTypeListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });

        this.domain.setCurrentGridResults(this.domain.snProcReportTypeGridData);
        // this.domain.createNewDisable = true;
        // this.domain.deleteDisable = true;
        this.loadListData();
    }

    loadListData() {
        if (this.domain.snProcReportTypeGridData && this.domain.snProcReportTypeGridData.length > 0 && this.$state.previousState.name.includes("snprocreporttype")) {
            this.snProcReportTypeList = this.domain.snProcReportTypeGridData ? this.domain.snProcReportTypeGridData : [];
            this.resetGridSettings();
        } else {
            this.snProcReportTypeListService.getSnProcReportTypeList().then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#snParamsHistListWarningModal").modal("show");
                } else {
                    this.domain.snProcReportTypeGridData = data.reportTypeList || [];
                    this.snProcReportTypeList = this.domain.snProcReportTypeGridData;
                    this.resetGridSettings();
                }
            });
            this.domain.saveDataDisable = true;
        }
    }

    resetGridSettings() {
        this.pivotGridConfig = updatePivotGridConfig( this.snProcReportTypeList );
        let self_ = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.snProcReportTypeList,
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
        gridConfig.columns = this.snProcReportTypeListService.getListGridColumns( this.vari[0] );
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

            if (this.domain.snProcReportTypeGridData && this.domain.snProcReportTypeGridData.length > 0) {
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
                                        self_.domain.currentSnProcReportTypeRecordIndex = 0;
                                        self_.setRecord((self.domain.getCurrentGridResults()[self_.domain.currentSnProcReportTypeRecordIndex]), this.parentScope, false);
                                        self_.changeSelectedRow();
                                        self_.domain.createNewDisable = true;
                                    }
                                });
                        } else if (self_.domain.selectedListRow) {
                            self_.domain.currentSnProcReportTypeRecordIndex = self_.domain.getCurrentGridResults().indexOf(self_.domain.selectedListRow);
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
                        self.snProcReportTypeRowData = e.component.getSelectedRowsData( 0 )[0];
                        self.domain.setSelectedListRow( self.snProcReportTypeRowData );
                        this.domain.currentSnProcReportTypeRecordIndex = this.domain.currentGridResults.indexOf( self.snProcReportTypeRowData );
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
                    this.domain.currentSnProcReportTypeRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentSnProcReportTypeRecordIndex];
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
        gridConfig.stateStoring = initGridStateStoring( self, self.snProcReportTypeListGridContainer, self.snProcReportTypeListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.snProcReportTypeListGridContainer, self.snProcReportTypeListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.snProcReportTypeList );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.snProcReportTypeListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentSnProcReportTypeRecordIndex );
        // this.updateHeaderInfo(this.domain.selectedListRow);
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
        this.$state.go( 'app.snprocreporttype.snprocreporttypegeneral' );
    }
}

export default SnProcReportTypeListController;
