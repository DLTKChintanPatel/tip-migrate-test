'use strict';

import tcmWorkOrderController from './tcmWorkOrder.controller';
import controller from '../common/workOrderFindForm/workOrderFindForm.controller';

class tcmWorkOrderStateController extends tcmWorkOrderController {
    constructor(dataService, tcmWorkOrderDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService,$injector) {
        super('tcmWorkOrder', dataService, tcmWorkOrderDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, controller, $injector);
        super.activate();
    }
}

export default tcmWorkOrderStateController;