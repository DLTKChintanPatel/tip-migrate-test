// LINT_TAG C0A0B036A989448600307E333579308F8315F2C3A8CA1F86EFB6A4AF93437CAB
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