// LINT_TAG E4E9095A9B6A519A8DBAF65FBCDAC1EA9162F6963C9EAE8139CAF0ED4EDC807F
'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from './shopFloorExecution.controller';
import { getGridInstance } from '../grid/grid.controller';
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

    refreshLeftPane() {
        //Trying to solved crushed grid issue in left pane
        var dataGrid = getGridInstance(this.sfeOperationQuickGridContainer);
        if (dataGrid) {
            dataGrid.refresh();
        }
    }
}

export default ShopFloorExecutionStateController;
