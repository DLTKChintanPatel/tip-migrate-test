// LINT_TAG 4D03A58F39D36DE105134C34399745EF33E71C809F9DF157A98D617C1C7ADACA
'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from './shopFloorExecution.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here. 
class ShopFloorExecutionStateController extends ShopFloorExecutionController{
      constructor(dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout, tcDetailService ,messageDialogBoxService, notificationService){
        super('shopfloorexecution', dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout, tcDetailService, notificationService );
        this.scope = $scope;
        shopfloorexecutiondomain.messageDialogBoxService = messageDialogBoxService;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default ShopFloorExecutionStateController;
