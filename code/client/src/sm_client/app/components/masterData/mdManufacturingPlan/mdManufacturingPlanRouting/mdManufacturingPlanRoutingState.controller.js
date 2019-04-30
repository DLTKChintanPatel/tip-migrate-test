// LINT_TAG 4F63FFAD1536AEF8EA2207E395F6EC16D12453D0D82093AFC0111CAD5D3487BD
'use strict';
import MdManufacturingPlanRoutingController from './mdManufacturingPlanRouting.controller';

class MdManufacturingPlanRoutingStateController extends MdManufacturingPlanRoutingController {
    constructor ( dataService, mdManufacturingPlanDomain, mdManufacturingPlanRoutingService, $state, $stateParams, $q, $scope, $timeout , messageDialogBoxService) {
        super( 'mdManufacturingPlanRouting', dataService, mdManufacturingPlanDomain, mdManufacturingPlanRoutingService ,$state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
    }

}

export default MdManufacturingPlanRoutingStateController;
