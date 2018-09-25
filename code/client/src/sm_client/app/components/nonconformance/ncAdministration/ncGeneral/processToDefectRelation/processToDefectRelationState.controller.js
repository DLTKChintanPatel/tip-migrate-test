// LINT_TAG 814AFB78CD6385AE505C312DEE0FE549267AADD7D680F7741E7712BF7BC6462D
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