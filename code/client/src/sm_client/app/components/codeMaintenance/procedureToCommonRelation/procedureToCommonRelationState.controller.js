// LINT_TAG E0A437E8AC2C6B1CC1D71D45B67CC742D85A790A550777470946F4D5DAECA7ED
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