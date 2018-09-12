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