// LINT_TAG A0F2BD0F714EFD6D50AF033953666CD5A3549BDA821FE7B59C9C9DA0B7BD6716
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