'use strict';
import $log from 'hlog';
import ContractToLocationRelationController from './contractToLocationRelation.controller';

class ContractToLocationRelationStateController extends ContractToLocationRelationController{
      constructor(dataService, contracttolocationrelationdomain,contracttolocationrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('contractToLocationRelation', dataService, contracttolocationrelationdomain,contracttolocationrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default ContractToLocationRelationStateController;