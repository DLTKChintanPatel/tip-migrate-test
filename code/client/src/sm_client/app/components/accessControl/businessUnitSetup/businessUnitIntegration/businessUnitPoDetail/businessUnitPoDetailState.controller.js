// LINT_TAG F97A99ADEA5BC65ECAE531D392E49ED857F64BF658C70A69382700257316CD
'use strict';
import businessUnitPoDetailController from './businessUnitPoDetail.controller';

class businessUnitPoDetailStateController extends businessUnitPoDetailController {
    constructor(dataService, businessUnitPoDetailDomain, businessUnitSetupDomain, businessUnitPoDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitPoDetailController', dataService, businessUnitPoDetailDomain, businessUnitSetupDomain, businessUnitPoDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default businessUnitPoDetailStateController;