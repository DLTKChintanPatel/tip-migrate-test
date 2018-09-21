// LINT_TAG 17DE123B4CDA3CB78444050554C63E322B67C9A9CDB615B384984468D1B6AF42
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