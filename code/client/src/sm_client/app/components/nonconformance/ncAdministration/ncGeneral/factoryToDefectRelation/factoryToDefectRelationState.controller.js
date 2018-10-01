// LINT_TAG FB9CC97EBC1A9FF8D3CB4D6E3C26D5CE83D942DBD286586DA266DEB516B3BA67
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