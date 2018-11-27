// LINT_TAG AC4CE16901EB4C3E5D6A62A5F476A436FE5A84EC4201264053D5DB80A94D5FD7
'use strict';
import $log from 'hlog';
import RepairController from '../repair.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class RepairListController extends RepairController {
    constructor(repairListService, dataService, $state, repairdomain, $stateParams, $q, $scope, $location, $timeout, repairservice) {
        super(repairListService, dataService, $state, repairdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.repairListService = repairListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.repairService = repairservice;
        this.domain = repairdomain;

        this.gridListContainer = this.enums.ASSET_STATUS_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.ASSET_STATUS_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = []
        if(this.domain.originalGridData){
            this.routingListGridData = this.domain.originalGridData;
        }

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.updateGridRow();
        } );

    } 

    updateGridRow(){
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e ); 
            var keys = e.component.getSelectedRowKeys();
            if(self.domain.originalGridData.length > 0){
                if ( keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0]: {};
                }else{
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );  
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];           
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (gridDoubleClick(e)) {
                self.navToFormViewTab(); 
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'repair',
               caption: lang.ASSET_ASTATUS
           }, 
           {            
                alignment: 'center',
                dataField: 'repairDesc',
                caption: lang.DESCRIPTION

           },
           {            
            alignment: 'center',
            dataField: 'Use/StandardToolonInspections',
            caption: lang.USE_STANDARD_TOOL_ON_INSPECTION

            },
            {            
                alignment: 'center',
                dataField: 'PreventTransactionCheckout',
                caption: lang.PREVENT_TRANSACTION_CHECKOUT

           },
           {            
            alignment: 'center',
            dataField: 'outbyEmployeeTransactions',
            caption: lang.OUT_BY_EMPLOYEE_TRANSACTIONS

            },
            {            
                alignment: 'center',
                dataField: 'outtoSupplierTransactions',
                caption: lang.OUT_TO_SUPPLIER_TRANSACTIONS

            },
            {            
                alignment: 'center',
                dataField: 'transferOutTransactions',
                caption: lang.TRANSFER_OUT_TRANSACTION

            },
            {            
                alignment: 'center',
                dataField: 'filterAssetpopulatingonsystemReports',
                caption: lang.FILTER_ASSET_WITH_THIS_STATUS 

            }
            // },
            // {            
            //     alignment: 'center',
            //     dataField: 'appliesToAm',
            //     caption: lang.APPLIES_TO_AM,
            //     calculateCellValue: function (data) {
            //         let cellvalue = (data.appliesToAm == 'T' || data.appliesToAm == true)? true: false;
            //         return cellvalue;
            //     },
            // },
           
            
        ]
        return columns;
    }
  
}

export default RepairListController;
