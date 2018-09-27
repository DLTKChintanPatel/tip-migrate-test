// LINT_TAG E65729000D42B520932250854A6DA4847F30DBF0B64E1CA572EC7EC67951CB83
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
