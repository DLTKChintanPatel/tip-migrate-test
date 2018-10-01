// LINT_TAG 9C08E68A5D0AB9131BEBABCEA57DA6BE718DB4025D011D91F39E2F6A0F365480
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
