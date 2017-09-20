'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';

class PurchasingDetailController extends SupplierManagementController{
    constructor(purchasingDetailService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope) {
        super('purchasingDetail', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;   
        this.parent = SupplierManagementController;
        this.purchasingDetailService = purchasingDetailService;   
        this.vari = this.dataService.returnLanguage();  
        

        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }

    getParamBase(){
        let userData = this.dataService.getUser().getUserData();
        return {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
                "supplierList" : [],
                "caNumberList" : [],
                "refNumberList": [],
                "docTypeLIst" : []
        } 
    }
    
}

export default PurchasingDetailController;
