// LINT_TAG A650A77135D54E138EAA38BD8FA1DFF0A8402679BE0170F6997702CDFC85B6D1
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class BodytextController extends SupplierCommAdminController{
    constructor(bodytextService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(bodytextService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.bodytextService = bodytextService;   
        this.vari = this.dataService.returnLanguage();  

        this.availablePeriods = this.bodytextService.getAvailablePeriods();

        $log.info(this.commAdminData);
        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });          
                          
    }

    updateTrendsText(){
        this.bodytextService.commAdminMemoData.updateTrendsText = true;
        this.updateField();
    }

    updateGoalsText(){
        this.bodytextService.commAdminMemoData.updateGoalsText = true;
        this.updateField();
    }
    
}

export default BodytextController;
