'use strict';
import $log from 'hlog';
import NonconformanceController from './nonconformance.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here. 
class NonconformanceStateController extends NonconformanceController{
      constructor(dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $timeout){
        super('nonconformance', dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default NonconformanceStateController;