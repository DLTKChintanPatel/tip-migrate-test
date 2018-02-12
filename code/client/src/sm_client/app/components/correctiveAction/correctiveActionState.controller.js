'use strict';
import $log from 'hlog';
import CorrectiveActionController from './correctiveAction.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here. 
class CorrectiveActionStateController extends CorrectiveActionController{
      constructor(dataService, correctiveactiondomain, correctiveactionservice, $state, $stateParams, $q, $scope, $timeout){
        super('correctiveaction', dataService, correctiveactiondomain, correctiveactionservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default CorrectiveActionStateController;