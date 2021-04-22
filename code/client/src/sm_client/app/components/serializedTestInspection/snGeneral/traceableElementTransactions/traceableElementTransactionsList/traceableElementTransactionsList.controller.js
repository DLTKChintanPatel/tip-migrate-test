// LINT_TAG 421ECA51FF184044A8DB6E7DF859DD3810D55C6A4C1779C7F560F687E43149CF
'use strict';
import $log from 'hlog';
import traceableElementTransactionsController from '../traceableElementTransactions.controller';
import GridController from '../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../grid/grid.controller';

class traceableElementTransactionsListController extends traceableElementTransactionsController {
    constructor(traceableElementTransactionsListService, dataService, $state, traceableelementtransactionsdomain, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain) {
        super('traceableElementTransactionsList', dataService, traceableelementtransactionsdomain, traceableElementTransactionsListService, $state, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain);
        // super.activate();
        this.dataService = dataService;
        this.$scope = $scope;
        this.$compile = $compile;
        this.$state = $state;
        this.domain = traceableelementtransactionsdomain;
        this.traceableElementTransactionsListService = traceableElementTransactionsListService;
        this.userData = this.dataService.getUser().getUserData();

        this.transGridContainer = 'transGridContainer';
        this.transGenericName = this.enums.SFE_TRANSACTIONS_GENERIC_NAME;
        this.transDataGridResults = [];
        this.transGridData = [];
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.transGridData,
            "paginate": false
        } );

        var self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.changeSelectedRow();
        } );

        $scope.$on( 'OPERATION_CHANGED', function ( ) {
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

        if (this.domain.isShopFloorTransaction) {
            if ( this.sfeDomain.userHasSkill ) {
                //this.sfeDomain = shopfloorexecutiondomain;
                this.getTransactionsData( this.sfeDomain.currentOperationInfo );
            } else {
                this.warningMessage = "Need Required Skills to See Transactions";
                angular.element( '#warningMess' ).modal( 'show' );
            }
        } else {
            //TODO for Standalone.
            this.transGridData = this.domain.transDataGridResults || this.domain.traceElementTransactionsListFromDb || [];
            this.mapSource = new DevExpress.data.DataSource( {
                "store":    this.transGridData,
                "paginate": false
            } );
            this.transDataGridResults = this.transGridData;
            this.domain.transDataGridResults = this.transDataGridResults;
            // if(this.domain.newQueryExecuted){
            //     this.firstLoad = true;
            //     this.repaintGrid = true;
            //     this.domain.newQueryExecuted = false;
            //     this.domain.currentRecordIndex = 0;
            // }
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.transGridContainer );
        dataGrid.selectRows(this.domain.selectedGridRow, false );
    }

    getTransactionsData () {
        let params = {
            "partNumber":   this.sfeDomain.selectedWorkOrderData.partNumber,
            "workOrder":    this.sfeDomain.currentOperationInfo.woOperationStepRecord.workOrder,
            "stepOrder":    this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "subStepOrder": this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "businessUnit": this.userData.businessUnit
        };
        this.traceableElementTransactionsListService.getTransactionsHistory( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message && data.messageType == 'ERROR' ) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.transGridData = data.snTransHist;
                    this.mapSource = new DevExpress.data.DataSource( {
                        "store":    this.transGridData,
                        "paginate": false
                    } );
                    this.clearDomainSelectedRow();
                    this.transDataGridResults = this.transGridData;
                    this.domain.transDataGridResults = this.transDataGridResults;
                }
            } );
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
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.transGridContainer );
            if (self.$state.current.name.includes("sfetransactions")) {
                dataGrid.columnOption('batchNumber', 'visible', true);
            } else {
                dataGrid.columnOption('batchNumber', 'visible', false);
            }
            if (!this.domain.selectedGridRow) {
                e.component.selectRowsByIndexes( 0 );
                if ( e.component.getSelectedRowsData( 0 )[0] ) {
                    this.domain.currentRecordIndex = 0;
                    this.selectedGridRow = e.component.getSelectedRowsData( 0 )[0];
                    this.setSelectedGridRow(this.selectedGridRow);
                    // this.updateViews();
                }

                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                this.mapSource.filter( filter ? filter : null );
                this.mapSource.sort( sortOptions ? sortOptions : null );

                var self_ = this;
                if ( filter || sortOptions ) {
                    this.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self_.domain.currentRecordIndex = 0;
                            self_.domain.transDataGridResults = items;
                            self_.selectedGridRow = items[0];
                            self_.setSelectedGridRow(self_.selectedGridRow);
                            dataGrid.selectRows( self_.selectedGridRow, false );
                            // self_.updateViews();
                        } );
                }
            } else {
                dataGrid.selectRows( this.domain.selectedGridRow, false );
            }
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
            getToolBarConfig( e, self, self.transGridContainer, self.transGenericName, self.gridConfigList, self.vari[0] );
        };
        return gridConfig;
    }

    setSelectedGridRow(data) {
        this.domain.selectedGridRow = data;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.transGridContainer );
        dataGrid.selectRows( this.domain.selectedGridRow, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentRecordIndex );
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
