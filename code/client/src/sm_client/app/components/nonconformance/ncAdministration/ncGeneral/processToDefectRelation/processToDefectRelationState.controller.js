// LINT_TAG BDF8E1E93390A17C730F767FF392B271587623B64A13C5C0467FEFA670FDF292
'use strict';
import $log from 'hlog';
import ProcessToDefectRelationController from './processToDefectRelation.controller';

class ProcessToDefectRelationStateController extends ProcessToDefectRelationController{
      constructor(dataService, peocesstodefectrelationdomain,processtodefectrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('processToDefectRelation', dataService, peocesstodefectrelationdomain,processtodefectrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default ProcessToDefectRelationStateController;