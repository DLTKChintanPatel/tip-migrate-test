// LINT_TAG 1908A32BA36D6B09E039F3152E6525FDE7EC8D372D9DFCA32811A53688FC242C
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