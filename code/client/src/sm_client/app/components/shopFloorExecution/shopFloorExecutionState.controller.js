'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from './shopFloorExecution.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here. 
class ShopFloorExecutionStateController extends ShopFloorExecutionController{
      constructor(dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout){
        super('shopfloorexecution', dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default ShopFloorExecutionStateController;