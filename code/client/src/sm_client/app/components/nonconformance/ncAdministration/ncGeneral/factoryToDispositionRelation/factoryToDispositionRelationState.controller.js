// LINT_TAG 4D25AF90191FC490E3B94ECBDDDD905B18561A756951B643F818DA4C700A2D0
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