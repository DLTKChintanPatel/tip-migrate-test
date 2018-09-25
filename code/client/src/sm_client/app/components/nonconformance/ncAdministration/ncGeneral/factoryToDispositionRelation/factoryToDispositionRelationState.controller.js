// LINT_TAG C330D50CC85C94C4A499D19BEFB181CA02EB3CFA2EB99D4C14628DA563B16C0D
'use strict';
import $log from 'hlog';
import FactoryToDispositionRelationController from './factoryToDispositionRelation.controller';

class FactoryToDispositionRelationStateController extends FactoryToDispositionRelationController{
      constructor(dataService, factorytodispositionrelationdomain,factorytodispositionrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('factoryToDispositionRelation', dataService, factorytodispositionrelationdomain,factorytodispositionrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default FactoryToDispositionRelationStateController;