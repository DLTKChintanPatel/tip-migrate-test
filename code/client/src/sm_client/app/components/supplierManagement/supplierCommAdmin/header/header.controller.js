// LINT_TAG 4C238D2533DC0216CE7F7E0EB132554F31B8527BF84A3397FB007DF87268CBA4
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
