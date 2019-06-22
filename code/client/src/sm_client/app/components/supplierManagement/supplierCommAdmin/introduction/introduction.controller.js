// LINT_TAG 2F8104A8E1928F42D4FDBC532058A5D9C4F104E035028F85D33D58E18B9536F2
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
