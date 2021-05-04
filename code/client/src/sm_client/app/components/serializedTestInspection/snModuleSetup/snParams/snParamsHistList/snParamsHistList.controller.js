// LINT_TAG 65E54E3361CBBE02088403B4A4DD848669DD63C5E8249ED25AD8860CAD8CB376
'use strict';
import $log from 'hlog';
import SnParamsController from '../snParams.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../../grid/grid.controller';

class SnParamsHistListController extends SnParamsController {
    constructor(snParamsHistListService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsHistList', dataService, snparamsdomain, snParamsHistListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.snParamsHistListService = snParamsHistListService;
        this.parentScope = $scope.$parent.$parent.vm;

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        this.snParamsHistListGridContainer = this.enums.SN_SETUP_LIST_GRID_CONTAINER;
        this.snParamsHistListGenericName = this.enums.SN_SETUP_LIST_GRID_GENERIC_NAME;
        this.snParamsHistList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.filter = null;
        this.sortOptions = null;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snParamsHistList tip:logout");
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
            this.snParamsHistListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.snParamsHistListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_EDITABLE', function(event, arg) {
            self.$state.go( "app.snparams.snparamsvalidation");
        });

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('NAV_TO_VALIDATION', function(event, arg) {
            self.navigateToValidationPage();
        });

        // this.domain.createNewDisable = true;
        // this.domain.deleteDisable = true;
        this.loadListData();
    }

    loadListData() {
        if (this.domain.snParamsGridData && this.domain.snParamsGridData.length > 0 ) {
            this.snParamsHistList = this.domain.snParamsGridData ? this.domain.snParamsGridData : [];
            this.resetGridSettings();
        } else {
            this.snParamsHistListService.getSnParamsHistList().then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#snParamsHistListWarningModal").modal("show");
                } else {
                    this.domain.snParamsGridData = data.snSetupList || [];
                    this.snParamsHistList = this.domain.snParamsGridData;
                    this.resetGridSettings();
                }
            });
        }
    }

    resetGridSettings() {
        this.pivotGridConfig = updatePivotGridConfig( this.snParamsHistList );
        let self_ = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.snParamsHistList,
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
        gridConfig.columns = this.snParamsHistListService.getSnParamsListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true,
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 14
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        // gridConfig.headerFilter = { "visible": false };
        gridConfig.height = 500;
        // gridConfig.pageSize = 10;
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

            if (this.domain.snParamsGridData && this.domain.snParamsGridData.length > 0) {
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
                                        self_.domain.currentSnParamsRecordIndex = 0;
                                        self_.setRecord((self.domain.getCurrentGridResults()[self_.domain.currentSnParamsRecordIndex]));
                                        self_.domain.createNewDisable = true;
                                    }
                                });
                        } else if (self_.domain.selectedListRow) {
                            self_.domain.currentSnParamsRecordIndex = self_.domain.getCurrentGridResults().indexOf(self_.domain.selectedListRow);
                            self_.changeSelectedRow();
                        }
                    }
                }

                if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && this.firstLoad) {
                    this.firstLoad = false;
                    var lastSelectedRow = self.domain.getSelectedListRow();
                    if (!lastSelectedRow  || !lastSelectedRow.businessUnit) {
                        e.component.selectRowsByIndexes( 0 );
                        self.snParamsRowData = e.component.getSelectedRowsData( 0 )[0];
                        self.domain.setSelectedListRow( self.snParamsRowData );
                        this.domain.currentSnParamsRecordIndex = this.domain.snParamsGridData.indexOf( self.snParamsRowData );
                        this.domain.selectedListRow =   this.domain.snParamsGridData[this.domain.currentSnParamsRecordIndex];
                        if(this.domain.selectedListRow && this.domain.selectedListRow.revisionDate) {
                            this.domain.selectedListRow.revisionDateString = this.dateToFrmtDateDetailed(this.domain.selectedListRow.revisionDate);
                        }
                        // self.updateHeaderInfo(self.ipGlobalRowData);
                        this.resetFlags();
                    } else if ( lastSelectedRow ) {
                        this.changeSelectedRow();
                    }
                }

                // if ( self.repaintGrid ) { // grid isn't always loading showing all data
                //     self.repaintGrid = false;
                //     dataGrid.repaint();
                // }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToValidationPage();
                } else {
                    this.domain.currentSnParamsRecordIndex = this.domain.snParamsGridData.indexOf( e.data );
                    this.domain.selectedListRow = this.domain.snParamsGridData[this.domain.currentSnParamsRecordIndex];
                    this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.snParamsHistListGridContainer, self.snParamsHistListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.snParamsHistListGridContainer, self.snParamsHistListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.snParamsHistList );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.snParamsHistListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentSnParamsRecordIndex );
        this.domain.selectedListRow.revisionDateString = this.dateToFrmtDateDetailed(this.domain.selectedListRow.revisionDate);
        this.resetFlags();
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

    navigateToValidationPage() {
        this.$state.go( 'app.snparams.snparamsvalidation' );
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.selectedListRow) {
                    if (this.domain.dataChanged && !super.getGoingToState().includes("snparams") ) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#snParamsHistListWarningModal' ).modal( 'show' );
                    }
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

export default SnParamsHistListController;
