// LINT_TAG C5E3D1113188E68CD7C4B5427A2972D4A0C825598366F217860D99979D5D2B98
'use strict';
import $log from 'hlog';
import FactoryToOperationRelationController from './factoryToOperationRelation.controller';

class FactoryToOperationRelationStateController extends FactoryToOperationRelationController{
      constructor(dataService, factorytooperationrelationdomain,factorytooperationrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('factoryToOperationRelation', dataService, factorytooperationrelationdomain,factorytooperationrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default FactoryToOperationRelationStateController;