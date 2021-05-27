// LINT_TAG 245567834B20F137C6C67A03C385D979BD108E750F005FF2D1FDD77D8A7866DC
'use strict';
import $log from 'hlog';
import IpGlobalParamsController from '../ipGlobalParams.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';

class IpGlobalParamsHistoryController extends IpGlobalParamsController {
    constructor(ipGlobalParamsHistoryService, dataService, $state, ipglobalparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipGlobalParamsHistory', dataService, ipglobalparamsdomain, ipGlobalParamsHistoryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = ipglobalparamsdomain;
        this.ipGlobalParamsHistoryService = ipGlobalParamsHistoryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        this.ipGlobalParamsHistoryGridContainer = this.enums.IP_SETUP_HISTORY_LIST_GRID_CONTAINER;
        this.ipGlobalParamsHistoryGenericName = this.enums.IP_SETUP_HISTORY_LIST_GRID_GENERIC_NAME;
        this.ipGlobalParamsHistory = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipGlobalParamsHistory tip:logout");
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
            this.ipGlobalParamsHistoryGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.ipGlobalParamsHistoryGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('NAV_TO_ACTIVATION', function(event, arg) {
            self.navigateToActivationPage();
        });

        // this.domain.createNewDisable = true;
        // this.domain.deleteDisable = true;
        this.loadListData();
    }

    loadListData() {
        if (this.domain.globalParamsGridData && this.domain.globalParamsGridData.length > 0 && this.$state.previousState.name.includes("ipglobalparams")) {
            this.ipGlobalParamsHistory = this.domain.globalParamsGridData ? angular.copy(this.domain.globalParamsGridData) : [];
            this.resetGridSettings();
        } else {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.ipGlobalParamsHistoryService.getIpGlobalParamsHistoryList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#ipGlobalParamsHistoryWarningModal").modal("show");
                } else {
                    for (let item of data.ipSetupList) {
                        item.aqlDflt = `${item.aqlDflt}`;
                    }
                    this.domain.globalParamsGridData = data.ipSetupList;
                    this.ipGlobalParamsHistory = angular.copy(this.domain.globalParamsGridData);
                    this.resetGridSettings();
                }
            });
        }
    }

    resetGridSettings() {
        this.pivotGridConfig = updatePivotGridConfig( this.ipGlobalParamsHistory );
        let self_ = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.ipGlobalParamsHistory,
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
        gridConfig.columns = this.ipGlobalParamsHistoryService.getIpSetupHistoryListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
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

            if ( this.domain.globalParamsGridData && this.domain.globalParamsGridData.length > 0 && this.firstLoad ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( self.ipGlobalParamsHistoryGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = self.domain.getSelectedListRow();
                if (lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.ipGlobalRowData = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.setSelectedListRow( self.ipGlobalRowData );
                    this.domain.currentIpGlobalParamsRecordIndex = this.domain.globalParamsGridData.indexOf( self.ipGlobalRowData );
                    this.setSelectedRow();
                    // self.updateHeaderInfo(self.ipGlobalRowData);
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                    this.setSelectedRow();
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
                                this.setSelectedRow();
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
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.domain.dataChanged) {
                    if (gridDoubleClick(e)) {
                        this.navigateToActivationPage();
                    } else {
                        this.domain.currentIpGlobalParamsRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                        this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex];
                        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
                        this.changeSelectedRow();
                        this.setSelectedRow();
                    }
                } else {
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#ipGlobalParamsHistoryWarningModal' ).modal( 'show' );
                    e.preventDefault();
                }
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.ipGlobalParamsHistoryGridContainer, self.ipGlobalParamsHistoryGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.ipGlobalParamsHistoryGridContainer, self.ipGlobalParamsHistoryGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.ncListGridData );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.ipGlobalParamsHistoryGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentIpGlobalParamsRecordIndex );
    }

    setSelectedRow() {
        this.domain.selectedListRow.aqlDflt = parseFloat(this.domain.selectedListRow.aqlDflt);
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.getAqlSampleListByPlanCode();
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

    navigateToActivationPage() {
        this.$state.go( 'app.ipglobalparams.ipglobalparamsactivation' );
    }
}

export default IpGlobalParamsHistoryController;
