// LINT_TAG F6C7BC2D0F7B4ABBEA960FD644735A103AF551A51C77B4096E4C1AB5E2D67995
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
        if (!this.objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.domain.routeScreenReadOnly = this.domain.routeScreenReadOnly
            || this.domain.currentSelectedRecord.planApprovalStatus == "APPROVED"
            || this.domain.currentSelectedRecord.rStatus == 'I';
        } else {
            this.domain.routeScreenReadOnly = true;
        }
    }
    refreshParentData() {
        this.getManufacturingPlanRouteCodeData();
    }
}

export default RoutingApprovalsController;
