// LINT_TAG F6BC564066866E29B3C2D8D9388435D5522EF9E86926DBC92FFA1E81F1598D6F
'use strict';
import $log from 'hlog';
import OperationCodeController from './operationCode.controller';

class OperationCodeStateController extends OperationCodeController {
    constructor(dataService, operationcodedomain, operationcodeservice, $state, $stateParams, $q, $scope, $timeout, mdManufacturingPlanDomain, messageDialogBoxService) {
        super('operationcode', dataService, operationcodedomain, operationcodeservice, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default OperationCodeStateController;