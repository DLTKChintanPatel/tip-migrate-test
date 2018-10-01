// LINT_TAG CF16F5D6F2FB9C9CDE2D41FE10A4DB38851936F4B6CF0D4EC7E90EF954901C46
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