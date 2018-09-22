// LINT_TAG EB59FE8CEE6DAD8E1D56A31F67E747BA16E58396DDC67991DFF4A385DCBC1095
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