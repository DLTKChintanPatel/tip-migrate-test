// LINT_TAG 14B09F1C88F3BB99755A896EE13183C849C91C26C24E527044AE722021480E72
'use strict';
import $log from 'hlog';
import DMEscalationController from './dmEscalation.controller';

class DMEscalationStateController extends DMEscalationController{
      constructor(dataService, dmescalationdomain,dmescalationservice, $state, $stateParams, $q, $scope, $timeout){
        super('dmEscalation', dataService, dmescalationdomain,dmescalationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default DMEscalationStateController;