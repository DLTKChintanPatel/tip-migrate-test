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
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }

    updateAddressText(){
        this.headerService.commAdminMemoData.updateAddressText = true;
        this.updateField();
    }
    
}

export default HeaderController;
