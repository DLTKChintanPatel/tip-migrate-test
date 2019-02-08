// LINT_TAG 6A0C10282082A32835C6C50318E470E63E5FCAF4B042ADC7DD15A671C811705C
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
        this.scope = $scope;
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

        this.domain.tab = 'TR';
        var self = this;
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


        this.activateList();
    }

    activateList(){
        this.currentRow = 0;
        this.transGridConfig = this.listGetGridConfig( this );
        this.selectedGridRow = {};

        if(this.domain.isShopFloorTransaction){
            if ( this.sfeDomain.userHasSkill ) {
                //this.sfeDomain = shopfloorexecutiondomain;
                this.getTransactionsData( this.sfeDomain.currentOperationInfo );
            } else {
                this.warningMessage = "Need Required Skills to See Transactions";
                angular.element( '#warningMess' ).modal( 'show' );
            }
        }else{
            //TODO for Standalone. 
        }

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

                } else {
                    this.transGridData = data.snTransHist;
                    this.mapSource = new DevExpress.data.DataSource( {
                        "store":    this.transGridData,
                        "paginate": false
                    } );
                    this.transDataGridResults = this.transGridData;
                }
            } );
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
            "pageSize": 10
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

            e.component.selectRowsByIndexes( 0 );
            if ( e.component.getSelectedRowsData( 0 )[0] ) {
                this.currentRow = 0;
                this.selectedGridRow = e.component.getSelectedRowsData( 0 )[0];
                this.updateViews();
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
                        self_.currentRow = 0;
                        self_.transDataGridResults = items;
                        self_.selectedGridRow = items[0];
                        dataGrid.selectRows( self_.selectedGridRow, false );
                        self_.updateViews();
                    } );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.currentRow = e.dataIndex;
            this.selectedGridRow = e.data;
            this.updateViews();
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.transGridContainer, self.transGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.transGridContainer, self.transGenericName, self.gridConfigList, self.vari[0] );
        }
        return gridConfig;
    }
}

export default traceableElementTransactionsListController;
