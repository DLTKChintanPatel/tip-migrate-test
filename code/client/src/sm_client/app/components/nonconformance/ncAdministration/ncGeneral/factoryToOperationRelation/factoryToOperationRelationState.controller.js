// LINT_TAG 90C285937AD70A9C846F3F1CD7002BE1B81DD6D7DEC373A2B1C3D99D4BC81DCB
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