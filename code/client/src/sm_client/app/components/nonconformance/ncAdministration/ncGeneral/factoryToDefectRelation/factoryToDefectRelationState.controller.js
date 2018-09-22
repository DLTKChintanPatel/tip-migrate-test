// LINT_TAG 5835F0A0EBE5A4C23B81E6FB9E780215A9E3D678632DEDCE7117FC9206B3552D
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