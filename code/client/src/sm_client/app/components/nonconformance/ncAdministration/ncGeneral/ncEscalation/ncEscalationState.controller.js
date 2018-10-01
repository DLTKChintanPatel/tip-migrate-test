// LINT_TAG 65FB0A5600CAC35BC000729D317CCC3399299E1FC50A68CCAF063012017E941D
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