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
        // this.getPwadmin();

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

    clearHeader() {
        this.headerWorkOrder = '';
        this.headerOrderQuantity = '';
        this.headerPartNumber = '';
    }

}

export default ShopFloorExecutionController;
