// LINT_TAG 77720F59C7FE38E5EE8F365A1F297E74B38D332E633503160A16DB52A6AF4BF7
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