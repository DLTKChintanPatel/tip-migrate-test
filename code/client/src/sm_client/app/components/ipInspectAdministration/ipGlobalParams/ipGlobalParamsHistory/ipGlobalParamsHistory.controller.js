// LINT_TAG 60CEC88170DD2D48410C92C24D4218F58C992B9E1D91752120D5CD083EBF1A49
'use strict';
import $log from 'hlog';
import IpGlobalParamsController from '../ipGlobalParams.controller';
import GridController, { getAllSortOptions } from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';

class IpGlobalParamsHistoryController extends IpGlobalParamsController {
    constructor(ipGlobalParamsHistoryService, dataService, $state, ipglobalparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipGlobalParamsHistory', dataService, ipglobalparamsdomain, ipGlobalParamsHistoryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = ipglobalparamsdomain;
        this.timeout = $timeout;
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
        this.firstLoad = true;
        if (this.domain.globalParamsGridData && this.domain.globalParamsGridData.length > 0 && this.$state.previousState.name.includes("ipglobalparams")) {
            this.ipGlobalParamsHistory = this.domain.globalParamsGridData ? angular.copy(this.domain.globalParamsGridData) : [];
            this.createMapSource();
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
                    this.createMapSource();
                }
            });
        }
    }

    createMapSource() {
        let self_ = this;
        this.domain.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.ipGlobalParamsHistory.slice(),
            "paginate": false
        } );
        if (this.domain.newQueryExecuted) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentRecordIndex = 0;
        }
        this.domain.currentGridResults = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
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
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 8
        };
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);

            if ( self.domain.globalParamsGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length === 0 && self.domain.selectedListRow == null) {
                        self.domain.selectedListRow = self.domain.currentGridResults[0];
                    }
                    self.domain.currentIpGlobalParamsRecordIndex = self.domain.currentGridResults.findIndex(row => row.ipSetupPk == self.domain.selectedListRow.ipSetupPk);
                    self.domain.selectedListRow = self.domain.currentGridResults[self.domain.currentIpGlobalParamsRecordIndex];
                    if (self.domain.currentIpGlobalParamsRecordIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.currentGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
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
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };
        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentIpGlobalParamsRecordIndex = -1;
        this.domain.selectedListRow = null;
        let dataGrid = getGridInstance(this.ipGlobalParamsHistoryGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentIpGlobalParamsRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentIpGlobalParamsRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentIpGlobalParamsRecordIndex = 0;
                this.domain.selectedListRow = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.ipGlobalParamsHistoryGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
        this.timeout(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentIpGlobalParamsRecordIndex);
        }, 100);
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
