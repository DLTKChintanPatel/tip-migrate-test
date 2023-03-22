// LINT_TAG 5CCBE0B2438378B5C2FF4458DB54814427F8AC499C48AE5F66AFC6B998F3BEB4
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import traceableElementTransactionsController from '../traceableElementTransactions.controller';
import GridController from '../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick,
    getQueryConfig, getToolBarConfig, initGridStateStoring,
    getAllSortOptions } from '../../../../grid/grid.controller';

class traceableElementTransactionsListController extends traceableElementTransactionsController {
    constructor(traceableElementTransactionsListService, dataService, $state, traceableelementtransactionsdomain, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain) {
        super('traceableElementTransactionsList', dataService, traceableelementtransactionsdomain, traceableElementTransactionsListService, $state, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain);
        // super.activate();
        this.dataService = dataService;
        this.$scope = $scope;
        this.$compile = $compile;
        this.$state = $state;
        this.timeout = $timeout;
        this.domain = traceableelementtransactionsdomain;
        this.traceableElementTransactionsListService = traceableElementTransactionsListService;
        this.userData = this.dataService.getUser().getUserData();

        this.transGridContainer = 'transGridContainer';
        this.transGenericName = this.enums.SFE_TRANSACTIONS_GENERIC_NAME;

        var self = this;

        $scope.$on( 'RECORD_CHANGED', () => {
            self.changeSelectedRow();
        } );

        $scope.$on( 'DELETE_RECORD', () => {
            self.loadMapSource();
            self.changeSelectedRow();
        } );

        $scope.$on( 'OPERATION_CHANGED', () => {
            self.activateList();
        } );

        $scope.$on('tip:logout', () => {
            $log.info("traceableElementTransactionsList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        self.activateList();
    }

    activateList() {
        this.domain.currentRecordIndex = 0;
        this.transGridConfig = this.listGetGridConfig( this );
        this.selectedGridRow = {};

        if (this.domain.isShopFloorTransaction || true) {//TODO
            this.getTransactionsData( this.sfeDomain.currentOperationInfo );
        } else {
            //TODO for Standalone.
            if (!this.domain.traceElementTransactionsListFromDb) {
                this.domain.traceElementTransactionsListFromDb = [];
            }
            this.loadMapSource();
        }
    }

    loadMapSource() {
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.traceElementTransactionsListFromDb.slice(),
            "paginate": false
        } );
        this.domain.transDataGridResults = this.mapSource.store()._array.slice();
        this.firstLoad = true;
        this.sortOptions = null;
        this.filter = null;
    }

    getTransactionsData () {
        let workOrderOperationRecord = lodash.get(this, 'sfeDomain.currentOperationInfo.woOperationStepRecord', null);
        if (workOrderOperationRecord != null) {
            let params = {
                "partNumber":   lodash.get(this, 'sfeDomain.selectedWorkOrderData.partNumber', null),
                "workOrder":    lodash.get(this, 'sfeDomain.currentOperationInfo.woOperationStepRecord.workOrder', null),
                "stepOrder":    lodash.get(this, 'sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder', null),
                "subStepOrder": lodash.get(this, 'sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub', null),
                "businessUnit": this.userData.businessUnit
            };
            this.traceableElementTransactionsListService.getTransactionsHistory( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message && data.messageType == 'ERROR' ) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.traceElementTransactionsListFromDb = data.snTransHist;
                        this.loadMapSource();
                        this.clearDomainSelectedRow();
                    }
                });
        } else {
            this.domain.traceElementTransactionsListFromDb = [];
            this.loadMapSource();
            this.clearDomainSelectedRow();
        }
    }

    clearDomainSelectedRow() {
        this.domain.currentRecordIndex = 0;
        this.domain.selectedGridRow = null;
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.traceableElementTransactionsListService.getListGridColumns( this.vari[0], this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "pageSize": 7
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let dataGrid = getGridInstance( this.transGridContainer );
            if (self.$state.current.name.includes("sfetransactions")) {
                dataGrid.columnOption('batchNumber', 'visible', true);
            } else {
                dataGrid.columnOption('batchNumber', 'visible', false);
            }

            if (self.domain.traceElementTransactionsListFromDb && self.domain.traceElementTransactionsListFromDb.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!lodash.isEqual(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedGridRow == null) {
                        self.domain.selectedGridRow = self.domain.transDataGridResults[0];
                    }
                    self.domain.currentRecordIndex = self.domain.transDataGridResults.indexOf(self.domain.selectedGridRow);
                    if (self.domain.currentRecordIndex >= 0) {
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

                    self.domain.transDataGridResults = self.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.transDataGridResults = items;
                            self.setRecordAfterSortOrFilterChanged();
                            this.timeout(()=> {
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
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToFormViewTab();
                } else {
                    this.domain.currentRecordIndex = this.domain.transDataGridResults.indexOf( e.data );
                    this.selectedGridRow = e.data;
                    this.setSelectedGridRow( this.domain.transDataGridResults[this.domain.currentRecordIndex]);
                    this.domain.originalRecord = angular.copy(this.domain.selectedGridRow);
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.transGridContainer, self.transGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.transGridContainer, self.transGenericName, self.gridConfigList, self.vari[0], false, gridConfig.columns );
        };
        return gridConfig;
    }

    setSelectedGridRow(data) {
        this.domain.selectedGridRow = data;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.transGridContainer );
        dataGrid.selectRows( this.domain.selectedGridRow, false ).then(()=>{
            this.timeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
            }, 100);
        });
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.transDataGridResults.indexOf(this.domain.selectedGridRow);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.transDataGridResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.selectedGridRow = this.domain.transDataGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.selectedGridRow = null;
        let dataGrid = getGridInstance(this.traceElementStatusListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    drilldownOperator ( index ) {
        let datagrid = getGridInstance( this.transGridContainer );
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                this.viewInfoDrilldown( data.operator, this.vari[0].OPERATOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            } );
        }
    }

    drilldownRevisedBy ( index ) {
        let datagrid = getGridInstance( this.transGridContainer );
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                this.viewInfoDrilldown( data.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            } );
        }
    }

    drilldownOperatorResponsible ( index ) {
        let datagrid = getGridInstance( this.transGridContainer );
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                this.viewInfoDrilldown( data.operresp, this.vari[0].OPERATOR_RESPONSIBLE, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            } );
        }
    }

    navigateToFormViewTab() {
        if (this.$state.current.name.includes("sfetransactions")) {
            this.$state.go('app.shopfloorexecution.sfetransactions.sfetraceableelementtransactionsformview');
        } else {
            this.$state.go('app.traceableelementtransactions.traceableelementtransactionsformview');
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.selectedGridRow) {
                    if (this.domain.dataChanged) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#warningMessTraceEleTransactListModal' ).modal( 'show' );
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

export default traceableElementTransactionsListController;
