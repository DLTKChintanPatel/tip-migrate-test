// LINT_TAG F92E43A0EA240F5029F021508D01D5198FBCD7DDC8E9AAFF1604E4D80E84D07D
'use strict';
import $log from 'hlog';
import ViewMonthlyResultsController from '../viewMonthlyResults.controller';
import GridController from '../../../grid/grid.controller';

class VmrQueryBuildController extends ViewMonthlyResultsController{

    constructor(vmrQueryBuildService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout) {
        super(vmrQueryBuildService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.vmrQueryBuildService = vmrQueryBuildService;   
        this.vari = this.dataService.returnLanguage();    
        
        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });  
        
        if ( !this.userCanEdit ) {
            this.vmrQueryBuildService.getDefaultResultsData(this.dataService.getUser().getUserData().suppliers);
            
        }
                            
    }

    getQueryData(){
        this.vmrQueryBuildService.getMonthlyResultsData(); 
        // angular.element('#tabSupplierGridView').trigger('click');
    }

    clearFields(){
        this.vmrQueryBuildService.resetMonthlyResultsDataFilters();
    }

    getParamBase(){
        let userData = this.dataService.getUser().getUserData();
        return {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
                "partNumber" : this.partNumber
        } 
    }
    
}

export default VmrQueryBuildController;
