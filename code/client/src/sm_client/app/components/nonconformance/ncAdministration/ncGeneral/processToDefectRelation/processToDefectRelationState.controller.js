// LINT_TAG 384D9CE7B2F3E8661205DB7B28A155863D853427F5C7CF6B99313A42A8D47886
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