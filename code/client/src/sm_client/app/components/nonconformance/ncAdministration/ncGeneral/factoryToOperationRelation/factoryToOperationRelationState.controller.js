// LINT_TAG B0505940DED9988438F09D394381CB898C2323E588C3BDA3C40A723C39799C9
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