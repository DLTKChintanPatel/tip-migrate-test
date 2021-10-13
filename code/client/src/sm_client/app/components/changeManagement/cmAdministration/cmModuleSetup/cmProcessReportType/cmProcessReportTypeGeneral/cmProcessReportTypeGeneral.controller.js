// LINT_TAG FF204A894D903EE9F1C042411B6B5D3C5B4AC3463D169B5C19598645EB50C58C
'use strict';
import $log from 'hlog';
import CmProcessReportTypeController from '../cmProcessReportType.controller';

class CmProcessReportTypeGeneralController extends CmProcessReportTypeController {
    constructor(cmProcessReportTypeGeneralService, dataService, $state, cmProcessReportTypeDomain, $q, $scope, $timeout, cmProcessReportTypeService, messageDialogBoxService) {
        super("cmProcessReportTypeGeneral", cmProcessReportTypeService, dataService, $state, cmProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.cmProcessReportTypeGeneralService = cmProcessReportTypeGeneralService;
        this.setIsReadOnlyValue();
    }
}

export default CmProcessReportTypeGeneralController;