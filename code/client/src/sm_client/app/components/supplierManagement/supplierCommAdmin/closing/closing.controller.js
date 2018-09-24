// LINT_TAG E4457F1F8951447AE0A2F87F46CB4D61422D69FDB075276C7EDB1CBDB39CF0C0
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
