// LINT_TAG C6E3078EF63A9BBCBD1C186AA891CC1772A5CD086E3FA23AB9C330A6A624DEAC
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../components.controller';
import { showFirstPane } from '../../../splitter/splitter'

class TraceableElementTransactionsController extends ComponentController {
    constructor(name, dataService, traceableelementtransactionsdomain, traceableelementtransactionsservice, $state, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain) {
        super(name, dataService, $state, $q, $scope);
        this.domain = traceableelementtransactionsdomain;
        this.sfeDomain = shopfloorexecutiondomain;
        this.traceableElementTransactionsService = traceableelementtransactionsservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        this.$compile = $compile;
        this.domain.isShopFloorTransaction = ( $state.current.name.includes( 'shopfloorexecution' ) );
        this.transGenericName = this.enums.SFE_TRANSACTIONS_GENERIC_NAME;
        this.transDataGridResults = [];
        this.transGridData = [];
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.transGridData,
            "paginate": false
        } );

        this.domain.tab = 'TR';

        this.activate();

        var self = this;
        $scope.$on( 'OPERATION_CHANGED', function () {
            self.activate();
        } );
        if ( this.domain.isShopFloorTransaction) {
            showFirstPane("ShopFloorSplitter");
        }
    }

    activate () {
        this.domain.currentRow = 0;
        this.domain.selectedGridRow = {};
        this.defaultUiFields();
        this.updateViews();
    }

    defaultUiFields () {
        this.standardView = [
            {
                "id":             1,
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "domain.selectedGridRow",
                "bindValue":      "serialnum",
            },
            {
                "id":             2,
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "domain.selectedGridRow",
                "bindValue":      "lotCode",
            },
            {
                "id":             3,
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "domain.selectedGridRow",
                "bindValue":      "dateCode",
            },
            {
                "id":             4,
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "domain.selectedGridRow",
                "bindValue":      "heatCode",
            },
            {
                "id":             5,
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "domain.selectedGridRow",
                "bindValue":      "traceCode",
            },

        ];
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.assingViewDataSources( this.standardView );
    }
    assingViewDataSources ( standardView ) {
        this.assignUILayoutDataSources( standardView );
    }

    firstSn () {
        if ( this.transDataGridResults && this.transDataGridResults.length > 1 ) {
            this.domain.currentRow = 0;
            this.changeSelectedRow();
        }
    }

    prevSn () {
        if ( this.transDataGridResults && this.transDataGridResults.length > 1 ) {
            this.domain.currentRow--;
            this.changeSelectedRow();
        }
    }

    nextSn () {
        if ( this.transDataGridResults && this.transDataGridResults.length > 1 ) {
            this.domain.currentRow++;
            this.changeSelectedRow();
        }
    }

    lastSn () {
        if ( this.transDataGridResults && this.transDataGridResults.length > 1 ) {
            this.domain.currentRow = this.transDataGridResults.length - 1;
            this.changeSelectedRow();
        }
    }

    changeSelectedRow () {
        this.domain.selectedGridRow = this.transDataGridResults[this.domain.currentRow];
        var dataGrid = getGridInstance( this.transGridContainer );
        dataGrid.selectRows( this.domain.selectedGridRow, false );
        this.updateViews();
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

    navigateToListTab() {
        this.$state.go('app.traceableelementtransactions.traceableelementtransactionslist');
    }

    navigateToFormViewTab() {
        this.$state.go('app.traceableelementtransactions.traceableelementtransactionsformview');
    }
   
}
export default TraceableElementTransactionsController;
