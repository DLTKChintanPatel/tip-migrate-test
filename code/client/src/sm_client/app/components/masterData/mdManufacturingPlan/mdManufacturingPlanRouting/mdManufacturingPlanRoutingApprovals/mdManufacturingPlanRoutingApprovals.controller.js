// LINT_TAG 1D35588F613525C013E16D2DBAD294F591586A3B3A54F28D456D0F30A532FDF7
'use strict';
import $log from 'hlog';
import RoutingController from '../mdManufacturingPlanRouting.controller';

class RoutingApprovalsController extends RoutingController {
    constructor(dataService, $state, mdManufacturingPlanDomain, mdManufacturingPlanService, mdManufacturingPlanRoutingService, routingApprovalsService, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super('routingApprovals', dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, mdManufacturingPlanRoutingService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
        let self = this;
        $scope.$on('ROUTING_CHANGED', function (event, arg) {
            $scope.$broadcast('APPROVAL_PARENT_RECORD_CHANGED');
        });
    }
    refreshParentData() {
        this.getManufacturingPlanRouteCodeData();
    }
}

export default RoutingApprovalsController;
