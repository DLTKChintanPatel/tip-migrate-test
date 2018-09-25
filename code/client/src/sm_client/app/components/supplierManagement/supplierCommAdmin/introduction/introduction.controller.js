// LINT_TAG CC154E1D10EFD55BD2889612D01D09F77610C3568E7D0CF8022CB787EC1D275F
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
