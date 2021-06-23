// LINT_TAG 67B6D6ADF3A9465AE8A456FBDCB13171B41D98A725AF623D6AA650F23167255
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import SnParamsController from '../snParams.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring,
    activatePivotGrid, updatePivotGridConfig, gridDoubleClick,
    getAllSortOptions } from '../../../../grid/grid.controller';

class SnParamsHistListController extends SnParamsController {
    constructor(snParamsHistListService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsHistList', dataService, snparamsdomain, snParamsHistListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.timeout = $timeout;
        this.snParamsHistListService = snParamsHistListService;
        this.parentScope = $scope.$parent.$parent.vm;

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        this.snParamsHistListGridContainer = this.enums.SN_SETUP_LIST_GRID_CONTAINER;
        this.snParamsHistListGenericName = this.enums.SN_SETUP_LIST_GRID_GENERIC_NAME;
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
            if (!this.domain.snParamsGridData) {
                this.domain.snParamsGridData = [];
            }
            this.resetGridSettings();
        } else {
            this.snParamsHistListService.getSnParamsHistList().then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#snParamsHistListWarningModal").modal("show");
                } else {
                    this.domain.snParamsGridData = data.snSetupList || [];
                    this.domain.gridConfig = {};
                    this.resetGridSettings();
                }
            });
        }
    }

    resetGridSettings() {
        this.pivotGridConfig = updatePivotGridConfig( this.domain.snParamsGridData );
        let self = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self.domain.snParamsGridData.slice(),
            "paginate": false
        } );
        this.domain.setCurrentGridResults(this.mapSource.store()._array.slice());
        this.firstLoad = true;
        this.sortOptions = null;
        this.filter = null;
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
            "pageSize": 10
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        // gridConfig.headerFilter = { "visible": false };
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

            if (self.domain.snParamsGridData && self.domain.snParamsGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!lodash.isEqual(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                        self.domain.selectedListRow = null;
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedListRow == null) {
                        self.domain.setSelectedListRow(self.domain.currentGridResults[0]);
                    }
                    self.domain.currentSnParamsRecordIndex = self.domain.currentGridResults.indexOf(self.domain.selectedListRow);
                    if (self.domain.currentSnParamsRecordIndex >= 0) {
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
                            self.timeout(()=> {
                                e.component.repaint();
                            }, 100);
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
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
            getToolBarConfig( e, self, self.snParamsHistListGridContainer, self.snParamsHistListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton, gridConfig.columns );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.domain.snParamsGridData );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.snParamsHistListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false ).then(()=>{
            this.timeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentSnParamsRecordIndex);
            }, 100);
        });
        this.domain.selectedListRow.revisionDateString = this.dateToFrmtDateDetailed(this.domain.selectedListRow.revisionDate);
        this.resetFlags();
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentSnParamsRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentSnParamsRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentSnParamsRecordIndex = 0;
                this.domain.setSelectedListRow(this.domain.currentGridResults[0]);
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    clearGridSelection() {
        this.domain.currentSnParamsRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.snParamsHistListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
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
