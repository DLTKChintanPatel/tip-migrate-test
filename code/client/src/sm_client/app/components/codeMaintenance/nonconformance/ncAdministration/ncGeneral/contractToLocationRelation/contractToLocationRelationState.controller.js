// LINT_TAG 52BFDC707C62EE26C1EC103F53012D76B069569ADD4958821A5C1D64B8469A0F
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