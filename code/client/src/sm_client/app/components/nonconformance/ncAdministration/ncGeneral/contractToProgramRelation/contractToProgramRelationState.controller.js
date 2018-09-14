// LINT_TAG 6515A7C29FC83B8CD8620F8A347BD9857C4509E2B3869F51C8DAAE37046E931D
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