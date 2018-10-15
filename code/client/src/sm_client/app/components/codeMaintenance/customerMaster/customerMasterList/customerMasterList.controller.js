// LINT_TAG 719C145D15269B9DF93C825436AE4E8BAE06E35082B2E856B5427B37E253E2CA
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class CustomerMasterListController extends CustomerMasterController {
    constructor(customerMasterListService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $timeout, customermasterservice) {
        super(customerMasterListService, dataService, $state, customermasterdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.customerMasterListService = customerMasterListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.customerMasterService = customermasterservice;
        this.domain = customermasterdomain;

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.customerListGridData = []
        if(this.domain.customerListGridData){
            this.customerListGridData = this.domain.customerListGridData;
        }
/*    
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.updateGridRow();
        } ); */

    } 

//    updateGridRow(){
//         let dataGrid = getGridInstance( this.gridListContainer );
//         dataGrid.selectRows(this.domain.currentSelectedRecord, false );
//     }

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
            if(self.domain.customerListGridData.length > 0){
                if ( keys.length == 0 &&  self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.customerListGridData && self.domain.customerListGridData.length > 0) ? self.domain.customerListGridData[0]: {};
                }else{
                    e.component.selectRowsByIndexes(self.domain.customerListGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.customerListGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.customerListGridData[self.domain.customerListGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );  
            self.domain.currentRecordIndex = self.domain.customerListGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.customerListGridData[self.domain.customerListGridData.indexOf(e.selectedRowsData[0])];           
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            self.navToFormViewTab(); 
        };
        return gridConfig;
    }

    getListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'customerNumber',
               caption: lang.CUSTOMER
           }, 
           {            
                alignment: 'center',
                dataField: 'customerName',
                caption: lang.CUSTOMER_NAME
            },
            {            
                alignment: 'center',
                dataField: 'enterpriseIdentifier',
                caption: lang.ENTERPRISE_IDENTIFIER
            },
            {            
                alignment: 'center',
                dataField: 'hostCustomerId',
                caption: lang.HOST_CUSTOMER_ID
            },
            {            
                alignment: 'center',
                dataField: 'appliesToFracas',
                caption: lang.APPLIES_TO_FRACAS
            },
            {            
                alignment: 'center',
                dataField: 'dateLastLogin',
                caption: lang.LAST_CUSTOMER_LOGIN_DATE
            },
            {            
                alignment: 'center',
                dataField: 'issuingAgencyCode',
                caption: lang.ISSUING_AGENCY_CODE
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    } 
  
}

export default CustomerMasterListController;
