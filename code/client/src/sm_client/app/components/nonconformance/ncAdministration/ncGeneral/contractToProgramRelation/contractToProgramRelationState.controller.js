// LINT_TAG E59887BD5AB6FF9B32241FE0B4B415C229086C141DCB4F40C10ABF6B4C0614C0
'use strict';
import $log from 'hlog';
import ContractToProgramRelationController from './contractToProgramRelation.controller';

class ContractToProgramRelationStateController extends ContractToProgramRelationController{
      constructor(dataService, contracttoprogramrelationdomain,contracttoprogramrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('contractToProgramRelation', dataService, contracttoprogramrelationdomain,contracttoprogramrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default ContractToProgramRelationStateController;