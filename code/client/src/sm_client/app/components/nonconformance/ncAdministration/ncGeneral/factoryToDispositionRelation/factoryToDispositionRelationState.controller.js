// LINT_TAG C5E3D1113188E68CD7C4B5427A2972D4A0C825598366F217860D99979D5D2B98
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