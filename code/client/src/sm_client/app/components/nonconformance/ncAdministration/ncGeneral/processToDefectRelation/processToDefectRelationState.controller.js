// LINT_TAG C8ACB9541A37788E0CC6A519F483710CBE29E82949663353B7AE1C94370F1CC3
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