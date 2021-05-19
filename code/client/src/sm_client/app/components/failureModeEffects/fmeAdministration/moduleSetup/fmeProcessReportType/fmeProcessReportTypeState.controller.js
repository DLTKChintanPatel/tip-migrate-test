// LINT_TAG 8FEBA8D9476F2FD19E7CE90E0E2531BD93BEF4C4CF666109DCE054625D56C788
'use strict';
import FmeProcessReportTypeController from './fmeProcessReportType.controller';

class FmeProcessReportTypeStateController extends FmeProcessReportTypeController {
    constructor(dataService, fmeProcessReportTypeDomain, fmeProcessReportTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('fmeProcessReportType', fmeProcessReportTypeService, dataService, $state, fmeProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default FmeProcessReportTypeStateController;
