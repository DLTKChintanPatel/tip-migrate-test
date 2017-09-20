'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';

class SupplierCommAdminController extends SupplierManagementController{
    constructor(supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope) {
        super('supplierCommAdmin', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;   
        this.parent = SupplierManagementController;
        this.supplierCommAdminService = supplierCommAdminService;   
        this.vari = this.dataService.returnLanguage();  
        

        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }
    
    getNewLetterType(){
        //TODO some stuff
    }

    deleteLetterType(){
        // verify and delete letter type
    }

    saveLetterType(){
        // save letter type changes.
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

export default SupplierCommAdminController;
