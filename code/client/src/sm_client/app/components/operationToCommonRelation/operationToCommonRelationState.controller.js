'use strict';
import $log from 'hlog';
import OperationToCommonRelationController from './operationToCommonRelation.controller';

//This controller is used by the documentViewer directive.  It just passes the name to OperationToCommmonRelationrController
//Place any required functionality for OperationToCommmonRelation state in OperationToCommmonRelationController, not here. 
class OperationToCommonRelationStateController extends OperationToCommonRelationController{
      constructor(dataService, operationtocommonrelationdomain, operationtocommonrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('operationtocommonrelation', dataService, operationtocommonrelationdomain, operationtocommonrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();
    }
}

export default OperationToCommonRelationStateController;