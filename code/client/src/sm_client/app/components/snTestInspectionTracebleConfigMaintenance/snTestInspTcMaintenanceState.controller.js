'use strict';
import $log from 'hlog';
import SnTestInspTcMaintenanceController from './snTestInspTcMaintenance.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here. 
class SnTestInspTcMaintenanceStateController extends SnTestInspTcMaintenanceController{
      constructor(dataService, sntestinsptcmaintenancedomain, sntestinsptcmaintenanceservice, $state, $stateParams, $q, $scope, $timeout){
        super('snTestInspTcMaintenance', dataService, sntestinsptcmaintenancedomain, sntestinsptcmaintenanceservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default SnTestInspTcMaintenanceStateController;