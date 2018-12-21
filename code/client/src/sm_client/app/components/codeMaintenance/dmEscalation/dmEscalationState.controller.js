// LINT_TAG 6D8E9A65CA2EF42CE5B27E78A054BF3C1D46828BA5AADFA51750958DCEC2339E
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