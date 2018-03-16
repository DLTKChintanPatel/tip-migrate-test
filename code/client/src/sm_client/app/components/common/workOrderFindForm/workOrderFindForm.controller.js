'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};


class WorkOrderFindFormController  extends ComponentController {
	constructor($stateParams, $state, $q, $scope, dataService){
        super('WorkOrderFindFormController', dataService, $state, $q, $scope);
        this.name = 'workOrderFindForm';
        this.dataService = dataService
        this.scope = $scope;
        this.workOrderListGridContainer = 'workOrderListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }
    
    initialize(){
        this.workOrderListGridConfig = this.getworkOrderListGridConfig();
        this.workOrderListGridData = [];
        this.findForm ={}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findWorkOrder(){
        openTab(event, 'findWorkOrderQueryResult')
        this.workOrderListGridData = [];
        let params ={
            "workOrder": this.findForm.workOrder,
            "partNumber": this.findForm.partNumber,
            "serialnum": this.findForm.serialnum,
            "partRevision": this.findForm.partRevision,
            "adddate": this.dateToFrmtDate(this.findForm.adddate),
            "jobdate": this.dateToFrmtDate(this.findForm.jobdate),
            "project": this.findForm.project,
            "contract": this.findForm.contract,
            "priority": this.findForm.priority,
            "schCompleteDate": this.dateToFrmtDate(this.findForm.schCompleteDate),
            "workOrderType": this.findForm.workOrderType,
            "acctClassCode": this.findForm.acctClassCode,
            "orderQty": this.findForm.orderQty,
            "routeReleased": this.findForm.routeReleased,
            "workOrderStatus": this.findForm.workOrderStatus,
            "planner": this.findForm.planner,
            "subjobNum": this.findForm.subjobNum,
            "customerId": this.findForm.customerId,
            "woPriority": this.findForm.woPriority,
            "woOffset": this.findForm.woOffset,
            "workSupervisor": this.findForm.workSupervisor,
            "templateRouteCodeUsed": this.findForm.templateRouteCodeUsed,
            "templateRouteRevUsed": this.findForm.templateRouteRevUsed,
            "routeType": this.findForm.routeType

        }
        this.dataService.findWorkOrderList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element('#workOrderQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else{
                this.workOrderListGridData = data.data.list;
                if(!this.workOrderListGridData || !(this.workOrderListGridData.length > 0) ){
                    this.isOKDisabled = true
                }
            }
        });
    }

    getWorkOrderListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getwWorkOrderListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);  
            var dataGrid = getGridInstance(this.workOrderListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.workOrderRowData = e.component.getSelectedRowsData(0)[0];
            }     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.workOrderRowData = e.data;
        }
        return gridConfig; 
    }

    getWorkOrderListGridColumns(lang){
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
                dataField: 'adddate',
                caption: lang.DATE_ADDED_TO_SYSTEM
            }, 
            {
                alignment: 'center',
                dataField: 'subjobNum',
                caption: lang.SUBJOB_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: 'jobdate',
                caption: lang.DATE_RELEASED
            }, 
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            }, 
            {
                alignment: 'center',
                dataField: 'orderQty',
                caption: lang.ORDER_QUANTITY
            }, 
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            }, 
            {
                alignment: 'center',
                dataField: 'planner',
                caption: lang.PLANNER
            }, 
            {
                alignment: 'center',
                dataField: 'schCompleteDate',
                caption: lang.DATE_COMPLETE_SCHED
            }, 
            {
                alignment: 'center',
                dataField: 'templateRouteCodeUsed',
                caption: lang.ROUTE_TEMPLATE
            }, 
            {
                alignment: 'center',
                dataField: 'templateRouteRevUsed',
                caption: lang.ROUTE_TEMPLATE_REV
            }, 
            {
                alignment: 'center',
                dataField: 'customerId',
                caption: lang.CUSTOMER
            }, 
            {
                alignment: 'center',
                dataField: 'woPriority',
                caption: lang.WORKORDER_PRIORITY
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
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'workSupervisor',
                caption: lang.WORK_SUPERVISOR
            }, 
            {
                alignment: 'center',
                dataField: 'routeType',
                caption: lang.ROUTING_TYPE
            }, 
            {
                alignment: 'center',
                dataField: 'routeReleased',
                caption: lang.ROUTE_RELEASED
            }, 
            {
                alignment: 'center',
                dataField: 'acctClassCode',
                caption: lang.ACCT_CLASS_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'templateRoutingSeqIdUsed',
                caption: lang.ROUTE_SEQ_ID
            }
            
        ];
        return columns;
    }

    clickWorkOrderOkFunction(){
        let dataGrid = getGridInstance(this.workOrderListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.workOrderFindFormGridClickOK(selectedRows);
        
    }

    workOrderGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
        this.workOrderRowData = {}
    }

}

export function openWorkOrderFindForm(pageScope, type){
    
    openTab(event, 'findWorkOrderQuery')
    parentScope = pageScope;
    
}

export default WorkOrderFindFormController;