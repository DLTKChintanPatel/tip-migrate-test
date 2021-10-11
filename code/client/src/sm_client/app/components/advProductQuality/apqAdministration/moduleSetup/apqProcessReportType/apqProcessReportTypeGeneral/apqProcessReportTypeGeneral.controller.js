// LINT_TAG 4051473A1E29A90C3F53989F7F5BDCE82A383E019991DC8C019AA4EE8AB22023
'use strict';
import $log from 'hlog';
import ApqProcessReportTypeController from '../apqProcessReportType.controller';

class ApqProcessReportTypeGeneralController extends ApqProcessReportTypeController {
    constructor(apqProcessReportTypeGeneralService, dataService, $state, apqProcessReportTypeDomain, $q, $scope, $timeout, apqProcessReportTypeService, messageDialogBoxService) {
        super("apqProcessReportTypeGeneral", apqProcessReportTypeService, dataService, $state, apqProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.apqProcessReportTypeGeneralService = apqProcessReportTypeGeneralService;
        this.scope.$on('APQ_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.setIsReadOnlyValue();
        });
    }
}

export default ApqProcessReportTypeGeneralController;