// LINT_TAG ABBF0C0448D3D586629508821DAC02E6AB41C10875BA7878F8270ADA803F68E5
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
        var dataGrid = getGridInstance(this.domain.sfeOperationQuickGridContainer);
        if (dataGrid) {
            dataGrid.refresh();
        }
    }
}

export default ShopFloorExecutionStateController;
