// LINT_TAG C6EBB4ABEA3DE9C0A92D4B93962922B7E7612A53C8321D3BCDCE330248ADFC7
'use strict';
import $log from 'hlog';
import RepairOrderController from '../repairOrder.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from './../../../grid/grid.controller';

class RepairOrderListController extends RepairOrderController {
    constructor(repairOrderListService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, $location, $timeout, repairorderservice) {
        super(repairOrderListService, dataService, $state, repairorderdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.repairOrderListService = repairOrderListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.repairOrderService = repairorderservice;
        this.domain = repairorderdomain;

        this.gridListContainer = 'gridListContainer';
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
                self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.data);
                self.domain.currentSelectedRecord = e.data;
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'repairNumber',
               caption: lang.REPAIR_NUMBER
           }, 
           {            
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            },
            {            
                alignment: 'center',
                dataField: 'serialNumber',
                caption: lang.SERIAL_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'problemDescription',
                caption: lang.PROBLEM_DESCRIPTION
            },
            {            
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang.CUSTOMER_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'serviceRequestNumber',
                caption: lang.SERVICE_REQUEST_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'requestType',
                caption: lang.REQUEST_TYPE
            },
            {            
                alignment: 'center',
                dataField: 'dateCreated',
                caption: lang.DATE_CREATED
            },
            {            
                alignment: 'center',
                dataField: 'dateClosed',
                caption: lang.DATE_CLOSED
            },
            {            
                alignment: 'center',
                dataField: 'resolveByDate',
                caption: lang.RESOLVED_BY_DATE
            },
            {            
                alignment: 'center',
                dataField: 'promiseDate',
                caption: lang.PROMISE_DATE
            },
            {            
                alignment: 'center',
                dataField: 'unitOfMeasure',
                caption: lang.UNIT_OF_MEASURE
            },
            {            
                alignment: 'center',
                dataField: 'quantity',
                caption: lang.QUANITY
            },
            {            
                alignment: 'center',
                dataField: 'qtyReceived',
                caption: lang.QUANTITY_RECEIVED
            },
            {            
                alignment: 'center',
                dataField: 'qtyShipped',
                caption: lang.QUANITY_SHIPPED
            },
            {            
                alignment: 'center',
                dataField: 'qtyInWip',
                caption: lang.QUANITY_IN_WIP
            },
            {            
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_MODIFIED
            },
            {            
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.WHO_MODIFIED
            },
        ]
        return columns;
    }
  
}

export default RepairOrderListController;
