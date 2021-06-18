// LINT_TAG FF204A894D903EE9F1C042411B6B5D3C5B4AC3463D169B5C19598645EB50C58C
'use strict';
import $log from 'hlog';
import RskProcessReportTypeController from '../rskProcessReportType.controller';

class RskProcessReportTypeGeneralController extends RskProcessReportTypeController {
    constructor(rskProcessReportTypeGeneralService, dataService, $state, rskProcessReportTypeDomain, $q, $scope, $timeout, rskProcessReportTypeService, messageDialogBoxService) {
        super("rskProcessReportTypeGeneral", rskProcessReportTypeService, dataService, $state, rskProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.rskProcessReportTypeGeneralService = rskProcessReportTypeGeneralService;
    }
}

export default RskProcessReportTypeGeneralController;