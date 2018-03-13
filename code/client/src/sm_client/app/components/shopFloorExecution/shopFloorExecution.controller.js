'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';


class ShopFloorExecutionController extends ComponentController{
    constructor(name, dataService, shopfloorexecutiondomain,shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout){
        super(name, dataService, $state, $q, $scope);
        this.domain = shopfloorexecutiondomain; 
        this.Scope = $scope.vm;       
        // this.$stateParams = $stateParams;
        this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.caTypeListConfigGenericName = 'catypelist';
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.shopfloorexecutionservice = shopfloorexecutionservice;
        this.vari = this.dataService.returnLanguage();
        this.getPwadmin();

        if (!this.vari){
            this.initLanguage($timeout);
        }  

        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });
        
        this.headerWorkOrder = '';
        this.headerOrderQuantity = '';
        this.headerPartNumber = '';
    }

    setHeader(wo, qty, pn) {
        this.headerWorkOrder = wo;
        this.headerOrderQuantity = qty;
        this.headerPartNumber = pn;
    }

    //get SFE PwAdmin Data
    getPwadmin(){
        let params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit
        }
        this.dataService.getSFEPwAdmin(params)
            .then(data => {
                $log.info('get sfepwadmin: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                } else {
                    this.domain.setSfePwadmin(data.data.sfePwAdmin);
                    this.sfePwadmin = data.data.sfePwAdmin;
                }

            });
    }

    //Set the header information 
    setHeaderInfo(rowData, thisScope) {
        if(rowData){
            thisScope.woNumber = rowData.workOrder;
            thisScope.woStatus = rowData.workOrderStatus;
            thisScope.partNumber = rowData.partNumber;
            thisScope.partNumberDesc = rowData; //TODO Update field
            thisScope.partRevision = rowData.partRevision;
            thisScope.orderQty = rowData.orderQty;// this field is only in G_WORK_ORDERS
            thisScope.routeRevision = rowData.routeRev; // this field is only in G_WORK_ORDERS
            thisScope.dateInSystem = rowData.adddate; // this field is only in G_WORK_ORDERS
            thisScope.dateReleased = rowData; //TODO Update field
            thisScope.dateCompletionScheduled = rowData; //TODO Update field
        }
    }

    clearHeader() {
        this.headerWorkOrder = '';
        this.headerOrderQuantity = '';
        this.headerPartNumber = '';
    }

}

export default ShopFloorExecutionController;
