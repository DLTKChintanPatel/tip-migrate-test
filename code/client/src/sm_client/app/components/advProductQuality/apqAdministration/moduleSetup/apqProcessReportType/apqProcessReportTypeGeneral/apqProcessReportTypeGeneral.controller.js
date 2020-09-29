// LINT_TAG FF204A894D903EE9F1C042411B6B5D3C5B4AC3463D169B5C19598645EB50C58C
'use strict';
import $log from 'hlog';
import ApqProcessReportTypeController from '../apqProcessReportType.controller';

class ApqProcessReportTypeGeneralController extends ApqProcessReportTypeController {
    constructor(apqProcessReportTypeGeneralService, dataService, $state, apqProcessReportTypeDomain, $q, $scope, $timeout, apqProcessReportTypeService, messageDialogBoxService) {
        super("apqProcessReportTypeGeneral", apqProcessReportTypeService, dataService, $state, apqProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.apqProcessReportTypeGeneralService = apqProcessReportTypeGeneralService;
    }
}

export default ApqProcessReportTypeGeneralController;