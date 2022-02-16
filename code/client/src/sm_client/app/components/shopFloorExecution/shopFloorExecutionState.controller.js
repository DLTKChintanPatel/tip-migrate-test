// LINT_TAG D4B35FC0FC018EF076AF55D243F6DB15858CC300DACF27B536C26C61AEF95621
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
        this.domain = shopfloorexecutiondomain;
        shopfloorexecutiondomain.messageDialogBoxService = messageDialogBoxService;
        let self = this;
        $scope.$on('UPDATED_INSPECTION_FOR_OPERATION', function () {
            self.loadWoOperationsList(self.domain.selectedWorkOrderData, self);
        });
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
