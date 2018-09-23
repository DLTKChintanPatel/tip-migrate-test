// LINT_TAG 6C48D54DC4A2D47A55AB541D48DE479025287F8E14441FCB97947E9970596D8E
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
