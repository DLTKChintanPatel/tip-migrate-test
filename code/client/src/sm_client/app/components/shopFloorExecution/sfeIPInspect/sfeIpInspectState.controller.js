'use strict';
import $log from 'hlog';
import SfeIPInspectController from './sfeIpInspect.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here. 
class SfeIpInspectStateController extends SfeIPInspectController{
      constructor(dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout){
        super('sfeipinspect', dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default SfeIpInspectStateController;