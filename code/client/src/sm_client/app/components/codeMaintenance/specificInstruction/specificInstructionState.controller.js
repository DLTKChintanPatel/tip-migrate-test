// LINT_TAG ED6ED1D14238AC0FC563F4BADF5C362563E9938132B5736974D1F2033D09DEB9
'use strict';
import SpecificInstructionController from './specificInstruction.controller';

class SpecificInstructionStateController extends SpecificInstructionController {
    constructor(dataService, specificInstructionDomain, specificInstructionService, $state, $stateParams, $q, $scope, $timeout, mdManufacturingPlanDomain, messageDialogBoxService) {
        super('specificinstruction', dataService, specificInstructionDomain, specificInstructionService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default SpecificInstructionStateController;