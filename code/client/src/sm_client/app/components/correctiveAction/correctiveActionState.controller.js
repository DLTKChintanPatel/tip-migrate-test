// LINT_TAG 778772D775099B2913231DE8224CA1FE756C8B3C1C148EB53355A60118CAF359
'use strict';
import $log from 'hlog';
import CorrectiveActionController from './correctiveAction.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here. 
class CorrectiveActionStateController extends CorrectiveActionController{
      constructor(dataService, correctiveactiondomain, correctiveactionservice, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, $compile ){
        super('correctiveaction', dataService, correctiveactiondomain, correctiveactionservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile );
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default CorrectiveActionStateController;