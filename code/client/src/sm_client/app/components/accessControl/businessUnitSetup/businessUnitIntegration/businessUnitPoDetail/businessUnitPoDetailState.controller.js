// LINT_TAG CBFBCC8B682D0B3C6DB9A23AD287B102A5CD2528F3DB94340A477F384AB5283E
'use strict';
import businessUnitPoDetailController from './businessUnitPoDetail.controller';

class businessUnitPoDetailStateController extends businessUnitPoDetailController {
    constructor(dataService, businessUnitPoDetailDomain, businessUnitPoDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitPoDetailController', dataService, businessUnitPoDetailDomain, businessUnitPoDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default businessUnitPoDetailStateController;