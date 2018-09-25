// LINT_TAG FC4C592AD7DD9435A507782802AC134CE1B6BC520391F67E7FF6ED496CD56CE3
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
