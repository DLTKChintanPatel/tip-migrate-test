// LINT_TAG BBB192DEF0005081665BD8B006648FB1A3A09A6BD5FB4879F6813B971207D569
'use strict';
import $log from 'hlog';
import RoutingController from '../mdManufacturingPlanRouting.controller';

class RoutingApprovalsController extends RoutingController {
    constructor(dataService, $state, mdManufacturingPlanDomain, routingApprovalsService, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super('routingApprovals', dataService, mdManufacturingPlanDomain, routingApprovalsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
        this.domain = mdManufacturingPlanDomain;
        this.vari = this.dataService.returnLanguage();
        let self = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('ROUTING_CHANGED', function (event, arg) {
            $scope.$broadcast('APPROVAL_PARENT_RECORD_CHANGED');
        });
    }
    refreshParentData() {
        this.getManufacturingPlanRouteCodeData();
    }
}

export default RoutingApprovalsController;
