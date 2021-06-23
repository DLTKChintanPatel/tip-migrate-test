// LINT_TAG F84E3B98687C98AF2D7186A3D324FAFBEFADC13A0EC25C49E6539BB0718E9D2F
'use strict';

import ComponentController from '../../components.controller';

class TestInspectController extends ComponentController {
    constructor(name, dataService, domain, testInspectionService, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        domain.allAttachmentBarSettings = [];
        super.activate();
    }
}
export  default TestInspectController;
