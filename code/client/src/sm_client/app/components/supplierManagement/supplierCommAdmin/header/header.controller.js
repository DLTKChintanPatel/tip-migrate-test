// LINT_TAG 1D2CBC88C5998BF515E9653FBF1AFB8BFC7976A6D24331C786D63FE801DB587F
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
