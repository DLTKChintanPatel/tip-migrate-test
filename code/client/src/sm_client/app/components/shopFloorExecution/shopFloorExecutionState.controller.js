// LINT_TAG 15DC865E3CF0A0D4C49C4379469F60130B9034126E5FBF2AB12BF0EF20904153
'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from './shopFloorExecution.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class ShopFloorExecutionStateController extends ShopFloorExecutionController {
    constructor(dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout, tcDetailService, messageDialogBoxService, notificationService, $compile) {
        super('shopfloorexecution', dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout, tcDetailService, notificationService, $compile);
        this.scope = $scope;
        this.$compile = $compile;
        shopfloorexecutiondomain.messageDialogBoxService = messageDialogBoxService;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default ShopFloorExecutionStateController;
