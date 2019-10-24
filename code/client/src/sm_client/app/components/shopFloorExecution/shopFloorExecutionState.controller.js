// LINT_TAG 27F4262F6BAB618293A3FA17A36B39AA4832B567480AEE0634A85CE71672918C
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
