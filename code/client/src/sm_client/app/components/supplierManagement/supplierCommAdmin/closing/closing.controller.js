// LINT_TAG 6BB8DF7858953DBFDFA3F597B567E848E820F76A90B2F4B2A0308EF568116153
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class ClosingController extends SupplierCommAdminController{
    constructor(closingService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(closingService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.closingService = closingService;   
        this.vari = this.dataService.returnLanguage();  
               
        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });          
                          
    }

    updateClosingText(){
        this.closingService.commAdminMemoData.updateCloseText = true;
        this.updateField();
    }
    
}

export default ClosingController;
