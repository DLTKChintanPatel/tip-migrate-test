'use strict';

import tcmWorkOrderRelationController from './tcmWorkOrderRelation.controller';

class tcmWorkOrderRelationStateController extends tcmWorkOrderRelationController {
    constructor(dataService, tcmWorkOrderRelationDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('tcmWorkOrder', dataService, tcmWorkOrderRelationDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
    }
}

export default tcmWorkOrderRelationStateController;