// LINT_TAG 51137AA4220EC6C11EBAF67F235B634C81A470B49E89B54C02591FAA32207D07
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

        $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            if (!this.getGoingToState().includes("routing") && this.canAddToPlan() && !this.continueWithoutSaving) {
                let goingToStateWithoutSaving = this.getGoingToState();
                $log.info("goingtostate=", this.getGoingToState());
                event.preventDefault();
                this.messageDialogBoxService.show(this.vari[0].WARN_ON_NO_ADD_TO_PLAN, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.continueWithoutSaving = true;
                        this.$state.go(goingToStateWithoutSaving, {});
                    }
                });
            }
        });
    }
    refreshParentData() {
        this.getManufacturingPlanRouteCodeData();
    }
}

export default RoutingApprovalsController;
