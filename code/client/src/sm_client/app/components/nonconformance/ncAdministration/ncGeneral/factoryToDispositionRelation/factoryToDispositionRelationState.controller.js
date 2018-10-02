// LINT_TAG A45C9C24682D2B5DA9ED34A9AAFC3FBAC8A6F8CC83BB8DFBAAA42A5C4DE965A5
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