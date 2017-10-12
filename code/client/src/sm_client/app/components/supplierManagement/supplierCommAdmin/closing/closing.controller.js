'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class ClosingController extends SupplierCommAdminController{
    constructor(closingService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope){
        super(closingService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.closingService = closingService;   
        this.vari = this.dataService.returnLanguage();  
               
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }

    updateClosingText(){
        this.closingService.commAdminMemoData.updateCloseText = true;
        this.updateField();
    }
    
}

export default ClosingController;
