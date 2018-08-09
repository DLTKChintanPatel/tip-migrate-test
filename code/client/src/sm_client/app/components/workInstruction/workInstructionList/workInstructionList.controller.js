// LINT_TAG 926DC5CC1238D9E4287E05792D8E794DC714B48993922E3B592DB5152E6BE5B1
'use strict';
import WorkInstructionController from '../workInstruction.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, initGridStateStoring } from '../../grid/grid.controller';
import $log from 'hlog';

class WorkInstructionListController extends WorkInstructionController {
    constructor ( dataService, workinstructiondomain, workInstructionListservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( dataService, workinstructiondomain, workInstructionListservice, $state,$stateParams, $q, $scope, $timeout );
        this.domain = workinstructiondomain;
        this.Scope = $scope.vm;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.routeListGridData = [];
        this.routeListGridContainer = 'routeListGridContainer';
        this.routeListGridConfig = this.routeListGridConfig(this);
        if(this.domain.workInstructions.routingList){
            this.routeListGridData = this.domain.workInstructions.routingList;
        }

        this.woListGridData = [];
        this.woListGridContainer = 'woListGridContainer';
        this.woListGridConfig = this.woListGridConfig(this);
        if( this.domain.workInstructions.workOrderList){
            this.woListGridData = this.domain.workInstructions.workOrderList
        }

        var self = this;
        $scope.$on('WORK_INSTRUCTIONS_CLEARED', function(event,arg){
           self.woListGridData = [];
           self.routeListGridData = [];
        });

        $scope.$on( 'tip:logout', () => {
            $log.info( " tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

    }


    routeListGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getRouteListGridColumns( self.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e ); 
            if(self.domain.workInstructions.routingList && self.domain.workInstructions.routingList.length > 0){
                var keys = e.component.getSelectedRowKeys();
                if ( keys.length == 0 && !self.domain.workInstructions.selectedRoutingIndex) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.workInstructions.selectedRoutingIndex = 0;
                }else{
                    e.component.selectRowsByIndexes(self.domain.workInstructions.selectedRoutingIndex);
                }
                self.domain.workInstructions.selectedRouting = self.domain.workInstructions.routingList[self.domain.workInstructions.selectedRoutingIndex];
                self.setHeader();
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e ); 
            var currentIndex = self.domain.workInstructions.routingList.indexOf(e.selectedRowsData[0]);
            if(currentIndex != self.domain.workInstructions.selectedRoutingIndex && self.routeListGridData.length > 0){
                self.domain.workInstructions.selectedRoutingIndex = self.domain.workInstructions.routingList.indexOf(e.selectedRowsData[0]);
                self.domain.workInstructions.selectedRouting = self.domain.workInstructions.routingList[self.domain.workInstructions.selectedRoutingIndex]; 

                //wipe out step index in domain due to refreshed operation Step
                self.domain.workInstructions.selectedOperationStepIndex = null;
                self.domain.workInstructions.selectedOperationStep = null;

                if(this.domain.workInstructions.selectedRouting){
                    if(this.domain.workInstructions.selectedRouting.partNumber == null || this.domain.workInstructions.selectedRouting.partNumber == "N/A"){
                        this.warningMessage = this.vari[0].NO_PART_NUMBER_ON_RECORD_FOR_SPEC_INST;
                        angular.element('#generalWorkInstructionListWarningModal').modal('show'); 
                    }
                    // else{
                    //     this.clickOk();
                    // }
                }
                self.getRoutingStepRelation(self.domain.workInstructions.selectedRouting);
                // else{
                //     this.clickOk();
                // }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            // self.domain.workInstructions.selectedRouting = e.data;
            this.setHeader();
            // self.getRoutingStepRelation(self.domain.workInstructions.selectedRouting);
        };
        return gridConfig;
    }

    woListGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getWoListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e ); 
            if(this.domain.workInstructions.workOrderList && this.domain.workInstructions.workOrderList.length > 0){
                var keys = e.component.getSelectedRowKeys();
                if ( keys.length == 0 && !self.domain.workInstructions.selectedWoIndex ) {
                    self.domain.workInstructions.selectedWoIndex = 0;
                }
                e.component.selectRowsByIndexes(self.domain.workInstructions.selectedWoIndex);
                
                self.domain.workInstructions.selectedWo = this.domain.workInstructions.workOrderList[self.domain.workInstructions.selectedWoIndex];
                self.setHeader();
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e ); 
            var currentIndex = this.domain.workInstructions.workOrderList.indexOf(e.selectedRowsData[0]);
            if(currentIndex != self.domain.workInstructions.selectedWoIndex){
                self.domain.workInstructions.selectedWoIndex = this.domain.workInstructions.workOrderList.indexOf(e.selectedRowsData[0]);
                self.domain.workInstructions.selectedWo = this.domain.workInstructions.workOrderList[self.domain.workInstructions.selectedWoIndex]; 

                //wipe out step index in domain due to refreshed operation Step
                self.domain.workInstructions.selectedOperationStepIndex = null;
                self.domain.workInstructions.selectedOperationStep = null;
                self.getWoStepRelation(self.domain.workInstructions.selectedWo);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            // self.domain.workInstructions.selectedWo = e.data;
            self.setHeader();
            // self.getWoStepRelation(self.domain.workInstructions.selectedWo);
            // this.domain.workInstructions.header.partNumber = self.domain.workInstructions.selectedWo.partNumber;
			// this.domain.workInstructions.header.partRevision = self.domain.workInstructions.selectedWo.partRevision;
        };
        return gridConfig;
    }

    // clickOk(){
    //     this.getRoutingStepRelation(this.domain.workInstructions.selectedRouting);
    // }

    getRouteListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'routeCode',
               caption: lang.ROUTE_CODE
           }, 
           {
               alignment: 'center',
               dataField: 'routeDesc',
               caption: lang.DESCRIPTION
           }, 
           {
               alignment: 'center',
               dataField: 'routeRev',
               caption: lang.ROUTING_REVISION
           },
           {
                alignment: 'center',
                dataField: 'routeReleased',
                caption: lang.ROUTING_RELEASED
            },
            {
                alignment: 'center',
                dataField: 'mrpRouteRev',
                caption: lang.MPR_REVISION
            },
            {
                alignment: 'center',
                dataField: 'routeType',
                caption: lang.ROUTING_TYPE
            },
            {
                alignment: 'center',
                dataField: 'alternate',
                caption: lang.ALTERNATE
            },
            {
                alignment: 'center',
                dataField: 'hostOrganization',
                caption: lang.HOST_ORG
            },
            {
                alignment: 'center',
                dataField: 'routingSequenceId',
                caption: lang.ROUTE_SEQ_ID
            },
            {
                alignment: 'center',
                dataField: 'origRouteCode',
                caption: lang.ORIGINAL_ROUTE_CODE
            },
            {
                alignment: 'center',
                dataField: 'supersedePrev',
                caption: lang.SUPERSEDE_PREVIOUS_REVISIONS
            },
            {
                alignment: 'center',
                dataField: 'ncnumber',
                caption: lang.NC_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'ncsn',
                caption: lang.NCSN
            },
            {
                alignment: 'center',
                dataField: 'ncLetter',
                caption: lang.NC_LETTER
            },
            {
                alignment: 'center',
                dataField: 'lineNumber',
                caption: lang.LINE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
       ];
       return columns;
   }

   getWoListGridColumns(lang){
    let columns = [
        {
            alignment: 'center',
            dataField: 'workOrder',
            caption: lang.WORK_ORDER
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
             dataField: 'orderQty',
             caption: lang.ORDER_QTY
         },
         {
             alignment: 'center',
             dataField: 'workOrderStatus',
             caption: lang.WO_STATUS
         },
         {
             alignment: 'center',
             dataField: 'woPriority',
             caption: lang.PRIORITY
         },
         {
             alignment: 'center',
             dataField: 'adddate',
             caption: lang.DATE_ADDED_TO_SYSTEM
         },
         {
             alignment: 'center',
             dataField: '',// find the date
             caption: lang.DATE_RELEASED
         },
         {
             alignment: 'center',
             dataField: '',// find the date
             caption: lang.DATE_COMPLETE_SCHED
         },
         {
             alignment: 'center',
             dataField: 'snPattern',
             caption: lang.SN_PATTERN_FORMAT
         },
         {
             alignment: 'center',
             dataField: 'project',
             caption: lang.PROJECT
         },
         {
             alignment: 'center',
             dataField: 'contract',
             caption: lang.CONTRACT
         },
         {
             alignment: 'center',
             dataField: 'planner',
             caption: lang.PLANNER
         },
         {
             alignment: 'center',
             dataField: 'subjobNum',
             caption: lang.SUB_JOB_NUMBER
         },
         {
             alignment: 'center',
             dataField: 'customerId',
             caption: lang.CUSTOMER
         },
         {
             alignment: 'center',
             dataField: 'woOffset',
             caption: lang.WORKORDER_OFFSET
         },
         {
             alignment: 'center',
             dataField: 'workOrderType',
             caption: lang.WORK_ORDER_TYPE
         },
         {
             alignment: 'center',
             dataField: 'configEffDate',
             caption: lang.CONF_EFFECTIVE_DATE
         },
         {
             alignment: 'center',
             dataField: 'bomConfigId',
             caption: lang.BOM_CONF_ID
         },
         {
             alignment: 'center',
             dataField: 'productGroup',
             caption: lang.PRODUCT_GROUP
         },
         {
             alignment: 'center',
             dataField: 'productSubgroup',
             caption: lang.PRODUCT_SUB_GROUP
         },
         {
             alignment: 'center',
             dataField: 'fracasIdentifier',
             caption: lang.FRACAS_IDENTIFIER
         },
         {
             alignment: 'center',
             dataField: 'workSupervisor',
             caption: lang.WORK_SUPERVISOR
         },
         {
             alignment: 'center',
             dataField: 'woRoutingTemplate',
             caption: lang.ROUTING_TEMPLATE_USED
         },
         {
             alignment: 'center',
             dataField: 'woRoutingTemplateRev',
             caption: lang.ROUTE_TEMPLATE_REV
         },
         {
             alignment: 'center',
             dataField: 'routeType',
             caption: lang.ROUTING_TYPE
         },
         {
             alignment: 'center',
             dataField: 'routeReleased',
             caption: lang.ROUTING_RELEASED
         },
         {
             alignment: 'center',
             dataField: 'templateRouteNumberUsed',
             caption: lang.ROUTE_TEMPLATE_NUM
         },
         {
             alignment: 'center',
             dataField: 'templateRouteCodeUsed',
             caption: lang.WORK_ORDER_TEMPLATE_USED
         },
         {
             alignment: 'center',
             dataField: 'templateRouteRevUsed',
             caption: lang.WO_TEMPLATE_REV
         },
         {
             alignment: 'center',
             dataField: '',// FInd value
             caption: lang.ROUTING_HEADER_REVISED
         },
         {
             alignment: 'center',
             dataField: '',//Find Value
             caption: lang.ROUTE_REV_DATE
         },
         {
             alignment: 'center',
             dataField: '',//Find Value
             caption: lang.ROUTE_REV_BY
         },
         {
             alignment: 'center',
             dataField: 'mrpRouteRev',
             caption: lang.MRP_REVISION
         },
         {
             alignment: 'center',
             dataField: 'acctClassCode',
             caption: lang.ACCT_CLASS_CODE
         },
         {
             alignment: 'center',
             dataField: 'repairNumber',
             caption: lang.REPAIR_NUMBER
         },
         {
             alignment: 'center',
             dataField: 'hostOrganization',
             caption: lang.ORGANIZATION
         },
         {
             alignment: 'center',
             dataField: 'routingFromHost',
             caption: lang.FROM_HOST
         },
         {
             alignment: 'center',
             dataField: 'warehouse',
             caption: lang.WAREHOUSE
         },
         {
             alignment: 'center',
             dataField: 'businessUnit',
             caption: lang.BUSINESS_UNIT
         },     
    ];
        return columns;
   }


}

export default WorkInstructionListController;