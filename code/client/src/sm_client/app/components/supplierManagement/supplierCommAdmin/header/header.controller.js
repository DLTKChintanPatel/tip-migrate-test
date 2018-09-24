// LINT_TAG 655368EC608BD034845D7F2C3CE2D7C66C6375752373C5D87FA3182C78EBE576
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class HeaderController extends SupplierCommAdminController{
    constructor(headerService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(headerService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.headerService = headerService;   
        this.vari = this.dataService.returnLanguage(); 
        
        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });          
                          
    }

    updateAddressText(){
        this.headerService.commAdminMemoData.updateAddressText = true;
        this.updateField();
    }
    
}

export default HeaderController;
