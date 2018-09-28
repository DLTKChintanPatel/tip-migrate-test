// LINT_TAG 2CD4FC365638C085D9D18A8A75BF9070DC2284A2FA457D31B41B103A57F53B07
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
