// LINT_TAG FB9939D933CD4CD623C1B3D5B689040FA65198FEE8D150EF10F5296B485D5188
'use strict';
import $log from 'hlog';
import SfeDashboardController from './sfeDashboard.controller';
import { getGridInstance } from '../grid/grid.controller';
//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class SfeDashboardStateController extends SfeDashboardController {
    constructor(dataService, sfedashboarddomain, sfedashboardservice, $state, $stateParams, $q, $scope, $timeout, tcDetailService, messageDialogBoxService, notificationService, $compile) {
        super('sfeDashboard', dataService, sfedashboarddomain, sfedashboardservice, $state, $stateParams, $q, $scope, $timeout, tcDetailService, notificationService, $compile);
        this.scope = $scope;
        this.$compile = $compile;
        sfeDashboarddomain.messageDialogBoxService = messageDialogBoxService;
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

export default SfeDashboardStateController;
