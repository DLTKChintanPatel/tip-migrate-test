'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from './processMonthlyResults.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here. 
class ProcessMonthlyResultsStateController extends ProcessMonthlyResultsController{
      constructor(dataService, processmonthlyresultsdomain, processmonthlyresultsservice, $state, $stateParams, $q, $scope){
        super('processmonthlyresults', dataService, processmonthlyresultsdomain, processmonthlyresultsservice, $state, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default ProcessMonthlyResultsStateController;