// LINT_TAG 6419D6F0AD56D13403A785606AE376F2D88D1F9715DB1A26FAE2FDFB51956330
'use strict';
import MdManufacturingPlanRoutingController from './mdManufacturingPlanRouting.controller';

class MdManufacturingPlanRoutingStateController extends MdManufacturingPlanRoutingController {
    constructor ( dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, mdManufacturingPlanRoutingService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super( 'mdManufacturingPlanRouting', dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, mdManufacturingPlanRoutingService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
    }
}

export default MdManufacturingPlanRoutingStateController;
