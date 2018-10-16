// LINT_TAG 6A5EA88AAE59BE2D4E876436BDBF8FDEDE2FF5011AE4DDB1A5FADF526A7219AC
'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig } from '../../grid/grid.controller';
import { showFirstPane } from '../../splitter/splitter'

class SfeTransactionsController extends ShopFloorExecutionController {
    constructor ( sfeTransactionsService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $compile, $location, $timeout, tcDetailService ) {
        super( 'sfeTransactions', dataService, shopfloorexecutiondomain, sfeTransactionsService, $state, $stateParams, $q, $scope, $timeout, tcDetailService );

        this.sfeTransactionsService = sfeTransactionsService;
        this.$scope = $scope;
        this.$compile = $compile;
        this.transGridContainer = 'transGridContainer';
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
        showFirstPane("ShopFloorSplitter");
    }

    activate () {
        this.currentRow = 0;
        this.transGridConfig = this.listGetGridConfig( this );
        this.selectedGridRow = {};
        if ( this.domain.userHasSkill ) {
            this.getTransactionsData( this.domain.currentOperationInfo );
        } else {
            this.warningMessage = "Need Required Skills to See Transactions";
            angular.element( '#warningMess' ).modal( 'show' );
        }
        this.defaultUiFields();
        this.updateViews();
    }

    getTransactionsData () {
        let params = {
            "partNumber":   this.domain.selectedWorkOrderData.partNumber,
            "workOrder":    this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
            "stepOrder":    this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "subStepOrder": this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "businessUnit": this.userData.businessUnit
        };
        this.sfeTransactionsService.getTransactionsHistory( params )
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
        gridConfig.columns = this.sfeTransactionsService.getListGridColumns( this.vari[0], this.$scope, this.$compile );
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

    defaultUiFields () {
        this.standardView = [
            {
                "id":             1,
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "selectedGridRow",
                "bindValue":      "serialnum",
            },
            {
                "id":             2,
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "selectedGridRow",
                "bindValue":      "lotCode",
            },
            {
                "id":             3,
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "selectedGridRow",
                "bindValue":      "dateCode",
            },
            {
                "id":             4,
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "selectedGridRow",
                "bindValue":      "heatCode",
            },
            {
                "id":             5,
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "selectedGridRow",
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
            this.currentRow = 0;
            this.changeSelectedRow();
        }
    }

    prevSn () {
        if ( this.transDataGridResults && this.transDataGridResults.length > 1 ) {
            this.currentRow--;
            this.changeSelectedRow();
        }
    }

    nextSn () {
        if ( this.transDataGridResults && this.transDataGridResults.length > 1 ) {
            this.currentRow++;
            this.changeSelectedRow();
        }
    }

    lastSn () {
        if ( this.transDataGridResults && this.transDataGridResults.length > 1 ) {
            this.currentRow = this.transDataGridResults.length - 1;
            this.changeSelectedRow();
        }
    }

    changeSelectedRow () {
        this.selectedGridRow = this.transDataGridResults[this.currentRow];
        var dataGrid = getGridInstance( this.transGridContainer );
        dataGrid.selectRows( this.selectedGridRow, false );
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
}

export default SfeTransactionsController;