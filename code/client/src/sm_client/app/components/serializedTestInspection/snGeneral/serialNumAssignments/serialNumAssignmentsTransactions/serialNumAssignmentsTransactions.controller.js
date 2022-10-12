// LINT_TAG 934EFFE28740DB9745D7E4ACEBE27BDAD95849A3089C5730A8EB01B80DAF05AA
'use strict';
import $log from 'hlog';
import SerialNumAssignmentsController from '../serialNumAssignments.controller';
import GridController from '../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../grid/grid.controller';

class serialNumAssignmentsTransactionsController extends SerialNumAssignmentsController {
    constructor(serialNumAssignmentsTransactionsService, dataService, $state, serialnumassignmentsdomain, $stateParams, $q, $scope, $timeout, $compile) {
        super('serialNumAssignmentsTransactions', dataService, serialnumassignmentsdomain, serialNumAssignmentsTransactionsService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.$scope = $scope;
        this.$compile = $compile;
        this.$state = $state;
        this.domain = serialnumassignmentsdomain;
        this.serialNumAssignmentsTransactionsService = serialNumAssignmentsTransactionsService;
        this.userData = this.dataService.getUser().getUserData();

        this.transGridContainer = this.enums.SERIAL_NUM_ASSIGNMENTS_TRANSACTIONS_LIST_GRID_CONTAINER;
        this.transGenericName = this.enums.SERIAL_NUM_ASSIGNMENTS_TRANSACTIONS_LIST_GENERIC_NAME;
        this.transGridData = [];

        var self = this;

        $scope.$on( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( ) {
            self.loadData();
        } );

        $scope.$on('tip:logout', () => {
            $log.info("serialNumAssignmentsTransactions tip:logout");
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

        self.loadData();
    }

    activateList() {
        // this.domain.currentRecordIndex = 0;
        if (!this.transGridConfig) {
            this.transGridConfig = this.listGetGridConfig( this );
        }
        this.selectedGridRow = {};
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.transGridData,
            "paginate": false
        } );
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.serialNumAssignmentsTransactionsService.getListGridColumns( this.vari[0], this.$scope, this.$compile );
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
            if (!this.selectedGridRow || Object.keys(this.selectedGridRow).length === 0) {
                e.component.selectRowsByIndexes( 0 );
                if ( e.component.getSelectedRowsData( 0 )[0] ) {
                    // this.domain.currentRecordIndex = 0;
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
                            // self_.domain.currentRecordIndex = 0;
                            self_.domain.transDataGridResults = items;
                            self_.selectedGridRow = items[0];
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
                this.selectedGridRow = e.data;
                dataGrid.selectRows( e.data, false );
            }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.transGridContainer, self.transGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.transGridContainer, self.transGenericName, self.gridConfigList, self.vari[0] );
        };
        return gridConfig;
    }

    // setSelectedGridRow(data) {
    //     this.domain.selectedGridRow = data;
    // }

    loadData() {
        if (this.domain.selectedListRow && this.domain.selectedListRow.serialnum && this.domain.selectedListRow.partNumber) {
            let params = {
                "serialNumber": this.domain.selectedListRow.serialnum,
                "businessUnit": this.domain.selectedListRow.businessUnit,
                "partNumber":   this.domain.selectedListRow.partNumber,
                "rStatus":      null
            };
            this.serialNumAssignmentsTransactionsService.getTraceElemTransactionsQueryResult(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#warningMessTraceEleTransactQueryModal").modal("show");
                } else {
                    this.convertDBValueToWOStatusForRecords(data.traceElementTransactionsList, workOrderStatus);
                    this.transGridData = data.traceElementTransactionsList || [];
                    this.activateList();
                }
            });
        } else {
            this.transGridData = [];
            this.activateList();
        }
    }

    // // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    // scrollToSelectedListRow ( dataGrid, rowIndex ) {
    //     if ( rowIndex >= 0 ) {
    //         let pgSize = dataGrid.pageSize();
    //         let pageIndex = Math.floor( rowIndex / pgSize );
    //         if ( pageIndex !== dataGrid.pageIndex() ) {
    //             dataGrid.pageIndex( pageIndex );
    //         }
    //     }
    // }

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
}

export default serialNumAssignmentsTransactionsController;
