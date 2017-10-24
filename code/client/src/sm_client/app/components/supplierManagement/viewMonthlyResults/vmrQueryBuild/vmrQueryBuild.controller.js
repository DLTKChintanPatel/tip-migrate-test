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
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });      
        
        if (!this.userData.menuAccessMap.SRfrmViewMonthly3) {
            this.userCanEdit = false;
            this.warningMessage = "You are not authorized to access View Monthly Results";
            this.$state.go('error', { data: this.warningMessage });  
        } else if (this.userData.menuAccessMap.SRfrmViewMonthly3.accessType == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        $log.info("SRfrmViewMonthly3: " + this.userData.menuAccessMap.SRfrmViewMonthly3.accessType);
        
        if (this.userData.restrictSupplier) {
            this.userCanEdit = false;
        }
                          
    }

    getQueryData(){
        this.vmrQueryBuildService.getMontnlyResultsData(); 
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
