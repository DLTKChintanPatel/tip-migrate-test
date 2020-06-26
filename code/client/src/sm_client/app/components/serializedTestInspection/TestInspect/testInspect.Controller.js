// LINT_TAG 78D9E7B558B2B2E6ED78421CF65B52EB7F7FE7A082F56C44064927DD526F70CC
'use strict';

import ComponentController from '../../components.controller';

class TestInspectController extends ComponentController {
    constructor(name, dataService, domain, testInspectionService, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
    }
}
export  default TestInspectController;
