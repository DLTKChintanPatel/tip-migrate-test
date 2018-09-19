'use strict';
import $log from 'hlog';
import FactoryToDefectRelationController from './factoryToDefectRelation.controller';

class FactoryToDefectRelationStateController extends FactoryToDefectRelationController{
      constructor(dataService, factorytodefectrelationdomain,factorytodefectrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('factoryToDefectRelation', dataService, factorytodefectrelationdomain,factorytodefectrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default FactoryToDefectRelationStateController;