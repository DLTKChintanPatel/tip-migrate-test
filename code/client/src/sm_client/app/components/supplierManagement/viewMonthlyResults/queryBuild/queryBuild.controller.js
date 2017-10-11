'use strict';
import $log from 'hlog';
import ViewMonthlyResultsController from '../viewMonthlyResults.controller';
import GridController from '../../../grid/grid.controller';

class QueryBuildController extends ViewMonthlyResultsController{
    constructor(queryBuildService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope){
        super(queryBuildService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.queryBuildService = queryBuildService;   
        this.vari = this.dataService.returnLanguage();    
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }

    getQueryData(){
        this.queryBuildService.getMontnlyResultsData(); 
    }

    clearFields(){
        this.queryBuildService.resetMonthlyResultsDataFilters();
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

export default QueryBuildController;
