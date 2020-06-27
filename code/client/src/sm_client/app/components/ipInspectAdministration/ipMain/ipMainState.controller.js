// LINT_TAG F96EF59A4C8C7D39F983006729EF4D8BF79A8D0A2CD248616E72ADB78B85A979
'use strict';

import IpMainController from './ipMain.controller';

class IpMainStateController extends IpMainController {
    constructor(dataService, ipMainDomain, ipMainService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('ipmain', dataService, ipMainDomain, ipMainService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default IpMainStateController;