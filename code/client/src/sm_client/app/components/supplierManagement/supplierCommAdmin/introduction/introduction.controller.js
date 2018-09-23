// LINT_TAG 9D4AAC9B4E1058DA315BC836D211BE492B43BD36F027B7EE121CBB32911B2CB5
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class IntroductionController extends SupplierCommAdminController{
    constructor(introductionService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(introductionService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.introductionService = introductionService;   
        this.vari = this.dataService.returnLanguage();  

        this.todaysDate = new Date();
               
        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });          
                          
    }

    updateIntroText(){
        this.introductionService.commAdminMemoData.updateIntroText = true;
        this.updateField();
    }
    
}

export default IntroductionController;
