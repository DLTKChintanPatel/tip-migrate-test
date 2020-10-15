// LINT_TAG D7B5D7B94D43AF3FA4138DCCC19875429A9CC4EDD10553823621E8BD5F7A0C85
'use strict';

import ComponentController from '../../components.controller';

class TestInspectController extends ComponentController {
    constructor(name, dataService, domain, testInspectionService, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        super.activate();
    }
}
export  default TestInspectController;
