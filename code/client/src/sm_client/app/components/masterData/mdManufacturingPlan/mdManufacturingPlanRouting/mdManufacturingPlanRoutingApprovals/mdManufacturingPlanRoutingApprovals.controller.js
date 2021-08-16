// LINT_TAG 96605BBF9A02FCE61834B8C8E7BD3DFE58CDC5F9FEF35E38FCF82F4B6D5A6BB1
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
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
        this.isScreenReadOnly = this.domain.routeScreenReadOnly
            || !this.domain.alwEditRouteInspStepOnly
            || (lodash.get(this, "domain.currentSelectedRoutingOperationStep", false)
            && !this.domain.allowedOpMethods.includes(this.domain.currentSelectedRoutingOperationStep.launchExternalType));

        $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            if (!toState.name.includes("routing") && this.canAddToPlan() && !this.continueWithoutSaving) {
                let goingToStateWithoutSaving = toState.name;
                $log.info("goingtostate=", toState.name);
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
