// LINT_TAG 9F11098DAF2F0F243A99D17AB949CDAA3C83061EFB975C2403654C9B6308A06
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