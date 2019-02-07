// LINT_TAG 4E84584B290F23267DF8128879D76DC8029A651DF38D73CBAFB3BE9597F7392C
'use strict';
import $log from 'hlog';
import CorrectiveActionController from './correctiveAction.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here. 
class CorrectiveActionStateController extends CorrectiveActionController{
      constructor(dataService, correctiveactiondomain, correctiveactionservice, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService){
        super('correctiveaction', dataService, correctiveactiondomain, correctiveactionservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default CorrectiveActionStateController;