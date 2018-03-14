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
            thisScope.partNumberDesc = rowData.partDesc;
            thisScope.partRevision = rowData.partRevision;
            thisScope.orderQty = rowData.orderQty;
            thisScope.routeRevision = rowData.routeRev; 
            thisScope.dateInSystem = rowData.adddate;
            thisScope.dateReleased = rowData.jobdate;
            thisScope.dateCompletionScheduled = rowData.schCompleteDate;
        if(this.sfePwadmin.allowViewWorkOrderNotes == "T"){
            this.loadMemoText(rowData, thisScope);
        }
        }
    }

    //Memo text from G_MEMO_TEXT
    loadMemoText(rowData, thisScope){
        let descriptionMemoReqDto = {
            moduleType: "G",
            rStatus: "A",
            mtsn: rowData.workOrderNoteMtsn? rowData.workOrderNoteMtsn : 0,
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getMemoText(descriptionMemoReqDto)
        .then(data => {
            thisScope.woNotes = data.data.text;
        });
    }

    clearHeader() {
        this.headerWorkOrder = '';
        this.headerOrderQuantity = '';
        this.headerPartNumber = '';
    }

}

export default ShopFloorExecutionController;
