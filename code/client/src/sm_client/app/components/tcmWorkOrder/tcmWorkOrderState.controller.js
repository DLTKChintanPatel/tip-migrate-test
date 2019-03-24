'use strict';

import tcmWorkOrderController from './tcmWorkOrder.controller';

class tcmWorkOrderStateController extends tcmWorkOrderController {
    constructor(dataService, tcmWorkOrderDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('tcmWorkOrder', dataService, tcmWorkOrderDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
    }
}

export default tcmWorkOrderStateController;