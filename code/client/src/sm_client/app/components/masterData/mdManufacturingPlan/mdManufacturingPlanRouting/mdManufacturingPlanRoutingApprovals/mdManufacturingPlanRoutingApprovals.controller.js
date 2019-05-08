// LINT_TAG 6DB31418679494B706899AA16EF45673F865636F5E2BB28C7BD04C95941D5AAD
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
}

export default RoutingApprovalsController;
