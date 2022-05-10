'use strict';
import $log from 'hlog';
import TrainingManagementController from './trainingManagement.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here. 
class TrainingManagementStateController extends TrainingManagementController{
      constructor(dataService, trainingmanagementdomain,trainingmanagementservice, $state, $stateParams, $q, $scope, $compile, $timeout, $location){
        super('trainingmanagement', dataService, trainingmanagementdomain,trainingmanagementservice, $state, $stateParams, $q, $scope, $compile, $timeout, $location);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default TrainingManagementStateController;