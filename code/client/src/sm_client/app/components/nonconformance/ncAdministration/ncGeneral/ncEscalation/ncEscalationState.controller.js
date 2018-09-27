// LINT_TAG 17175CE729B8D1E9DCE65C0A432F0E5C8657FBDD2B94AA4D81BCB0BB3B7146CB
'use strict';
import $log from 'hlog';
import NcEscalationController from './ncEscalation.controller';

class NcEscalationStateController extends NcEscalationController{
      constructor(dataService, ncescalationdomain,ncescalationservice, $state, $stateParams, $q, $scope, $timeout){
        super('ncEscalation', dataService, ncescalationdomain,ncescalationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default NcEscalationStateController;