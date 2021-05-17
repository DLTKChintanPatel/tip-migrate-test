// LINT_TAG 4CDDAD5793F5FAA7B3DC8FA1F93C7904DF12BB3824F748B0028A3B405E0D40F1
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
