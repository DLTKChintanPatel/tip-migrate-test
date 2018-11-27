// LINT_TAG FF3395BC20C85D8C87E19236976029DE0463F70B2583B735F1E5475CB444663F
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