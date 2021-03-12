// LINT_TAG 56ADA8E13CAFE9FDF218E9153B04D11ACD3B81FA1499166482795BC8F235F3DC
'use strict';

import FmeTypeController from './fmeType.controller';

class FmeTypeStateController extends FmeTypeController {
    constructor(dataService, fmeTypeDomain, fmeTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("fmeType", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default FmeTypeStateController;
