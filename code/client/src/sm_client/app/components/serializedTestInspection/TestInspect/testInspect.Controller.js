// LINT_TAG DA53DADE3A03E7EB2C8BDC3C49FAB63360113F1D4BFF34E335B6713ED372F933
'use strict';

import ComponentController from '../../components.controller';

class TestInspectController extends ComponentController {
    constructor(name, dataService, domain, testInspectionService, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        super.activate();
    }
}
export  default TestInspectController;
