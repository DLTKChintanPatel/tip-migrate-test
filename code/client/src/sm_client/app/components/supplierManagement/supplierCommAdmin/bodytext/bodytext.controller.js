// LINT_TAG 88822EA9A36FDD0F515AEF1036581CEBDB8FE13CB0ABCE372FF057FA1D9D9AD8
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
