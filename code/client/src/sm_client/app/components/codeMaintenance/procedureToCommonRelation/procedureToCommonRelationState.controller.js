// LINT_TAG 1AF741A839B83CCA7AB09356B43E06EFDD7B11788863C31A93AFBCD3F6A8FF1
'use strict';
import $log from 'hlog';
import ProcedureToCommonRelationController from './procedureToCommonRelation.controller';

class ProcedureToCommonRelationStateController extends ProcedureToCommonRelationController{
      constructor(dataService, proceduretocommonrelationdomain, proceduretocommonrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('procedureToCommonRelation', dataService, proceduretocommonrelationdomain, proceduretocommonrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default ProcedureToCommonRelationStateController;